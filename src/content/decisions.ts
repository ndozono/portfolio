import { useI18n } from '../app/i18n'
import type { Decision } from '../types'
import type { Localized } from '../app/i18n'

interface RawDecision {
  id: string
  question: Localized
  problem: Localized
  decision: Localized
  alternatives: { name: string; why: Localized }[]
  tradeoffs: Localized<string[]>
  result: Localized
}

const raw: RawDecision[] = [
  {
    id: 'vite',
    question: { en: 'Why Vite?', ja: 'なぜ Vite なのか?' },
    problem: {
      en: 'I wanted a fast local feedback loop and a modern, ESM-native build without hand-configuring a bundler.',
      ja: 'バンドラを手作業で設定せずに、速いローカルのフィードバックループと、モダンで ESM ネイティブなビルドが欲しかった。',
    },
    decision: {
      en: 'Use Vite as the dev server and build tool. Dev uses native ESM + esbuild for near-instant startup and HMR; production builds go through Rollup.',
      ja: '開発サーバー兼ビルドツールとして Vite を採用。開発ではネイティブ ESM と esbuild でほぼ即時の起動と HMR、本番ビルドは Rollup を通す。',
    },
    alternatives: [
      { name: 'Create React App', why: { en: 'Effectively unmaintained, slow dev server, opaque webpack config.', ja: '実質メンテされておらず、開発サーバーが遅く、webpack 設定が不透明。' } },
      { name: 'Next.js', why: { en: 'Excellent, but this is a client-rendered showcase with no server/SSR needs — the framework would be weight I do not use.', ja: '優秀だが、これはSSR不要のクライアント描画のショーケース。使わない重さになる。' } },
      { name: 'Raw esbuild / webpack', why: { en: 'More control, but I would be reimplementing what Vite already does well.', ja: '制御は増えるが、Vite が既にうまくやることを再実装することになる。' } },
    ],
    tradeoffs: {
      en: ['Dev (esbuild) and prod (Rollup) use different engines, so I verify the production build, not just dev.', 'Less "batteries included" than Next — routing and data are my responsibility (which suits a showcase).'],
      ja: ['開発(esbuild)と本番(Rollup)でエンジンが異なるため、開発だけでなく本番ビルドも必ず確認する。', 'Next ほど全部入りではなく、ルーティングやデータは自分の責任(ショーケースには好都合)。'],
    },
    result: {
      en: 'Sub-second cold start and instant HMR, with a small, code-split production bundle. See the Performance lab for live numbers.',
      ja: '1秒未満のコールドスタートと即時HMR、コード分割された小さな本番バンドル。実測値はパフォーマンスラボで。',
    },
  },
  {
    id: 'typescript',
    question: { en: 'Why TypeScript (strict)?', ja: 'なぜ TypeScript(strict)なのか?' },
    problem: {
      en: 'UI state has many shapes — loading, empty, error, offline, optimistic. Tracking those in my head is where bugs come from.',
      ja: 'UIの状態は多様——ローディング、空、エラー、オフライン、楽観的更新。それを頭の中だけで追うことがバグの温床になる。',
    },
    decision: {
      en: 'TypeScript with `strict` and `noUncheckedIndexedAccess` on. Model UI state with discriminated unions so impossible states are unrepresentable and switches are exhaustive.',
      ja: '`strict` と `noUncheckedIndexedAccess` を有効化。UIの状態を判別可能なユニオンでモデル化し、あり得ない状態を表現不能にし、switch を網羅的にする。',
    },
    alternatives: [
      { name: 'JavaScript + JSDoc', why: { en: 'Lighter, but weaker guarantees and worse refactoring across a growing codebase.', ja: '軽量だが保証が弱く、大きくなるコードベースでのリファクタが辛い。' } },
      { name: 'TypeScript non-strict', why: { en: 'Lets `any` and implicit `undefined` back in — which defeats the reason to adopt it.', ja: '`any` や暗黙の `undefined` を許してしまい、採用の意味が薄れる。' } },
    ],
    tradeoffs: {
      en: ['More up-front typing, and occasional wrestling with generics.', '`noUncheckedIndexedAccess` forces explicit handling of array/object access — verbose, but it catches real bugs.'],
      ja: ['前もっての型付けが増え、ジェネリクスと格闘することもある。', '`noUncheckedIndexedAccess` は配列・オブジェクトアクセスの明示的処理を強制する。冗長だが実バグを防ぐ。'],
    },
    result: {
      en: 'Refactors are cheap and mostly compiler-guided. The State lab uses a single discriminated union that makes every state explicit.',
      ja: 'リファクタが安価で、多くはコンパイラに導かれる。状態ラボは単一の判別ユニオンで各状態を明示している。',
    },
  },
  {
    id: 'no-ui-lib',
    question: { en: 'Why hand-build the components instead of using a UI library?', ja: 'なぜUIライブラリを使わず自作するのか?' },
    problem: {
      en: 'A component library (MUI, Chakra, shadcn) would be faster — but this project exists to show that I can build accessible primitives, not that I can install one.',
      ja: 'コンポーネントライブラリ(MUI、Chakra、shadcn)なら速い。しかし本プロジェクトの目的は、ライブラリを導入できることではなく、アクセシブルなプリミティブを自分で作れることを示すこと。',
    },
    decision: {
      en: 'Build the primitives (Modal, Tabs, Dropdown, Tooltip, Toast, Command Palette, etc.) directly, with focus management, keyboard support and ARIA handled by hand.',
      ja: 'プリミティブ(Modal、Tabs、Dropdown、Tooltip、Toast、コマンドパレット等)を直接構築し、フォーカス管理・キーボード対応・ARIA を自分で扱う。',
    },
    alternatives: [
      { name: 'Radix / Headless UI', why: { en: 'What I would reach for on a real product — the correct professional choice. Here it would hide the exact skill I am demonstrating.', ja: '実プロダクトなら選ぶ、プロとして正しい選択。ここでは示したいスキルそのものを隠してしまう。' } },
      { name: 'A full styled library', why: { en: 'Fastest to ship, but the components would be theirs, not mine.', ja: '出荷は最速だが、コンポーネントは自分のものにならない。' } },
    ],
    tradeoffs: {
      en: ['More code to own and more accessibility edge cases to get right myself.', 'On a real team I would justify a headless library rather than re-solving solved problems — and I say so plainly.'],
      ja: ['保有するコードが増え、自分で正しく扱うアクセシビリティのエッジケースも増える。', '実チームでは、解決済みの問題を解き直すよりヘッドレスライブラリを選ぶ理由を説明する——それをはっきり述べる。'],
    },
    result: {
      en: 'Every primitive in the Component lab is keyboard-operable and screen-reader-labelled, and I can explain each decision line by line.',
      ja: 'コンポーネントラボの各プリミティブはキーボード操作可能でスクリーンリーダー対応。各判断を一行ずつ説明できる。',
    },
  },
  {
    id: 'state',
    question: { en: 'Why no global state library?', ja: 'なぜグローバル状態ライブラリを使わないのか?' },
    problem: {
      en: 'The app needs shared preferences and toasts, but very little truly global mutable state.',
      ja: 'アプリに必要な共有状態は設定とトースト程度で、真にグローバルな可変状態はごくわずか。',
    },
    decision: {
      en: 'React Context for genuinely cross-cutting concerns (preferences, toasts) and local state everywhere else. A small bounded undo/redo hook for the Playground.',
      ja: '本当に横断的な関心事(設定・トースト)には React Context、それ以外はローカル状態。プレイグラウンド用に小さな上限付き undo/redo フック。',
    },
    alternatives: [
      { name: 'Redux Toolkit', why: { en: 'Powerful, but this app has no complex shared state graph to justify the boilerplate.', ja: '強力だが、ボイラープレートを正当化する複雑な共有状態グラフがこのアプリにはない。' } },
      { name: 'Zustand / Jotai', why: { en: 'Great libraries; still more than this scope needs. I would adopt one when server-cache or cross-feature state actually appears.', ja: '良いライブラリだが、この規模には過剰。サーバーキャッシュや機能横断の状態が実際に現れたら採用する。' } },
    ],
    tradeoffs: {
      en: ['Context re-renders consumers on change, so I keep provider values memoised and contexts narrow.', 'No time-travel devtools out of the box (hence the hand-rolled history hook for the Playground).'],
      ja: ['Context は変更時に購読側を再描画するため、provider の値をメモ化しコンテキストを狭く保つ。', '標準ではタイムトラベル devtools がない(だからプレイグラウンドには自作の履歴フックを用意)。'],
    },
    result: {
      en: 'Minimal indirection. State lives as close to where it is used as possible.',
      ja: '間接参照は最小限。状態は使う場所のできるだけ近くに置く。',
    },
  },
  {
    id: 'structure',
    question: { en: 'Why this folder structure?', ja: 'なぜこのフォルダ構成なのか?' },
    problem: {
      en: 'A flat `components/` folder stops scaling once features get their own logic, state and sub-components.',
      ja: '機能が独自のロジック・状態・サブコンポーネントを持ち始めると、フラットな `components/` はスケールしなくなる。',
    },
    decision: {
      en: 'Feature-based organisation: `features/<name>` owns its screens and logic, `components/` holds shared primitives, `lib/` holds framework-agnostic utilities, `hooks/` holds reusable behaviour.',
      ja: '機能ベースの構成。`features/<name>` が画面とロジックを持ち、`components/` が共有プリミティブ、`lib/` がフレームワーク非依存のユーティリティ、`hooks/` が再利用可能な振る舞いを持つ。',
    },
    alternatives: [
      { name: 'Layer-first', why: { en: 'Fine when small; couples unrelated features and makes deletion risky.', ja: '小規模なら良いが、無関係な機能を結合させ、削除を危険にする。' } },
      { name: 'Atomic design folders', why: { en: 'Useful vocabulary, but the atom/molecule/organism split is often arbitrary in practice.', ja: '語彙としては有用だが、原子/分子/有機体の分割は実務ではしばしば恣意的。' } },
    ],
    tradeoffs: {
      en: ['Some judgement calls about "shared vs feature-local" — resolved by moving things up only when a second feature needs them.'],
      ja: ['「共有か機能ローカルか」の判断が必要——2つ目の機能が必要としたときにだけ上位へ移動して解決する。'],
    },
    result: {
      en: 'Each feature is a deletable, understandable unit. The Architecture Explorer visualises these boundaries.',
      ja: '各機能は削除可能で理解しやすい単位。アーキテクチャエクスプローラがこの境界を可視化する。',
    },
  },
]

export function useDecisions(): Decision[] {
  const { locale } = useI18n()
  return raw.map((r) => ({
    id: r.id,
    question: r.question[locale],
    problem: r.problem[locale],
    decision: r.decision[locale],
    alternatives: r.alternatives.map((a) => ({ name: a.name, why: a.why[locale] })),
    tradeoffs: r.tradeoffs[locale],
    result: r.result[locale],
  }))
}
