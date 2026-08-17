import type { ReactNode } from 'react'
import { useI18n } from '../../app/i18n'

export function LabHeader({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  return (
    <header className="lab-head">
      <p className="eyebrow">{kicker}</p>
      <h1 className="lab-head__title">{title}</h1>
      <p className="lab-head__lede prose">{children}</p>
    </header>
  )
}

export function Panel({
  title,
  aside,
  children,
}: {
  title?: string
  aside?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="panel card">
      {(title || aside) && (
        <div className="panel__head">
          {title && <h2 className="panel__title">{title}</h2>}
          {aside && <div className="panel__aside">{aside}</div>}
        </div>
      )}
      <div className="panel__body">{children}</div>
    </section>
  )
}

/** A framed live-demo surface with an optional caption. */
export function Stage({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <div className="stage">
      <div className="stage__canvas">{children}</div>
      {caption && <p className="stage__caption muted">{caption}</p>}
    </div>
  )
}

export function WhyBox({ points }: { points: string[] }) {
  const { t } = useI18n()
  return (
    <div className="whybox">
      <p className="whybox__title">{t('lab.why')}</p>
      <ul>
        {points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  )
}
