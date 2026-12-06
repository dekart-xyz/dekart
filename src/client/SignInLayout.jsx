import { Helmet } from 'react-helmet'
import classNames from 'classnames'
import styles from './SignInLayout.module.css'

// Keep the sign-in flow in the same page shell, including pending and error views.
export default function SignInLayout ({ children, title = 'Sign in', footer, header, wide = false, pending = false }) {
  return (
    <div className={styles.page}>
      <Helmet><title>{title} — Dekart</title></Helmet>
      {header || <header className={styles.header}><span>Dekart</span></header>}
      <main className={styles.content}>
        <section className={classNames(styles.card, { [styles.wide]: wide, [styles.pending]: pending })}>
          {children}
        </section>
        {footer && <div className={styles.legal}>{footer}</div>}
      </main>
    </div>
  )
}
