import { NavLink, Outlet } from 'react-router'
import { useLocale } from '../strings'
import { DisclaimerGate } from './DisclaimerGate'
import styles from './Layout.module.css'

export function Layout() {
  const { t, locale, setLocale } = useLocale()
  const other = locale === 'en' ? 'es' : 'en'
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand}>
          {t.appName}
        </NavLink>
        <nav className={styles.nav} aria-label={t.nav.main}>
          <NavLink to="/" end>
            {t.nav.home}
          </NavLink>
          <NavLink to="/guess">{t.nav.guess}</NavLink>
          <NavLink to="/about">{t.nav.about}</NavLink>
          <button
            type="button"
            className={styles.lang}
            lang={other}
            aria-label={t.language.switchLabel}
            onClick={() => setLocale(other)}
          >
            {t.language.switchTo}
          </button>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p>{t.disclaimer.short}</p>
        <p>
          {t.disclaimer.chartsBy}{' '}
          <a href="https://www.tradingview.com/" target="_blank" rel="noreferrer">
            TradingView
          </a>
        </p>
      </footer>
      <DisclaimerGate />
    </div>
  )
}
