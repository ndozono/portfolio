import { Link } from 'react-router-dom'
import { Seo } from '../app/Seo'
import { useI18n } from '../app/i18n'

export default function NotFound() {
  const { t, locale } = useI18n()
  return (
    <div className="page container">
      <Seo title="Not found" />
      <div className="page-head">
        <p className="eyebrow mono">404</p>
        <h1 className="page-head__title">{t('nf.title')}</h1>
        <p className="page-head__lede">
          {locale === 'ja' ? (
            <>
              URLがどの画面にも一致しませんでした。<Link to="/">ホーム</Link>へ、または <kbd>⌘</kbd>
              <kbd>K</kbd> でどこへでも移動できます。
            </>
          ) : (
            <>
              The URL didn’t match any screen. Try the <Link to="/">home page</Link> or press <kbd>⌘</kbd>
              <kbd>K</kbd> to jump anywhere.
            </>
          )}
        </p>
      </div>
    </div>
  )
}
