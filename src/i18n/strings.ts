/**
 * Chrome / UI string dictionary. Content that is narrative (experience, case
 * studies, decisions) is localized in the content modules instead; this file
 * holds the reusable interface strings. Every key exists in both languages.
 */
type Entry = { en: string; ja: string }

export const strings = {
  // --- Nav / header ---
  'nav.home': { en: 'Home', ja: 'ホーム' },
  'nav.experience': { en: 'Experience', ja: '経歴' },
  'nav.caseStudies': { en: 'Case Studies', ja: 'ケーススタディ' },
  'nav.playground': { en: 'Playground', ja: 'プレイグラウンド' },
  'nav.diagnostics': { en: 'Diagnostics', ja: '自己診断' },
  'nav.contact': { en: 'Contact', ja: 'お問い合わせ' },
  'header.search': { en: 'Search', ja: '検索' },
  'header.openPalette': { en: 'Open command palette', ja: 'コマンドパレットを開く' },
  'header.toLight': { en: 'Switch to light theme', ja: 'ライトテーマに切り替え' },
  'header.toDark': { en: 'Switch to dark theme', ja: 'ダークテーマに切り替え' },
  'header.openPrefs': { en: 'Open preferences', ja: '設定を開く' },
  'header.toggleNav': { en: 'Toggle navigation', ja: 'ナビゲーションを開閉' },
  'header.langToJa': { en: '日本語に切り替え', ja: '日本語に切り替え' },
  'header.langToEn': { en: 'Switch to English', ja: 'Switch to English' },

  // --- Common ---
  'common.github': { en: 'GitHub', ja: 'GitHub' },
  'common.wantedly': { en: 'Wantedly', ja: 'Wantedly' },
  'common.x': { en: 'X', ja: 'X' },
  'common.contact': { en: 'Contact', ja: 'お問い合わせ' },
  'common.retry': { en: 'Retry', ja: '再試行' },
  'common.close': { en: 'Close', ja: '閉じる' },
  'common.done': { en: 'Done', ja: '完了' },
  'common.cancel': { en: 'Cancel', ja: 'キャンセル' },
  'common.reset': { en: 'Reset to defaults', ja: '初期設定に戻す' },
  'common.clear': { en: 'Clear', ja: 'クリア' },
  'common.current': { en: 'Current', ja: '現職' },
  'common.present': { en: 'Present', ja: '現在' },
  'common.goBack': { en: 'Go back', ja: '戻る' },
  'common.viewDetails': { en: 'View details', ja: '詳細を見る' },
  'common.reportIssue': { en: 'Report issue', ja: '問題を報告' },
  'common.tryAgain': { en: 'Try again', ja: 'もう一度試す' },

  // --- Hero ---
  'hero.available': { en: 'Available for frontend roles', ja: 'フロントエンド職を募集中' },
  'hero.enterPlayground': { en: 'Enter the playground', ja: 'プレイグラウンドへ' },
  'hero.readCase': { en: 'Read a case study', ja: 'ケーススタディを読む' },
  'hero.pressK': { en: 'Press ⌘K to explore', ja: '⌘K で探索' },
  'hero.linksLabel': { en: 'Profiles and contact', ja: 'プロフィールと連絡先' },

  // --- Home ---
  'home.rightNow': { en: 'Right now', ja: '現在' },
  'home.fullExperience': { en: 'Full experience →', ja: '経歴の詳細 →' },
  'home.currentSince': { en: 'Current role · since', ja: '現職 ·' },
  'home.siteIsDemo': { en: 'This site is the demo', ja: 'このサイト自体がデモ' },
  'home.operateIt': { en: 'Don’t just read it — operate it.', ja: '読むだけでなく、実際に操作を。' },
  'home.stackWhy': { en: 'Stack — and why', ja: '技術スタックと、その理由' },
  'home.decisions': { en: 'Engineering decisions →', ja: '技術的判断 →' },

  // --- Experience ---
  'exp.kicker': { en: 'Career', ja: '経歴' },
  'exp.title': { en: 'Experience', ja: '経歴' },
  'exp.lede': {
    en: 'Real roles, described in terms of the work and what it taught me — not padded with metrics I can’t stand behind. Expand a role for detail.',
    ja: '実際の職歴を、仕事の中身とそこから得た学びで記しています。裏づけのない数値で飾ることはしません。各職歴を開くと詳細が表示されます。',
  },
  'exp.responsibilities': { en: 'Responsibilities', ja: '担当業務' },
  'exp.focus': { en: 'Engineering focus', ja: '技術的な focus' },
  'exp.learned': { en: 'What I learned', ja: '学んだこと' },
  'exp.readCase': { en: 'Read the full SOREMO case study →', ja: 'ソレモのケーススタディ全文を読む →' },

  // --- Case studies ---
  'cases.kicker': { en: 'Case Studies', ja: 'ケーススタディ' },
  'cases.title': { en: 'How I actually work', ja: '実際の仕事の進め方' },
  'cases.lede': {
    en: 'Not a gallery of screenshots. Each study follows the same spine — Problem, Investigation, Decision, Implementation, Validation, Improvement — to show the reasoning, not just the result.',
    ja: 'スクリーンショットの羅列ではありません。各ケースは「課題 → 調査 → 判断 → 実装 → 検証 → 改善」という同じ骨格で構成し、結果だけでなく思考の過程を示します。',
  },
  'case.back': { en: '← Case Studies', ja: '← ケーススタディ' },
  'case.role': { en: 'Role', ja: '役割' },
  'case.stack': { en: 'Stack', ja: '技術' },
  'case.structure': { en: 'Case study structure', ja: 'ケーススタディの構成' },
  'case.confidentiality': { en: 'On confidentiality:', ja: '守秘について:' },
  'case.toExperience': { en: '← Experience', ja: '← 経歴' },
  'case.getInTouch': { en: 'Get in touch →', ja: 'お問い合わせ →' },
  'case.notFound': { en: 'Case study not found', ja: 'ケーススタディが見つかりません' },
  'case.backToList': { en: '← Back to case studies', ja: '← ケーススタディ一覧へ' },

  // --- Phases ---
  'phase.Problem': { en: 'Problem', ja: '課題' },
  'phase.Investigation': { en: 'Investigation', ja: '調査' },
  'phase.Decision': { en: 'Decision', ja: '判断' },
  'phase.Implementation': { en: 'Implementation', ja: '実装' },
  'phase.Validation': { en: 'Validation', ja: '検証' },
  'phase.Improvement': { en: 'Improvement', ja: '改善' },

  // --- Playground ---
  'pg.title': { en: 'Engineering Playground', ja: 'エンジニアリング・プレイグラウンド' },
  'pg.components': { en: 'Components', ja: 'コンポーネント' },
  'pg.states': { en: 'States', ja: '状態' },
  'pg.accessibility': { en: 'Accessibility', ja: 'アクセシビリティ' },
  'pg.performance': { en: 'Performance', ja: 'パフォーマンス' },
  'pg.errors': { en: 'Error Handling', ja: 'エラー処理' },
  'pg.architecture': { en: 'Architecture', ja: 'アーキテクチャ' },
  'pg.decisions': { en: 'Decisions', ja: '技術的判断' },
  'pg.testing': { en: 'Testing', ja: 'テスト' },
  'pg.responsive': { en: 'Responsive', ja: 'レスポンシブ' },

  // --- Whybox / shared lab ---
  'lab.why': { en: 'Why this implementation?', ja: 'なぜこの実装なのか?' },

  // --- Contact ---
  'contact.kicker': { en: 'Contact', ja: 'お問い合わせ' },
  'contact.title': { en: 'Let’s talk', ja: 'お気軽にご連絡ください' },
  'contact.name': { en: 'Name', ja: 'お名前' },
  'contact.email': { en: 'Email', ja: 'メールアドレス' },
  'contact.message': { en: 'Message', ja: 'メッセージ' },
  'contact.messageHint': { en: 'Roles, projects, or just to say hello.', ja: '求人、プロジェクト、あるいはご挨拶でも。' },
  'contact.send': { en: 'Send message', ja: 'メッセージを送信' },
  'contact.note': {
    en: 'The form validates client-side, then opens your mail app — no data is sent anywhere by this page.',
    ja: 'フォームはクライアント側で検証したうえでメールアプリを開きます。このページからデータが送信されることはありません。',
  },
  'contact.errName': { en: 'Please enter your name.', ja: 'お名前を入力してください。' },
  'contact.errEmail': { en: 'Please enter an email.', ja: 'メールアドレスを入力してください。' },
  'contact.errEmailInvalid': { en: 'That doesn’t look like a valid email.', ja: 'メールアドレスの形式が正しくないようです。' },
  'contact.errMessage': { en: 'A little more detail helps (10+ characters).', ja: 'もう少し詳しくご記入ください(10文字以上)。' },
  'contact.fixFields': { en: 'Please fix the highlighted fields.', ja: '強調された項目を修正してください。' },
  'contact.opening': { en: 'Opening your email client…', ja: 'メールアプリを開いています…' },
  'contact.availableFor': { en: 'Available for', ja: '対応可能な職種' },
  'contact.elsewhere': { en: 'Elsewhere', ja: 'その他のリンク' },
  'contact.now': { en: 'Now', ja: '現在' },

  // --- Diagnostics ---
  'diag.kicker': { en: 'System Status', ja: 'システムステータス' },
  'diag.title': { en: 'Self diagnostics', ja: '自己診断' },
  'diag.lede': {
    en: 'The site checking itself. Feature-detection runs live in your browser; anything that can only be verified at build time says so plainly rather than showing a green light it hasn’t earned.',
    ja: 'サイトが自分自身を点検します。機能検出はブラウザ上でリアルタイムに実行され、ビルド時にしか確認できない項目は、根拠のない緑ランプを出さずに正直にその旨を表示します。',
  },

  // --- 404 ---
  'nf.title': { en: 'This route doesn’t exist', ja: 'このページは存在しません' },

  // --- Footer ---
  'footer.builtWith': {
    en: 'Built with React, TypeScript & Vite. This site is itself the demo.',
    ja: 'React・TypeScript・Vite で構築。このサイト自体がデモです。',
  },
  'footer.viewSource': { en: 'View source on GitHub', ja: 'GitHub でソースを見る' },

  // --- Preferences ---
  'prefs.title': { en: 'Preferences', ja: '設定' },
  'prefs.desc': {
    en: 'Appearance and accessibility. Everything here persists to localStorage and IndexedDB.',
    ja: '外観とアクセシビリティ。設定内容は localStorage と IndexedDB に保存されます。',
  },
  'prefs.theme': { en: 'Theme', ja: 'テーマ' },
  'prefs.themeLight': { en: 'Light', ja: 'ライト' },
  'prefs.themeDark': { en: 'Dark', ja: 'ダーク' },
  'prefs.themeSystem': { en: 'System', ja: 'システム' },
  'prefs.language': { en: 'Language', ja: '言語' },
  'prefs.density': { en: 'Density', ja: '表示密度' },
  'prefs.densityCompact': { en: 'Compact', ja: 'コンパクト' },
  'prefs.densityComfortable': { en: 'Comfortable', ja: '標準' },
  'prefs.densityLarge': { en: 'Large', ja: '大' },
  'prefs.reducedMotion': { en: 'Reduced motion — minimise animation and transitions', ja: 'モーション軽減 — アニメーションを最小化' },
  'prefs.highContrast': { en: 'High contrast — stronger borders and text', ja: 'ハイコントラスト — 枠線と文字を強調' },
  'prefs.keyboardHints': { en: 'Show keyboard hints throughout the UI', ja: 'UI全体でキーボードのヒントを表示' },
} satisfies Record<string, Entry>

export type StringKey = keyof typeof strings
