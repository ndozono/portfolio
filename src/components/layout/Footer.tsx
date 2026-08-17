import { Link } from 'react-router-dom'
import { profile, useProfile } from '../../content/profile'
import { useI18n } from '../../app/i18n'

/** external links get rel="noopener noreferrer" to avoid reverse-tabnabbing. */
function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export function Footer() {
  const { t } = useI18n()
  const p = useProfile()
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__name">{profile.name}</p>
          <p className="muted">
            {p.role} · {profile.stack.join(' / ')}
          </p>
        </div>
        <nav className="site-footer__links" aria-label="Footer">
          <Link to="/experience">{t('nav.experience')}</Link>
          <Link to="/case-studies">{t('nav.caseStudies')}</Link>
          <Link to="/playground/decisions">{t('pg.decisions')}</Link>
          <Link to="/contact">{t('nav.contact')}</Link>
          <ExternalLink href={profile.links.github}>{t('common.github')}</ExternalLink>
        </nav>
        <p className="site-footer__meta muted">
          {t('footer.builtWith')}{' '}
          <ExternalLink href={`${profile.links.github}/portfolio`}>{t('footer.viewSource')}</ExternalLink>.
        </p>
      </div>
    </footer>
  )
}
