import Button from 'antd/es/button'
import googleLogo from './google-sign-in.png'
import styles from './SignInLayout.module.css'

// Use the supplied Google button artwork consistently across sign-in and BigQuery.
export default function GoogleSignInButton ({ children = 'Continue with Google', onClick }) {
  return (
    <Button className={styles.googleButton} block onClick={onClick}>
      <img src={googleLogo} alt='' width='20' height='20' />
      <span>{children}</span>
    </Button>
  )
}
