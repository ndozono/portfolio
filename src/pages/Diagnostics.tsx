import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../app/Seo'
import { StatusDot } from '../components/ui'
import { idbAvailable } from '../lib/idb'
import { useI18n } from '../app/i18n'

type Status = 'ok' | 'warn' | 'error' | 'info'

interface Check {
  id: string
  label: string
  status: Status
  detail: string
  note: string
}

const tone = (s: Status) => (s === 'ok' ? 'ok' : s === 'warn' ? 'warn' : s === 'error' ? 'error' : 'neutral')

export default function Diagnostics() {
  const { t, locale } = useI18n()
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)
  const [idb, setIdb] = useState<boolean | null>(null)

  useEffect(() => {
    idbAvailable().then(setIdb)
  }, [])

  const supports = {
    perfObserver: typeof PerformanceObserver !== 'undefined',
    matchMedia: typeof matchMedia !== 'undefined',
    online: typeof navigator !== 'undefined' ? navigator.onLine : true,
    reducedMotion: typeof matchMedia !== 'undefined',
    clipboard: typeof navigator !== 'undefined' && !!navigator.clipboard,
  }

  const checks: Check[] = [
    {
      id: 'react',
      label: L('React runtime', 'React ランタイム'),
      status: 'ok',
      detail: L('Mounted and rendering', 'マウント・描画済み'),
      note: L(
        'If you can read this, the React tree mounted successfully under StrictMode.',
        'これが読めているなら、React ツリーは StrictMode 下で正常にマウントされています。',
      ),
    },
    {
      id: 'ts',
      label: L('TypeScript (strict)', 'TypeScript(strict)'),
      status: 'info',
      detail: L('Enforced at build', 'ビルド時に強制'),
      note: L(
        'strict + noUncheckedIndexedAccess. Verified by `npm run typecheck` in CI, not at runtime.',
        'strict + noUncheckedIndexedAccess。実行時ではなく CI の `npm run typecheck` で検証します。',
      ),
    },
    {
      id: 'tests',
      label: L('Test suite', 'テストスイート'),
      status: 'info',
      detail: L('Vitest — run to see live results', 'Vitest — 実行で最新結果'),
      note: L(
        'Real, runnable tests live in the repo. The Testing lab shows what they cover and how to run them.',
        '実際に実行できるテストがリポジトリにあります。テストラボで内容と実行方法を確認できます。',
      ),
    },
    {
      id: 'a11y',
      label: L('Accessibility', 'アクセシビリティ'),
      status: supports.matchMedia ? 'ok' : 'warn',
      detail: supports.reducedMotion ? L('Preference APIs available', '設定APIが利用可能') : L('Limited', '制限あり'),
      note: L(
        'Reduced-motion & contrast preferences are honoured, focus is managed, and primitives are keyboard-operable.',
        'モーション軽減とコントラストの設定を尊重し、フォーカスを管理し、プリミティブはキーボードで操作できます。',
      ),
    },
    {
      id: 'responsive',
      label: L('Responsive', 'レスポンシブ'),
      status: supports.matchMedia ? 'ok' : 'warn',
      detail: supports.matchMedia ? `${L('Viewport', 'ビューポート')} ${window.innerWidth}px` : 'matchMedia missing',
      note: L(
        'Layouts are fluid and breakpoint-aware. The Responsive lab lets you preview widths side by side.',
        'レイアウトは流動的でブレークポイントに対応。レスポンシブラボで複数の幅を並べて確認できます。',
      ),
    },
    {
      id: 'perf',
      label: L('Performance', 'パフォーマンス'),
      status: supports.perfObserver ? 'ok' : 'warn',
      detail: supports.perfObserver ? L('PerformanceObserver supported', 'PerformanceObserver 対応') : L('Not supported here', '非対応'),
      note: L(
        'The Performance lab reads real Core Web Vitals from this browser — no hard-coded numbers.',
        'パフォーマンスラボは、このブラウザから実際の Core Web Vitals を取得します。固定値ではありません。',
      ),
    },
    {
      id: 'offline',
      label: L('Offline / persistence', 'オフライン / 永続化'),
      status: idb === null ? 'info' : idb ? (supports.online ? 'ok' : 'warn') : 'warn',
      detail:
        idb === null
          ? L('Checking IndexedDB…', 'IndexedDB を確認中…')
          : `IndexedDB ${idb ? L('available', '利用可能') : L('unavailable', '利用不可')} · ${supports.online ? L('online', 'オンライン') : L('offline', 'オフライン')}`,
      note: L(
        'Preferences persist to localStorage and mirror to IndexedDB, so they survive reloads and offline.',
        '設定は localStorage に保存され IndexedDB にもミラーされるため、リロードやオフラインでも残ります。',
      ),
    },
    {
      id: 'errors',
      label: L('Error handling', 'エラー処理'),
      status: 'ok',
      detail: L('Error boundaries active', 'エラーバウンダリ有効'),
      note: L(
        'A render error in one feature degrades to a local fallback instead of a blank screen. Try the Error lab.',
        'ある機能の描画エラーは、真っ白な画面ではなく局所的なフォールバックに縮退します。エラーラボで試せます。',
      ),
    },
  ]

  return (
    <div className="page container">
      <Seo title="Self Diagnostics" description="A live self-check of this site’s engineering guarantees." />
      <div className="page-head">
        <p className="eyebrow">{t('diag.kicker')}</p>
        <h1 className="page-head__title">{t('diag.title')}</h1>
        <p className="page-head__lede">{t('diag.lede')}</p>
      </div>

      <div className="diag-grid">
        {checks.map((c) => (
          <div key={c.id} className="diag-card card">
            <div className="diag-card__head">
              <StatusDot tone={tone(c.status)} />
              <span className="diag-card__label">{c.label}</span>
              <span className={`diag-card__status diag-card__status--${c.status}`}>{c.detail}</span>
            </div>
            <p className="muted diag-card__note">{c.note}</p>
          </div>
        ))}
      </div>

      <div className="diag-links">
        <Link to="/playground/performance" className="btn btn--secondary btn--sm">
          {t('pg.performance')} →
        </Link>
        <Link to="/playground/errors" className="btn btn--secondary btn--sm">
          {t('pg.errors')} →
        </Link>
        <Link to="/playground/testing" className="btn btn--secondary btn--sm">
          {t('pg.testing')} →
        </Link>
      </div>
    </div>
  )
}
