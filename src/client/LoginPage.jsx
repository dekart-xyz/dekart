import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import Button from 'antd/es/button'
import Input from 'antd/es/input'
import Form from 'antd/es/form'
import Alert from 'antd/es/alert'
import Divider from 'antd/es/divider'
import { MailOutlined, ClockCircleOutlined } from '@ant-design/icons'
import classNames from 'classnames'
import { AuthState } from 'dekart-proto/dekart_pb'
import { authRedirect } from './actions/redirect'
import { requestEmailLink } from './actions/emailLogin'
import { localNextPath } from './lib/emailLogin'
import SignInLayout from './SignInLayout'
import GoogleSignInButton from './GoogleSignInButton'
import styles from './SignInLayout.module.css'

// Offer only the methods advertised by the server, including email-only installs.
export default function LoginPage ({ expired = false, initialEmail = '', nextPath }) {
  const dispatch = useDispatch()
  const location = useLocation()
  const { googleOAuthEnabled, emailLinkEnabled } = useSelector(state => state.env)
  const [email, setEmail] = useState(initialEmail)
  const [sentEmail, setSentEmail] = useState('')
  const [error, setError] = useState(null)
  const [sending, setSending] = useState(false)
  const [resendAt, setResendAt] = useState(0)
  const [now, setNow] = useState(Date.now())
  const params = new URLSearchParams(location.search)
  const next = localNextPath(nextPath || params.get('next'))
  const switching = params.get('switch_account') === '1'
  const signedOut = params.get('signed_out') === '1'
  const resendSeconds = Math.max(0, Math.ceil((resendAt - now) / 1000))
  const resendTime = `${Math.floor(resendSeconds / 60)}:${String(resendSeconds % 60).padStart(2, '0')}`
  const invalidEmail = error?.code === 3
  const limited = error?.code === 8
  const title = sentEmail ? 'Check your email' : expired ? 'This link no longer works' : switching ? 'Switch account' : 'Sign in to Dekart'

  useEffect(() => {
    // The deadline keeps the cooldown accurate after a background tab resumes.
    if (!resendAt) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [resendAt])

  const googleButton = googleOAuthEnabled && (
    <GoogleSignInButton onClick={() => {
      const state = new AuthState()
      state.setUiUrl(new URL(next, window.location.origin).href)
      state.setAction(AuthState.Action.ACTION_REQUEST_CODE)
      state.setSwitchAccount(switching)
      dispatch(authRedirect(state))
    }}
    />
  )

  return (
    <SignInLayout
      title={title}
      footer={!sentEmail && !expired && !switching && (
        <>By continuing you agree to the <a href='https://dekart.xyz/legal/terms/' target='_blank' rel='noreferrer'>Terms of Service</a> and <a href='https://dekart.xyz/legal/privacy/' target='_blank' rel='noreferrer'>Privacy Policy</a>.</>
      )}
    >
      {signedOut && !sentEmail && <Alert type='success' showIcon message="You've been signed out." />}
      <div className={classNames(styles.heading, { [styles.headingWithIcon]: sentEmail || expired })}>
        {(sentEmail || expired) && (
          <div className={classNames(styles.icon, { [styles.warningIcon]: expired && !sentEmail })}>
            {sentEmail ? <MailOutlined /> : <ClockCircleOutlined />}
          </div>
        )}
        <h1>{title}</h1>
        {sentEmail
          ? <p>We sent a sign-in link to <strong>{sentEmail}</strong>. Click it to sign in. It works for 15 minutes.</p>
          : expired
            ? <p>This sign-in link is missing, invalid or expired. Reopen the link from your email, or get a new one below.</p>
            : switching
              ? <p>Sign in with another account to continue.</p>
              : <p>{googleOAuthEnabled && emailLinkEnabled ? 'Use your Google account or get a sign-in link by email.' : googleOAuthEnabled ? 'Use your Google account to sign in.' : 'Get a sign-in link by email.'} No password needed.</p>}
      </div>
      {!sentEmail && !expired && googleButton}
      {!sentEmail && !expired && googleOAuthEnabled && emailLinkEnabled && <Divider className={styles.divider} plain>or</Divider>}
      {error && !invalidEmail && (
        <Alert
          type={limited ? 'warning' : 'error'} showIcon
          message={error.message}
          description={limited ? 'Your last link may already be in your inbox. Wait before asking for another one.' : 'Something went wrong on our side. Try again in a moment.'}
        />
      )}
      {sentEmail && <Alert type='info' showIcon message='Open the link in this browser to stay signed in here.' />}
      {emailLinkEnabled && (
        <form
          className={classNames(styles.form, 'ant-form-vertical')} onSubmit={async event => {
            event.preventDefault()
            setError(null)
            setSending(true)
            try {
              const address = email.trim().toLowerCase()
              const response = await dispatch(requestEmailLink(address, next))
              setSentEmail(address)
              setResendAt(Date.now() + response.resendAfterSeconds * 1000)
              setNow(Date.now())
            } catch (err) {
              setError(err)
            } finally {
              setSending(false)
            }
          }}
        >
          {sentEmail
            ? (
              <div className={styles.actions}>
                <Button size='large' block htmlType='submit' loading={sending} disabled={resendSeconds > 0}>
                  {resendSeconds > 0 ? `Resend link in ${resendTime}` : 'Resend link'}
                </Button>
                <Button type='link' block onClick={() => { setSentEmail(''); setError(null) }}>Use a different email</Button>
              </div>
              )
            : (
              <>
                <Form.Item label='Work email' htmlFor='login-email' validateStatus={invalidEmail ? 'error' : ''} help={invalidEmail ? error.message : null}>
                  <Input
                    id='login-email' size='large' type='email' placeholder='name@company.com' autoComplete='email' required
                    value={email} onChange={event => setEmail(event.target.value)} aria-invalid={invalidEmail}
                    onInvalid={event => {
                      event.preventDefault()
                      setError({ code: 3, message: 'Enter a full email address, like name@company.com' })
                    }}
                  />
                </Form.Item>
                <Button size='large' block type='primary' htmlType='submit' loading={sending}>
                  {error && !invalidEmail && !limited ? 'Try again' : expired ? 'Send a new link' : 'Email me a sign-in link'}
                </Button>
              </>
              )}
        </form>
      )}
      {expired && !sentEmail && googleOAuthEnabled && (
        <>
          {emailLinkEnabled && <Divider className={styles.divider} plain>or</Divider>}
          {googleButton}
        </>
      )}
      {sentEmail && <p className={styles.note}>No email after a few minutes? Check your spam folder, or ask your admin to allow messages from Dekart.</p>}
    </SignInLayout>
  )
}
