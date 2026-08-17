import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useCommandPalette } from '../../app/CommandPalette'
import { usePreferences } from '../../app/preferences'
import { useI18n } from '../../app/i18n'
import { PreferencesPanel } from './PreferencesPanel'
import { profile } from '../../content/profile'
import type { StringKey } from '../../i18n/strings'

const NAV: { to: string; key: StringKey; end?: boolean }[] = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/experience', key: 'nav.experience' },
  { to: '/case-studies', key: 'nav.caseStudies' },
  { to: '/playground/components', key: 'nav.playground' },
  { to: '/diagnostics', key: 'nav.diagnostics' },
  { to: '/contact', key: 'nav.contact' },
]

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

export function Header() {
  const { open } = useCommandPalette()
  const { resolvedTheme, set } = usePreferences()
  const { t, locale, toggle } = useI18n()
  const [prefsOpen, setPrefsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <NavLink to="/" className="brand" aria-label={`${profile.name}, home`}>
          <span className="brand__mark" aria-hidden="true">
            ND
          </span>
          <span className="brand__text">
            <span className="brand__name">{profile.name}</span>
            <span className="brand__role">{locale === 'ja' ? 'フロントエンドエンジニア' : 'Frontend Engineer'}</span>
          </span>
        </NavLink>

        <button
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="sr-only">{t('header.toggleNav')}</span>
          <span className="nav-toggle__bar" aria-hidden="true" />
        </button>

        <nav id="primary-nav" className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`} aria-label="Primary">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <button
            className="lang-btn"
            onClick={toggle}
            aria-label={locale === 'en' ? t('header.langToJa') : t('header.langToEn')}
            title={locale === 'en' ? '日本語' : 'English'}
          >
            {locale === 'en' ? 'JA' : 'EN'}
          </button>
          <button className="cmdk-btn" onClick={open} aria-label={t('header.openPalette')}>
            <span aria-hidden="true">{t('header.search')}</span>
            <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
            <kbd>K</kbd>
          </button>
          <button
            className="icon-btn"
            aria-label={resolvedTheme === 'dark' ? t('header.toLight') : t('header.toDark')}
            onClick={() => set('theme', resolvedTheme === 'dark' ? 'light' : 'dark')}
          >
            {resolvedTheme === 'dark' ? '☀' : '☾'}
          </button>
          <button className="icon-btn" aria-label={t('header.openPrefs')} onClick={() => setPrefsOpen(true)}>
            ⚙
          </button>
        </div>
      </div>
      <PreferencesPanel open={prefsOpen} onClose={() => setPrefsOpen(false)} />
    </header>
  )
}
