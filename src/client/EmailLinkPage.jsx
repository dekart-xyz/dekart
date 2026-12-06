import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation, useHistory } from 'react-router-dom'
import Button from 'antd/es/button'
import Alert from 'antd/es/alert'
import Avatar from 'antd/es/avatar'
import Spin from 'antd/es/spin'
import { signInWithEmailLink } from './actions/emailLogin'
import { emailFromLink, localNextPath } from './lib/emailLogin'
import SignInLayout from './SignInLayout'
import LoginPage from './LoginPage'
import styles from './SignInLayout.module.css'

// Opening the page only displays the link's subject; Continue performs sign-in.
export default function EmailLinkPage () {
  const location = useLocation()
  const history = useHistory()
  const dispatch = useDispatch()
  const [params, setParams] = useState(() => new URLSearchParams(location.hash.slice(1)))
  const token = params.get('token') || ''
  const email = emailFromLink(token)
  const [error, setError] = useState(null)
  const [pending, setPending] = useState(false)
  const next = localNextPath(params.get('next'))
  const loginURL = `/login?next=${encodeURIComponent(next)}`

  useEffect(() => {
    // Keep the link only in memory so copied URLs and browser history omit its secret.
    if (location.hash) {
      setParams(new URLSearchParams(location.hash.slice(1)))
      setError(null)
      history.replace(`${location.pathname}${location.search}`)
    }
  }, [history, location.hash, location.pathname, location.search])

  // Invalid links recover through the same work-email form and configured providers.
  if (!email || error?.code === 16) {
    return <LoginPage expired initialEmail={email} nextPath={next} />
  }

  return (
    <SignInLayout title={pending ? 'Signing you in' : 'Confirm sign-in'} pending={pending}>
      {pending
        ? (
          <>
            <Spin size='large' />
            <div className={styles.heading}>
              <h1>Signing you in…</h1>
              <p>Checking your link for {email}</p>
            </div>
          </>
          )
        : (
          <>
            <div className={styles.heading}>
              <h1>Sign in to Dekart</h1>
              <p>Confirm it's you to finish signing in.</p>
            </div>
            {error && <Alert type='error' showIcon message="Couldn't sign you in" description='Something went wrong. Try again, or request a new link if it keeps failing.' />}
            <div className={styles.identity}>
              <Avatar className={styles.avatar}>{email.charAt(0).toUpperCase()}</Avatar>
              <div className={styles.identityText}>
                <span>Signing in as</span>
                <strong title={email}>{email}</strong>
              </div>
            </div>
            <div className={styles.actions}>
              <Button
                size='large' block type='primary' aria-label={`Continue as ${email}`} onClick={async () => {
                  setPending(true)
                  setError(null)
                  try {
                    await dispatch(signInWithEmailLink(token, next))
                  } catch (err) {
                    setError(err)
                    setPending(false)
                  }
                }}
              >{error ? 'Try again' : 'Continue'}
              </Button>
              <Button type='link' block onClick={() => history.replace(loginURL)}>
                {error ? 'Request a new link' : 'Not you? Use a different email'}
              </Button>
            </div>
            {!error && <p className={styles.note}>We ask you to confirm so email security scanners can't sign you in automatically.</p>}
          </>
          )}
    </SignInLayout>
  )
}
