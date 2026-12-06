import Button from 'antd/es/button'
import Modal from 'antd/es/modal/Modal'
import Tooltip from 'antd/es/tooltip'
import styles from './BigQueryConnectionTypeSelectorModal.module.css'
import { newConnection } from './actions/connection'
import { ConnectionType } from 'dekart-proto/dekart_pb'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { track } from './lib/tracking'
import { connectGoogle, EMAIL_TOKEN_TYPE } from './actions/emailLogin'
import GoogleAccessRequired from './GoogleAccessRequired'
import { updateSessionStorage } from './actions/sessionStorage'
import signInStyles from './SignInLayout.module.css'

export default function BigQueryConnectionTypeSelectorModal ({ open, onClose }) {
  const dispatch = useDispatch()
  const googleOAuthEnabled = useSelector(state => state.env.googleOAuthEnabled)
  const emailSession = useSelector(state => state.token?.token_type === EMAIL_TOKEN_TYPE)
  const googleOAuthDisabledTitle = googleOAuthEnabled ? '' : 'Google OAuth is not configured for this Dekart instance'
  useEffect(() => {
    if (open) {
      track('OpenBigQueryConnectionTypeSelectorModal')
    }
  }, [open])

  // Email users need a provider explanation before choosing Google or a key.
  if (emailSession) {
    return (
      <Modal open={open} onCancel={onClose} footer={null} width={480} className={signInStyles.googleModal}>
        <GoogleAccessRequired
          onGoogleSignIn={() => {
            dispatch(updateSessionStorage('lastOpenedDialog', { connectionType: ConnectionType.CONNECTION_TYPE_BIGQUERY }))
            dispatch(connectGoogle(window.location.pathname + window.location.search))
          }} onUseKey={() => {
            onClose()
            dispatch(newConnection(ConnectionType.CONNECTION_TYPE_BIGQUERY, true))
            track('ConnectWithServiceAccount')
          }}
        />
      </Modal>
    )
  }

  return (
    <Modal
      title='Choose BigQuery Connection Method'
      open={open}
      onCancel={onClose}
      footer={null}
      width={800}
    >
      <div className={styles.connectionOptions}>
        <div className={styles.connectionOptionsItem}>
          <h2>
            Use your Google Account
          </h2>
          <p>
            Recommended if your account already has BigQuery access.
          </p>
          <p>
            No credentials stored in Dekart backend.
          </p>

          <p>
            <Tooltip title={googleOAuthDisabledTitle}>
              <span>
                <Button
                  type='primary'
                  disabled={!googleOAuthEnabled}
                  onClick={() => {
                    onClose()
                    dispatch(newConnection(ConnectionType.CONNECTION_TYPE_BIGQUERY))
                    track('ConnectWithGoogle')
                  }}
                >Connect with Google
                </Button>
              </span>
            </Tooltip>
          </p>
          <p>
            → <a href='https://dekart.xyz/docs/usage/choose-bigquery-connection-method/#which-permissions-are-required' target='_blank' rel='noreferrer'>Which permissions required?</a>
          </p>

        </div>
        <div className={styles.connectionOptionsItem}>
          <h2>
            Use Service Account
          </h2>
          <p>
            Connect to BigQuery with using Service Account Key in JSON format.
          </p>
          <p>Key will be encrypted and stored in Dekart backend.</p>

          <p>
            <Button
              type='primary'
              onClick={() => {
                onClose()
                dispatch(newConnection(ConnectionType.CONNECTION_TYPE_BIGQUERY, true))
                track('ConnectWithServiceAccount')
              }}
            >Configure Service Account
            </Button>
          </p>
          <div>
            <div>→ <a href='https://dekart.xyz/docs/usage/choose-bigquery-connection-method/#how-to-get-a-service-account-key' target='_blank' rel='noreferrer'>How to get the key?</a></div>
            <div>→ <a href='https://dekart.xyz/docs/usage/choose-bigquery-connection-method/#how-is-the-key-secured' target='_blank' rel='noreferrer'>How key is secured?</a></div>
          </div>

        </div>
      </div>
    </Modal>
  )
}
