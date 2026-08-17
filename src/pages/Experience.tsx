import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../app/Seo'
import { useExperiences } from '../content/experience'
import { useI18n } from '../app/i18n'
import type { Experience as Role } from '../types'

function DetailList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="role-detail__block">
      <h4 className="role-detail__label">{label}</h4>
      <ul className="role-detail__list">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function RoleCard({ role, open, onToggle }: { role: Role; open: boolean; onToggle: () => void }) {
  const { t } = useI18n()
  const panelId = `role-panel-${role.id}`
  const fmt = (period: string) => (period === 'present' ? t('common.present') : period.replace('-', '/'))
  return (
    <article className={`role${open ? ' role--open' : ''}`}>
      <button className="role__summary" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
        <span className="role__period mono">
          {fmt(role.start)} — {fmt(role.end)}
        </span>
        <span className="role__headline">
          <span className="role__company">
            {role.company} <span className="muted">/ {role.companyJa}</span>
          </span>
          <span className="muted role__role">{role.role}</span>
        </span>
        {role.current && <span className="badge role__badge">{t('common.current')}</span>}
        <span className="role__chevron" aria-hidden="true">
          {open ? '−' : '+'}
        </span>
      </button>

      <div id={panelId} className="role__panel" hidden={!open}>
        <p className="prose role__context">{role.context}</p>
        <div className="role-detail__grid">
          <DetailList label={t('exp.responsibilities')} items={role.responsibilities} />
          <DetailList label={t('exp.focus')} items={role.engineeringFocus} />
          <DetailList label={t('exp.learned')} items={role.learnings} />
        </div>
        <div className="tag-row">
          {role.technologies.map((tech) => (
            <span key={tech} className="badge">
              {tech}
            </span>
          ))}
        </div>
        {role.id === 'soremo' && (
          <p className="role__cta">
            <Link to="/case-studies/soremo-os">{t('exp.readCase')}</Link>
          </p>
        )}
      </div>
    </article>
  )
}

export default function Experience() {
  const { t } = useI18n()
  const experiences = useExperiences()
  const [openId, setOpenId] = useState<string | null>(experiences[0]?.id ?? null)

  return (
    <div className="page container">
      <Seo title="Experience" description="Frontend engineering roles at P&S and SOREMO — real work, honestly described." />
      <div className="page-head">
        <p className="eyebrow">{t('exp.kicker')}</p>
        <h1 className="page-head__title">{t('exp.title')}</h1>
        <p className="page-head__lede">{t('exp.lede')}</p>
      </div>

      <div className="role-list">
        {experiences.map((role) => (
          <RoleCard
            key={role.id}
            role={role}
            open={openId === role.id}
            onToggle={() => setOpenId((id) => (id === role.id ? null : role.id))}
          />
        ))}
      </div>
    </div>
  )
}
