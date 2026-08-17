import { useI18n } from '../app/i18n'
import type { Experience } from '../types'
import type { Localized } from '../app/i18n'

interface RawExperience {
  id: string
  company: string
  companyJa: string
  role: Localized
  start: string
  end: string | 'present'
  current: boolean
  summary: Localized
  context: Localized
  responsibilities: Localized<string[]>
  technologies: string[]
  engineeringFocus: Localized<string[]>
  learnings: Localized<string[]>
}

const raw: RawExperience[] = [
  {
    id: 'ps',
    company: 'P&S, Inc.',
    companyJa: '株式会社P&S',
    role: { en: 'Frontend Engineer', ja: 'フロントエンドエンジニア' },
    start: '2026-07',
    end: 'present',
    current: true,
    summary: {
      en: 'Current role. Frontend engineering on production web products.',
      ja: '現職。実運用中のWebプロダクトのフロントエンド開発。',
    },
    context: {
      en: 'My current position, started July 2026. This section is written to be updated as the work develops — I keep it honest to what I can actually speak to rather than padding it with detail I cannot yet stand behind.',
      ja: '2026年7月に着任した現職です。この項目は、業務の進展に合わせて更新できるように書いています。まだ裏づけを持って語れない内容で膨らませることはせず、実際に話せることだけを正直に記します。',
    },
    responsibilities: {
      en: ['Frontend development with React and TypeScript', 'Implementing and maintaining UI features', 'Collaborating on product and interface decisions'],
      ja: ['React・TypeScript によるフロントエンド開発', 'UI機能の実装と保守', 'プロダクトとUIに関する意思決定への参加'],
    },
    technologies: ['React', 'TypeScript', 'Vite'],
    engineeringFocus: {
      en: ['Writing components that are easy to change, not just easy to write', 'Keeping type safety strict so refactors stay cheap', 'Treating loading / empty / error states as part of the feature'],
      ja: ['書きやすさだけでなく「変えやすい」コンポーネント設計', '型安全を厳格に保ち、リファクタのコストを下げる', 'ローディング・空・エラーの各状態を機能の一部として扱う'],
    },
    learnings: {
      en: ['This is an active role — learnings here will grow with the work rather than being claimed up front.'],
      ja: ['現在進行中の職務であり、学びは業務の進展とともに追記していきます(先取りして誇張はしません)。'],
    },
  },
  {
    id: 'soremo',
    company: 'SOREMO, Inc.',
    companyJa: '株式会社ソレモ',
    role: { en: 'Frontend Engineer', ja: 'フロントエンドエンジニア' },
    start: '2026-06',
    end: '2026-07',
    current: false,
    summary: {
      en: 'Frontend development on a production web service for creators.',
      ja: 'クリエイター向けの実運用Webサービスのフロントエンド開発。',
    },
    context: {
      en: 'Worked on a real, live web service used by creators. The value of this experience was less about greenfield building and more about operating inside an existing production codebase: reading unfamiliar code, reproducing issues in the running product, and reviewing the experience from more than one point of view.',
      ja: 'クリエイターが実際に利用する稼働中のWebサービスに携わりました。ここでの価値は、ゼロから作ることよりも、既存の本番コードベースの中で機能すること——馴染みのないコードを読み、稼働中のプロダクトで問題を再現し、複数の視点から体験をレビューすること——にありました。',
    },
    responsibilities: {
      en: ['Frontend development in React / TypeScript', 'UI implementation against an existing design and codebase', 'Reading and understanding existing code before changing it', 'Debugging issues in the production environment', 'Investigating API / WebSocket-related errors', 'Reviewing the product from a client perspective', 'Reviewing the product from a specialist / creator perspective', 'Proposing UI / UX and service improvements', 'Using AI tooling to assist development, with human review'],
      ja: ['React・TypeScript によるフロントエンド開発', '既存のデザイン・コードベースに沿ったUI実装', '変更する前に既存コードを読んで理解する', '本番環境での不具合のデバッグ', 'API・WebSocket 系のエラー調査', 'クライアント視点でのプロダクトレビュー', 'スペシャリスト・クリエイター視点でのレビュー', 'UI/UX とサービス改善の提案', '人によるレビューを前提としたAIツールの活用'],
    },
    technologies: ['React', 'TypeScript', 'WebSocket', 'REST APIs'],
    engineeringFocus: {
      en: ['Understanding a codebase I did not write before touching it', 'Reproducing and narrowing down production-only errors', 'Reading network / WebSocket failures rather than guessing at them', 'Separating "a bug" from "a UX gap" when reviewing'],
      ja: ['自分が書いていないコードベースを、触る前に理解する', '本番環境でしか起きないエラーを再現し、原因を絞り込む', '症状から推測せず、ネットワーク・WebSocket の失敗を実際に読む', 'レビュー時に「バグ」と「UXの課題」を切り分ける'],
    },
    learnings: {
      en: ['Most frontend work on a live product is investigation, not typing — the fix is usually small once the cause is understood.', 'Reviewing from both a client and a creator viewpoint surfaces problems that a purely technical review misses.', 'AI assistance is only as good as the review around it; the engineer still owns the outcome.'],
      ja: ['稼働中プロダクトのフロントエンド業務の多くは「入力」ではなく「調査」。原因さえ分かれば修正は小さいことが多い。', 'クライアントとクリエイター、両方の視点でレビューすると、純粋に技術的なレビューでは見落とす問題が見えてくる。', 'AIの支援は周囲のレビューの質次第。成果の責任は最終的にエンジニアが負う。'],
    },
  },
]

export function useExperiences(): Experience[] {
  const { locale } = useI18n()
  return raw.map((r) => ({
    id: r.id,
    company: r.company,
    companyJa: r.companyJa,
    role: r.role[locale],
    start: r.start,
    end: r.end,
    current: r.current,
    summary: r.summary[locale],
    context: r.context[locale],
    responsibilities: r.responsibilities[locale],
    technologies: r.technologies,
    engineeringFocus: r.engineeringFocus[locale],
    learnings: r.learnings[locale],
  }))
}
