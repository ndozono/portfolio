import { NavLink, Outlet } from 'react-router-dom'
import { Seo } from '../../app/Seo'
import { useI18n } from '../../app/i18n'
import type { StringKey } from '../../i18n/strings'

const SECTIONS: { to: string; key: StringKey; desc: { en: string; ja: string } }[] = [
  { to: 'components', key: 'pg.components', desc: { en: 'Primitives', ja: 'プリミティブ' } },
  { to: 'states', key: 'pg.states', desc: { en: 'Async UI', ja: '非同期UI' } },
  { to: 'accessibility', key: 'pg.accessibility', desc: { en: 'A11y', ja: 'A11y' } },
  { to: 'performance', key: 'pg.performance', desc: { en: 'Web Vitals', ja: 'Web Vitals' } },
  { to: 'errors', key: 'pg.errors', desc: { en: 'Resilience', ja: '耐障害性' } },
  { to: 'architecture', key: 'pg.architecture', desc: { en: 'Structure', ja: '構造' } },
  { to: 'decisions', key: 'pg.decisions', desc: { en: 'Trade-offs', ja: 'トレードオフ' } },
  { to: 'testing', key: 'pg.testing', desc: { en: 'Vitest', ja: 'Vitest' } },
  { to: 'responsive', key: 'pg.responsive', desc: { en: 'Viewports', ja: 'ビューポート' } },
]

export default function PlaygroundLayout() {
  const { t, pick } = useI18n()
  return (
    <div className="playground">
      <Seo title="Engineering Playground" description="Interactive labs demonstrating frontend engineering depth." />
      <div className="container playground__inner">
        <aside className="playground__nav" aria-label="Playground sections">
          <p className="eyebrow playground__nav-title">{t('pg.title')}</p>
          <nav className="pg-nav">
            {SECTIONS.map((s) => (
              <NavLink
                key={s.to}
                to={s.to}
                className={({ isActive }) => `pg-nav__link${isActive ? ' pg-nav__link--active' : ''}`}
              >
                <span className="pg-nav__label">{t(s.key)}</span>
                <span className="pg-nav__desc">{pick(s.desc)}</span>
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="playground__content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
