import { Link } from 'react-router-dom'
import { Seo } from '../app/Seo'
import { profile, useProfile } from '../content/profile'
import { useExperiences } from '../content/experience'
import { useTech } from '../content/tech'
import { useCommandPalette } from '../app/CommandPalette'
import { useI18n } from '../app/i18n'

const LABS = [
  {
    to: '/playground/components',
    title: { en: 'Component Lab', ja: 'コンポーネントラボ' },
    desc: { en: 'Accessible primitives you can drive through every state.', ja: 'あらゆる状態を操作できるアクセシブルなプリミティブ。' },
  },
  {
    to: '/playground/states',
    title: { en: 'State Lab', ja: '状態ラボ' },
    desc: { en: 'Loading, empty, error, optimistic, offline — the real UI states.', ja: 'ローディング・空・エラー・楽観的更新・オフライン——実際のUI状態。' },
  },
  {
    to: '/playground/errors',
    title: { en: 'Error Lab', ja: 'エラーラボ' },
    desc: { en: 'Simulate failures and watch the app degrade gracefully.', ja: '障害を再現し、アプリが破綻せず縮退する様子を見る。' },
  },
  {
    to: '/playground/performance',
    title: { en: 'Performance Lab', ja: 'パフォーマンスラボ' },
    desc: { en: 'Live Core Web Vitals, measured in your browser.', ja: 'あなたのブラウザで計測する実際の Core Web Vitals。' },
  },
  {
    to: '/playground/accessibility',
    title: { en: 'Accessibility Lab', ja: 'アクセシビリティラボ' },
    desc: { en: 'Keyboard, focus trapping, reduced motion, contrast.', ja: 'キーボード・フォーカストラップ・モーション軽減・コントラスト。' },
  },
  {
    to: '/playground/architecture',
    title: { en: 'Architecture', ja: 'アーキテクチャ' },
    desc: { en: 'Explore the layers and the reasoning behind each boundary.', ja: '各レイヤーと、その境界の背後にある理由を探る。' },
  },
]

export default function Home() {
  const { open } = useCommandPalette()
  const { t, pick } = useI18n()
  const p = useProfile()
  const experiences = useExperiences()
  const techStack = useTech()
  const current = experiences.find((e) => e.current)

  return (
    <>
      <Seo title="Frontend Engineer" />

      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <p className="eyebrow hero__eyebrow">
            <span className="status-dot status-dot--ok" /> {t('hero.available')}
          </p>
          <h1 id="hero-title" className="hero__title">
            {profile.name}
          </h1>
          <p className="hero__role">
            {p.role} <span className="hero__sep">·</span> <span className="mono">{profile.stack.join(' / ')}</span>
          </p>
          <p className="hero__tagline">{p.tagline}</p>
          <p className="hero__intro prose">{p.intro}</p>

          <div className="hero__cta">
            <Link to="/playground/components" className="btn btn--primary btn--lg">
              {t('hero.enterPlayground')}
            </Link>
            <Link to="/case-studies/soremo-os" className="btn btn--secondary btn--lg">
              {t('hero.readCase')}
            </Link>
            <button className="btn btn--ghost btn--lg" onClick={open}>
              {t('hero.pressK')}
            </button>
          </div>

          <ul className="hero__links" aria-label={t('hero.linksLabel')}>
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                {t('common.github')} ↗
              </a>
            </li>
            <li>
              <a href={profile.links.wantedly} target="_blank" rel="noopener noreferrer">
                {t('common.wantedly')} ↗
              </a>
            </li>
            <li>
              <a href={profile.links.x} target="_blank" rel="noopener noreferrer">
                {t('common.x')} ↗
              </a>
            </li>
            <li>
              <Link to="/contact">{t('common.contact')} →</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="container home-section" aria-labelledby="now-title">
        <div className="home-section__head">
          <h2 id="now-title" className="home-section__title">
            {t('home.rightNow')}
          </h2>
          <Link to="/experience" className="home-section__more">
            {t('home.fullExperience')}
          </Link>
        </div>
        {current && (
          <div className="now-card card">
            <div>
              <p className="eyebrow">{`${t('home.currentSince')} ${current.start.replace('-', '/')}`}</p>
              <p className="now-card__company">
                {current.company} <span className="muted">/ {current.companyJa}</span>
              </p>
              <p className="muted">{current.role}</p>
            </div>
            <p className="now-card__summary">{current.summary}</p>
            <div className="tag-row">
              {current.technologies.map((tech) => (
                <span key={tech} className="badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="container home-section" aria-labelledby="labs-title">
        <div className="home-section__head">
          <h2 id="labs-title" className="home-section__title">
            {t('home.siteIsDemo')}
          </h2>
          <p className="muted home-section__note">{t('home.operateIt')}</p>
        </div>
        <div className="lab-grid">
          {LABS.map((lab) => (
            <Link key={lab.to} to={lab.to} className="lab-card card">
              <h3 className="lab-card__title">{pick(lab.title)}</h3>
              <p className="muted">{pick(lab.desc)}</p>
              <span className="lab-card__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container home-section" aria-labelledby="tech-title">
        <div className="home-section__head">
          <h2 id="tech-title" className="home-section__title">
            {t('home.stackWhy')}
          </h2>
          <Link to="/playground/decisions" className="home-section__more">
            {t('home.decisions')}
          </Link>
        </div>
        <div className="tech-grid">
          {techStack.map((tech) => (
            <div key={tech.id} className="tech-chip">
              <span className="tech-chip__name mono">{tech.name}</span>
              <span className="tech-chip__role muted">{tech.role}</span>
              <span className="tech-chip__why">{tech.solves}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
