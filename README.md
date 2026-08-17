# Nagisa Dozono — Frontend Engineering Showcase

> Not a "portfolio website" — an interactive product that demonstrates frontend engineering depth, built to be **operated**, not just read.

React · TypeScript (strict) · Vite. Every screen is hand-built; the site itself is the demo.

**Live:** https://ndozono.github.io/portfolio/ · **Source:** https://github.com/ndozono/portfolio

---

## Why this project exists

A stack list ("I can use React / TypeScript / Vite") tells a hiring manager almost nothing. This project is an argument, made in code, that I can build a real frontend product — and reason about state, errors, performance, accessibility and maintainability while doing it.

So instead of *describing* those skills, the site lets you **exercise** them:

- **Component Lab** — accessible primitives (Modal, Tabs, Dropdown, Tooltip, Toast, Command Palette…) built by hand, driven through every state.
- **State Lab** — a typed async state machine taken through idle / loading / success / empty / error / retrying / optimistic / offline, including exactly what happens when an API fails.
- **Accessibility Lab** — keyboard navigation, focus trapping, live regions, reduced-motion and high-contrast — wired site-wide, not siloed on one page.
- **Performance Lab** — **real** Core Web Vitals read from *your* browser via the Performance API, plus a live before/after of wasted re-renders.
- **Error Lab** — a failure simulator and a React Error Boundary that contains a crash instead of blanking the page.
- **Architecture Explorer** — the layer boundaries as an interactive tree, each node explaining its responsibility, trade-offs and testing strategy.
- **Engineering Decisions** — the *why* behind each choice (Problem → Decision → Alternatives → Trade-offs → Result).
- **Testing Lab** — the real Vitest suite, with counts that are the actual runner output.
- **Responsive Lab** — the live site previewed across viewport widths.

Nothing here fakes data, metrics, test counts, or employment. Where something can only be verified at build time (types, tests), the UI says so instead of showing a green light it hasn't earned.

## Architecture

Feature-based organisation — each feature is a deletable, understandable unit.

```
src/
  app/          Composition root: router, providers, error boundary, command palette, SEO
  components/
    ui/         Hand-built accessible primitives (Button, Field, Modal, Tabs, …)
    layout/     Header, Footer, PreferencesPanel
  content/      Typed data: experience, case studies, decisions, architecture, tech
  features/
    playground/ The interactive labs (components, states, a11y, perf, errors, …)
  hooks/        Reusable behaviour (useHistoryState, useFocusTrap, useHotkey, useMediaQuery)
  lib/          Framework-agnostic utilities (asyncState machine, webVitals, idb, storage, cn, highlight)
  pages/        Route screens (Home, Experience, Case Studies, Contact, Diagnostics)
  styles/       Design-system tokens + component/app/page CSS
  types/        Shared domain types
```

The Architecture Explorer inside the app renders this same structure with the reasoning behind each boundary.

## Tech stack & key decisions

| Choice | Why (short) |
| --- | --- |
| **Vite** | Instant HMR in dev, code-split Rollup output in prod; no hand-configured bundler. |
| **TypeScript (strict + `noUncheckedIndexedAccess`)** | Discriminated unions make impossible UI states unrepresentable. |
| **React 19** | Component model matches how the UI is decomposed. |
| **No UI library** | The point is to *show* I can build accessible primitives — on a real team I'd reach for a headless library (Radix), and the Decisions lab says so plainly. |
| **No global state library** | Context for the few genuinely global concerns (preferences, toasts); local state everywhere else. |
| **HashRouter** | Deep-links correctly on any static host (incl. GitHub Pages) with zero server rewrite config. |
| **Web platform APIs** | PerformanceObserver, IndexedDB, matchMedia, Clipboard — used where the platform already solves the problem. |

Full write-ups live in-app under **Playground → Decisions**.

## Performance

- Route-level code splitting via `React.lazy` — every page and lab is its own chunk.
- A separate `react-vendor` chunk so app changes don't bust the framework cache entry.
- `memo` / `useMemo` applied only where a *measured* cost exists (demonstrated live in the Performance Lab), never sprinkled everywhere.
- Fluid typography with `clamp()` and CSS custom properties instead of heavy JS.

## Internationalisation

The whole site switches between **English and Japanese** (header `JA`/`EN` button, the ⚙ preferences panel, or the command palette). A small `useI18n` context resolves the initial locale from the visitor's browser, persists the choice, and sets `<html lang>`. Chrome strings live in a typed dictionary; narrative content (experience, case studies, decisions) is authored in both languages in the content modules and selected via locale-aware hooks — so nothing is machine-translated at runtime.

## Accessibility

- Semantic landmarks (`header` / `nav` / `main` / `footer` / `section`).
- Visible focus rings via `:focus-visible` (keyboard only), skip-to-content link, managed focus on route change.
- Focus trapping + restoration in dialogs; Escape closes overlays.
- Reduced-motion and high-contrast honoured from both an explicit toggle and OS settings.
- Colour is never the only signal.

## Error handling

- A React Error Boundary scoped so one broken component degrades to a local fallback.
- Purpose-built loading / empty / error / retry states for every data surface.
- The async state machine rejects invalid data wholesale rather than rendering something misleading.

## Security

- No `dangerouslySetInnerHTML` anywhere — the syntax highlighter tokenises to React elements, so there's no HTML-injection surface.
- All external links carry `rel="noopener noreferrer"`.
- The contact form validates client-side and hands off to a `mailto:` — it never ships data to a server that isn't there.

## Development

```bash
npm install
npm run dev        # Vite dev server
npm run build      # tsc -b && vite build
npm run preview    # preview the production build
npm run typecheck  # strict type check
npm test           # Vitest suite
```

## Testing

Real tests, runnable with `npm test` — utilities and the async state machine are unit-tested in isolation; primitives are tested through interaction (queried by role/accessible name). The counts shown in the in-app Testing Lab are the actual Vitest output. For a shipped product I'd add Playwright for the critical flows; that isn't bundled here to keep the install lean, and the app is honest about that.

## On AI assistance

AI was used as a tool inside an engineering process — not as a substitute for it:

```
Human problem definition → architecture → AI-assisted implementation
→ human review → testing → profiling → final decision
```

The judgement, the boundaries, the accessibility details and the trade-offs are mine to own and explain.

## Trade-offs & future improvements

- Hand-built primitives mean I own accessibility edge cases a headless library would handle — a deliberate choice for a *showcase*, not what I'd default to on a team.
- HashRouter keeps deployment trivial at the cost of prettier URLs; a server or SSG could switch to history routing.
- Next: Playwright E2E for the critical journeys, a service worker for true offline, and a PNG OG image generated in CI.

## Experience (factual)

- **株式会社P&S** — Frontend Engineer — 2026/07 – present
- **株式会社ソレモ** — Frontend Engineer — 2026/06 – 2026/07

---

Built by Nagisa Dozono. This README, like the site, aims to be worth an engineer's read.
