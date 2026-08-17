import { Link, useParams } from 'react-router-dom'
import { Seo } from '../app/Seo'
import { useCaseStudies } from '../content/caseStudies'
import { useI18n } from '../app/i18n'
import type { CaseStudyPhase } from '../types'

const PHASE_ORDER: CaseStudyPhase[] = [
  'Problem',
  'Investigation',
  'Decision',
  'Implementation',
  'Validation',
  'Improvement',
]

export default function CaseStudyDetail() {
  const { slug } = useParams()
  const { t } = useI18n()
  const caseStudies = useCaseStudies()
  const study = caseStudies.find((c) => c.slug === slug)

  if (!study) {
    return (
      <div className="page container">
        <Seo title="Case study not found" />
        <div className="page-head">
          <h1 className="page-head__title">{t('case.notFound')}</h1>
          <p className="page-head__lede">
            <Link to="/case-studies">{t('case.backToList')}</Link>
          </p>
        </div>
      </div>
    )
  }

  const phaseLabel = (p: CaseStudyPhase) => t(`phase.${p}` as const)

  return (
    <article className="page container case-study">
      <Seo title={study.title} description={study.summary} />
      <p className="case-study__back">
        <Link to="/case-studies">{t('case.back')}</Link>
      </p>
      <header className="case-study__head">
        <p className="eyebrow">{t('cases.kicker')} · {study.period}</p>
        <h1 className="case-study__title">{study.title}</h1>
        <p className="case-study__subtitle">{study.subtitle}</p>
        <div className="case-study__meta">
          <span>
            <strong>{t('case.role')}</strong> {study.role}
          </span>
          <span>
            <strong>{t('case.stack')}</strong> {study.stack.join(', ')}
          </span>
        </div>
      </header>

      {/* Phase progress spine — the reasoning made visible */}
      <ol className="phase-spine" aria-label={t('case.structure')}>
        {PHASE_ORDER.map((phase) => (
          <li key={phase} className="phase-spine__item">
            <span className="phase-spine__dot" aria-hidden="true" />
            <a href={`#${phase.toLowerCase()}`}>{phaseLabel(phase)}</a>
          </li>
        ))}
      </ol>

      <div className="case-study__body">
        {study.sections.map((section, i) => (
          <section key={section.phase} id={section.phase.toLowerCase()} className="phase">
            <div className="phase__marker">
              <span className="phase__num mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="phase__name">{phaseLabel(section.phase)}</span>
            </div>
            <div className="phase__content prose">
              <h2 className="phase__heading">{section.heading}</h2>
              {section.body.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <aside className="case-study__disclosure" role="note">
        <strong>{t('case.confidentiality')}</strong> {study.disclosure}
      </aside>

      <nav className="case-study__nav">
        <Link to="/experience" className="btn btn--secondary">
          {t('case.toExperience')}
        </Link>
        <Link to="/contact" className="btn btn--primary">
          {t('case.getInTouch')}
        </Link>
      </nav>
    </article>
  )
}
