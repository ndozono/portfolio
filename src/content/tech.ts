import { useI18n } from '../app/i18n'
import type { TechItem } from '../types'
import type { Localized } from '../app/i18n'

interface RawTech {
  id: string
  name: string
  role: Localized
  where: Localized
  why: Localized
  solves: Localized
}

const raw: RawTech[] = [
  { id: 'react', name: 'React 19', role: { en: 'UI runtime', ja: 'UIランタイム' }, where: { en: 'Every screen and primitive.', ja: 'すべての画面とプリミティブ。' }, why: { en: 'Component model + hooks match how I decompose interfaces.', ja: 'コンポーネントモデルとフックが、UIの分解の仕方に合う。' }, solves: { en: 'Declarative rendering and composition of interactive state.', ja: '宣言的な描画と、インタラクティブな状態の合成。' } },
  { id: 'typescript', name: 'TypeScript', role: { en: 'Type system', ja: '型システム' }, where: { en: 'The whole codebase, in strict mode.', ja: 'コードベース全体を strict モードで。' }, why: { en: 'Discriminated unions make impossible UI states unrepresentable.', ja: '判別可能なユニオンで、あり得ないUI状態を表現不能にする。' }, solves: { en: 'Whole classes of state bugs, caught at compile time.', ja: '状態に起因するバグの一群をコンパイル時に捕捉。' } },
  { id: 'vite', name: 'Vite', role: { en: 'Build tool', ja: 'ビルドツール' }, where: { en: 'Dev server + production build.', ja: '開発サーバーと本番ビルド。' }, why: { en: 'Instant HMR in dev, code-split Rollup output in prod.', ja: '開発では即時HMR、本番ではコード分割された Rollup 出力。' }, solves: { en: 'Fast feedback loop without hand-configured bundling.', ja: '手作業のバンドル設定なしで速いフィードバックループ。' } },
  { id: 'vitest', name: 'Vitest', role: { en: 'Unit testing', ja: 'ユニットテスト' }, where: { en: 'Utilities, hooks and primitives.', ja: 'ユーティリティ・フック・プリミティブ。' }, why: { en: 'Shares Vite config; fast, jsdom-based.', ja: 'Vite の設定を共有。高速で jsdom ベース。' }, solves: { en: 'Confidence that logic and components behave as specified.', ja: 'ロジックとコンポーネントが仕様どおりに動く確信。' } },
  { id: 'router', name: 'React Router', role: { en: 'Routing', ja: 'ルーティング' }, where: { en: 'Route-level code splitting via lazy().', ja: 'lazy() によるルート単位のコード分割。' }, why: { en: 'Standard client routing with data-free simplicity here.', ja: '標準的なクライアントルーティングをシンプルに。' }, solves: { en: 'URL-addressable views and per-route bundle splitting.', ja: 'URLで到達できる画面と、ルートごとのバンドル分割。' } },
  { id: 'idb', name: 'IndexedDB', role: { en: 'Durable storage', ja: '永続ストレージ' }, where: { en: 'Playground drafts + mirrored preferences.', ja: 'プレイグラウンドの下書きと設定のミラー。' }, why: { en: 'Structured, larger-than-cookie client persistence.', ja: 'クッキーより大きく構造化されたクライアント保存。' }, solves: { en: 'State that survives reloads and offline.', ja: 'リロードやオフラインでも残る状態。' } },
  { id: 'perf', name: 'Performance API', role: { en: 'Measurement', ja: '計測' }, where: { en: 'The Performance lab.', ja: 'パフォーマンスラボ。' }, why: { en: 'Real Core Web Vitals from the visitor’s browser.', ja: '訪問者のブラウザから取得する実際の Core Web Vitals。' }, solves: { en: 'Honest, verifiable performance numbers.', ja: '正直で検証可能なパフォーマンス数値。' } },
  { id: 'observers', name: 'Web Observers', role: { en: 'Platform APIs', ja: 'プラットフォームAPI' }, where: { en: 'PerformanceObserver, matchMedia, IntersectionObserver.', ja: 'PerformanceObserver・matchMedia・IntersectionObserver。' }, why: { en: 'Native APIs over libraries where the platform already solves it.', ja: 'プラットフォームが既に解決している領域はライブラリより標準API。' }, solves: { en: 'Efficient reactions to layout, viewport and paint events.', ja: 'レイアウト・ビューポート・描画イベントへの効率的な反応。' } },
]

export function useTech(): TechItem[] {
  const { locale } = useI18n()
  return raw.map((r) => ({
    id: r.id,
    name: r.name,
    role: r.role[locale],
    where: r.where[locale],
    why: r.why[locale],
    solves: r.solves[locale],
  }))
}
