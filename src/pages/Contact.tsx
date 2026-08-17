import { useState } from 'react'
import { Seo } from '../app/Seo'
import { Button, Input, Textarea } from '../components/ui'
import { useToast } from '../app/toast'
import { profile, useProfile } from '../content/profile'
import { useI18n } from '../app/i18n'

interface FormState {
  name: string
  email: string
  message: string
}
type Errors = Partial<Record<keyof FormState, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const { push } = useToast()
  const { t } = useI18n()
  const p = useProfile()
  const [values, setValues] = useState<FormState>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)

  const validate = (v: FormState): Errors => {
    const e: Errors = {}
    if (!v.name.trim()) e.name = t('contact.errName')
    if (!v.email.trim()) e.email = t('contact.errEmail')
    else if (!EMAIL_RE.test(v.email)) e.email = t('contact.errEmailInvalid')
    if (v.message.trim().length < 10) e.message = t('contact.errMessage')
    return e
  }

  const update = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      push(t('contact.fixFields'), 'error')
      return
    }
    // Static site, no backend: validate fully client-side, then hand off to a
    // real mailto: rather than fake a server submission.
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 500))
    const subject = encodeURIComponent(`Portfolio contact from ${values.name}`)
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`)
    window.location.href = `mailto:${profile.links.email}?subject=${subject}&body=${body}`
    setSubmitting(false)
    push(t('contact.opening'), 'success')
  }

  return (
    <div className="page container contact">
      <Seo title="Contact" description={`Get in touch with ${profile.name}, Frontend Engineer.`} />
      <div className="page-head">
        <p className="eyebrow">{t('contact.kicker')}</p>
        <h1 className="page-head__title">{t('contact.title')}</h1>
        <p className="page-head__lede">{p.tagline}</p>
      </div>

      <div className="contact__grid">
        <form className="contact__form" onSubmit={onSubmit} noValidate>
          <Input label={t('contact.name')} value={values.name} onChange={update('name')} error={errors.name} required autoComplete="name" />
          <Input
            label={t('contact.email')}
            type="email"
            value={values.email}
            onChange={update('email')}
            error={errors.email}
            required
            autoComplete="email"
          />
          <Textarea
            label={t('contact.message')}
            value={values.message}
            onChange={update('message')}
            error={errors.message}
            hint={t('contact.messageHint')}
            rows={5}
            required
          />
          <Button type="submit" loading={submitting} size="lg">
            {t('contact.send')}
          </Button>
          <p className="muted contact__note">{t('contact.note')}</p>
        </form>

        <aside className="contact__aside">
          <div className="card contact__card">
            <p className="eyebrow">{t('contact.availableFor')}</p>
            <ul className="contact__roles">
              {p.availableFor.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="card contact__card">
            <p className="eyebrow">{t('contact.elsewhere')}</p>
            <ul className="contact__links">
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
                <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
              </li>
            </ul>
          </div>
          <div className="card contact__card">
            <p className="eyebrow">{t('contact.now')}</p>
            <p className="contact__now">
              <strong>株式会社P&amp;S</strong> — Frontend Engineer
              <br />
              <span className="muted">2026/07 — {t('common.present')}</span>
            </p>
            <p className="contact__now">
              <strong>株式会社ソレモ</strong> — Frontend Engineer
              <br />
              <span className="muted">2026/06 — 2026/07</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
