import { Link } from 'react-router-dom'
import { Seo } from '../app/Seo'
import { useCaseStudies } from '../content/caseStudies'
import { useI18n } from '../app/i18n'

export default function CaseStudies() {
  const { t } = useI18n()
  const caseStudies = useCaseStudies()
  return (
    <div className="page container">
      <Seo title="Case Studies" description="In-depth engineering case studies, structured Problem → Improvement." />
      <div className="page-head">
        <p className="eyebrow">{t('cases.kicker')}</p>
        <h1 className="page-head__title">{t('cases.title')}</h1>
        <p className="page-head__lede">{t('cases.lede')}</p>
      </div>

      <div className="case-list">
        {caseStudies.map((cs) => (
          <Link key={cs.slug} to={`/case-studies/${cs.slug}`} className="case-card card">
            <div className="case-card__body">
              <p className="eyebrow">{cs.period}</p>
              <h2 className="case-card__title">{cs.title}</h2>
              <p className="case-card__subtitle muted">{cs.subtitle}</p>
              <p className="case-card__summary">{cs.summary}</p>
              <div className="tag-row">
                {cs.stack.map((t) => (
                  <span key={t} className="badge">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <span className="case-card__arrow" aria-hidden="true">
              →
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
