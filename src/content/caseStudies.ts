import { useI18n } from '../app/i18n'
import type { CaseStudy, CaseStudyPhase } from '../types'
import type { Localized } from '../app/i18n'

interface RawSection {
  phase: CaseStudyPhase
  heading: Localized
  body: Localized<string[]>
}
interface RawCase {
  slug: string
  title: string
  subtitle: Localized
  role: Localized
  period: string
  stack: string[]
  summary: Localized
  disclosure: Localized
  sections: RawSection[]
}

const raw: RawCase[] = [
  {
    slug: 'soremo-os',
    title: 'SOREMO OS',
    subtitle: { en: 'Working inside a live creator platform', ja: '稼働中のクリエイター向けプラットフォームで働く' },
    role: { en: 'Frontend Engineer', ja: 'フロントエンドエンジニア' },
    period: '2026-06 — 2026-07',
    stack: ['React', 'TypeScript', 'WebSocket', 'REST APIs'],
    summary: {
      en: 'A case study on operating inside an existing production frontend: reading unfamiliar code, reproducing production-only failures, and reviewing the product from client and creator perspectives — not a greenfield rebuild.',
      ja: '既存の本番フロントエンドの中で機能した経験のケーススタディです。馴染みのないコードを読み、本番でしか起きない不具合を再現し、クライアントとクリエイターの視点でプロダクトをレビューする——ゼロからの作り直しではありません。',
    },
    disclosure: {
      en: 'This write-up deliberately contains no confidential business data, internal metrics, or personal information. It describes how I worked and what I learned — the parts that are mine to share.',
      ja: 'この記述には、機密のビジネスデータ・社内指標・個人情報を意図的に一切含めていません。あくまで自分の働き方と学び——共有してよい部分——のみを記しています。',
    },
    sections: [
      {
        phase: 'Problem',
        heading: { en: 'Joining a running product, not a blank repo', ja: '空のリポジトリではなく、稼働中のプロダクトに加わる' },
        body: {
          en: [
            'SOREMO runs a web service used by real creators. The task was not to build something new from scratch but to become useful inside a codebase that already existed and was already in front of users.',
            'That framing matters: the risk profile is different. A change is not "does it work on my machine" — it is "does it work in the running product, for real sessions, without breaking the paths people already depend on".',
          ],
          ja: [
            'ソレモは実際のクリエイターが使うWebサービスを運営しています。求められたのはゼロから新しいものを作ることではなく、すでに存在し、すでにユーザーの目の前で動いているコードベースの中で戦力になることでした。',
            'この前提が重要です。リスクの性質が違います。変更の基準は「自分の環境で動くか」ではなく「稼働中のプロダクトで、実際のセッションにおいて、人々が依存している経路を壊さずに動くか」です。',
          ],
        },
      },
      {
        phase: 'Investigation',
        heading: { en: 'Read before you write', ja: '書く前に、読む' },
        body: {
          en: [
            'I started by reading the existing code to build a mental model of how features were structured, how data flowed, and where the boundaries were — rather than pattern-matching my own habits onto it.',
            'Several issues only appeared in the production environment. I worked through those by reproducing the exact conditions, then reading the actual network and WebSocket traffic to see where a request failed or a socket message arrived in an unexpected shape — instead of guessing from the symptom.',
          ],
          ja: [
            'まず既存コードを読み、機能がどう構造化され、データがどう流れ、境界がどこにあるのかのメンタルモデルを作ることから始めました。自分の癖をそのまま当てはめるのではなく、です。',
            'いくつかの問題は本番環境でのみ発生しました。それらは条件を正確に再現し、実際のネットワーク・WebSocket の通信を読んで、どこでリクエストが失敗したか、あるいはソケットのメッセージが想定外の形で届いたかを確認して対処しました。症状から推測するのではなく、です。',
          ],
        },
      },
      {
        phase: 'Decision',
        heading: { en: 'Match the codebase, review from more than one seat', ja: 'コードベースに合わせ、複数の立場からレビューする' },
        body: {
          en: [
            'Where I made changes, I chose to follow the existing conventions of the codebase over introducing my own preferences. In a live product with other people maintaining it, consistency is worth more than a locally "better" pattern.',
            'For reviews I deliberately switched perspective: once as a client evaluating whether the product does its job, and once from a specialist / creator viewpoint evaluating whether the workflow actually fits how creators work. The two lenses catch different problems.',
          ],
          ja: [
            '変更を加える際は、自分の好みを持ち込むより既存の規約に従うことを選びました。他の人が保守する稼働中プロダクトでは、局所的に「より良い」書き方より一貫性のほうが価値があります。',
            'レビューでは意図的に視点を切り替えました。一度はプロダクトが役割を果たしているかを見るクライアントとして、もう一度はワークフローが実際のクリエイターの働き方に合っているかを見るスペシャリスト/クリエイターとして。二つのレンズは異なる問題を捉えます。',
          ],
        },
      },
      {
        phase: 'Implementation',
        heading: { en: 'UI work and targeted debugging', ja: 'UI実装と的を絞ったデバッグ' },
        body: {
          en: [
            'The hands-on work was UI implementation in React / TypeScript against the existing design, plus targeted debugging of issues that surfaced in production.',
            'Where AI tooling helped me move faster — scaffolding, exploring an unfamiliar area, drafting a fix — I treated its output as a first draft to be read, understood, and corrected, never as something to paste in on trust.',
          ],
          ja: [
            '実作業は、既存デザインに沿った React・TypeScript でのUI実装と、本番で表面化した問題への的を絞ったデバッグでした。',
            'AIツールが作業を速めてくれる場面——雛形づくり、未知の領域の探索、修正案の下書き——では、その出力を「読み、理解し、直すべき第一稿」として扱い、信用してそのまま貼り付けることは一切しませんでした。',
          ],
        },
      },
      {
        phase: 'Validation',
        heading: { en: 'Confirm against the running product', ja: '稼働中のプロダクトで確認する' },
        body: {
          en: [
            'Because the failures were environment-specific, validation meant confirming behaviour in the actual running product and reading the network / WebSocket activity to check that the error path was genuinely gone — not just that the happy path still rendered.',
          ],
          ja: [
            '不具合が環境固有だったため、検証は実際に稼働しているプロダクトで挙動を確認し、ネットワーク・WebSocket の通信を読んでエラー経路が本当に消えたかを確かめることを意味しました。うまくいく経路が表示されるだけでは不十分です。',
          ],
        },
      },
      {
        phase: 'Improvement',
        heading: { en: 'Turning observations into proposals', ja: '気づきを提案に変える' },
        body: {
          en: [
            'Beyond fixing what was assigned, I raised UI / UX and service-improvement proposals from what I noticed while working — framed as suggestions grounded in the client and creator perspectives, not opinion for its own sake.',
            'The broader takeaway I carried out: on a live product, most of the engineering value is in careful investigation and honest review. The code change is often small; knowing exactly why it is the right change is the hard part.',
          ],
          ja: [
            '割り当てられた修正にとどまらず、作業中に気づいたことから UI/UX やサービス改善の提案を出しました。単なる意見ではなく、クライアントとクリエイターの視点に根ざした提案として。',
            '持ち帰った大きな学びは、稼働中プロダクトではエンジニアリングの価値の多くが「丁寧な調査」と「正直なレビュー」にあるということです。コードの変更はしばしば小さく、なぜそれが正しい変更なのかを正確に知ることこそが難しい部分です。',
          ],
        },
      },
    ],
  },
]

export function useCaseStudies(): CaseStudy[] {
  const { locale } = useI18n()
  return raw.map((r) => ({
    slug: r.slug,
    title: r.title,
    subtitle: r.subtitle[locale],
    role: r.role[locale],
    period: r.period,
    stack: r.stack,
    summary: r.summary[locale],
    disclosure: r.disclosure[locale],
    sections: r.sections.map((s) => ({ phase: s.phase, heading: s.heading[locale], body: s.body[locale] })),
  }))
}
