import { useSelector } from 'react-redux'
import Button from 'antd/es/button'
import { DatabaseOutlined } from '@ant-design/icons'
import classNames from 'classnames'
import GoogleSignInButton from './GoogleSignInButton'
import styles from './SignInLayout.module.css'

// Explain the missing Google credentials while keeping the service-account route available.
export default function GoogleAccessRequired ({ onUseKey, onGoogleSignIn }) {
  const email = useSelector(state => state.user.stream?.email || state.user.loginHint)
  const googleOAuthEnabled = useSelector(state => state.env.googleOAuthEnabled)
  return (
    <div className={styles.googleRequired}>
      <div className={classNames(styles.heading, styles.headingWithIcon)}>
        <div className={styles.icon}><DatabaseOutlined /></div>
        <h1>Connect Google to use BigQuery</h1>
        <p>
          You're signed in with email as <strong>{email}</strong>.{' '}
          {googleOAuthEnabled
            ? 'This action runs on BigQuery with your Google account, so sign in with Google or use a service account key instead.'
            : 'Google sign-in is not configured for this Dekart instance. Use a service account key instead.'}
        </p>
      </div>
      <div className={styles.actions}>
        {googleOAuthEnabled && <GoogleSignInButton onClick={onGoogleSignIn}>Sign in with Google</GoogleSignInButton>}
        <Button size='large' block onClick={onUseKey}>Use a service account key</Button>
      </div>
      <p className={styles.note}>
        Use a Google account that has access to your BigQuery project.{' '}
        <a href='https://dekart.xyz/docs/usage/choose-bigquery-connection-method/' target='_blank' rel='noreferrer'>Learn more</a>
      </p>
    </div>
  )
}
