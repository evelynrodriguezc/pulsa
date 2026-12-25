import { NavLink, Outlet } from 'react-router'
import { t } from '../strings'
import { DisclaimerGate } from './DisclaimerGate'
import styles from './Layout.module.css'

export function Layout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand}>
          {t.appName}
        </NavLink>
        <nav className={styles.nav} aria-label="Main">
          <NavLink to="/" end>
            {t.nav.home}
          </NavLink>
          <NavLink to="/guess">{t.nav.guess}</NavLink>
          <NavLink to="/about">{t.nav.about}</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p>{t.disclaimer.short}</p>
        <p>
          Charts by{' '}
          <a href="https://www.tradingview.com/" target="_blank" rel="noreferrer">
            TradingView
          </a>
        </p>
      </footer>
      <DisclaimerGate />
    </div>
  )
}
