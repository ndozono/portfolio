import { useI18n } from '../app/i18n'

/** Locale-independent facts. */
export const profile = {
  name: 'NAGISA DOZONO',
  nameJa: '堂野 なぎさ',
  location: 'Japan',
  stack: ['React', 'TypeScript', 'Vite'],
  links: {
    github: 'https://github.com/ndozono',
    wantedly: 'https://www.wantedly.com/',
    x: 'https://x.com/',
    email: 'nqtri.zzz@gmail.com',
  },
} as const

const text = {
  role: { en: 'Frontend Engineer', ja: 'フロントエンドエンジニア' },
  tagline: {
    en: 'Production-minded frontend engineer building usable, maintainable interfaces.',
    ja: '実運用を見据え、使いやすく保守しやすいインターフェースをつくるフロントエンドエンジニア。',
  },
  intro: {
    en: 'I build interfaces the way products are actually shipped — thinking past the happy path to loading, empty, and error states, keyboard and screen-reader users, render cost, and the person who maintains the code next.',
    ja: 'プロダクトが実際に世に出る形を前提にUIをつくります。うまくいく経路だけでなく、ローディング・空・エラーの各状態、キーボードやスクリーンリーダーの利用者、レンダリングのコスト、そして次にこのコードを保守する人まで考えます。',
  },
  availableFor: {
    en: ['Frontend Engineer', 'UI Engineer', 'Product Engineer'],
    ja: ['フロントエンドエンジニア', 'UIエンジニア', 'プロダクトエンジニア'],
  },
}

export function useProfile() {
  const { locale } = useI18n()
  return {
    ...profile,
    role: text.role[locale],
    tagline: text.tagline[locale],
    intro: text.intro[locale],
    availableFor: text.availableFor[locale],
  }
}
