import { useRef, useState } from 'react'
import { Button, Modal, Switch } from '../../../components/ui'
import { LabHeader, Panel, Stage, WhyBox } from '../LabShell'
import { usePreferences } from '../../../app/preferences'
import { useI18n } from '../../../app/i18n'

const FRUITS = ['Focus ring', 'Escape handling', 'Focus trap', 'Roving tabindex', 'Live regions', 'Skip link']

/** Roving-tabindex listbox: one Tab stop, arrows move within. */
function RovingList() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  const onKeyDown = (e: React.KeyboardEvent) => {
    let next = active
    if (e.key === 'ArrowDown') next = (active + 1) % FRUITS.length
    else if (e.key === 'ArrowUp') next = (active - 1 + FRUITS.length) % FRUITS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = FRUITS.length - 1
    else return
    e.preventDefault()
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <ul className="roving" role="listbox" aria-label="Accessibility techniques" onKeyDown={onKeyDown}>
      {FRUITS.map((f, i) => (
        <li
          key={f}
          ref={(el) => {
            refs.current[i] = el
          }}
          role="option"
          aria-selected={i === active}
          tabIndex={i === active ? 0 : -1}
          className={`roving__item${i === active ? ' roving__item--active' : ''}`}
          onClick={() => setActive(i)}
        >
          {f}
        </li>
      ))}
    </ul>
  )
}

export default function AccessibilityLab() {
  const { prefs, set } = usePreferences()
  const { locale } = useI18n()
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)
  const [modalOpen, setModalOpen] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  return (
    <div className="lab">
      <LabHeader
        title={L('Accessibility Lab', 'アクセシビリティラボ')}
        kicker={L('Playground / Accessibility', 'プレイグラウンド / アクセシビリティ')}
      >
        {L(
          'Accessibility isn’t a separate page here — it’s wired through the whole site. This lab lets you exercise the mechanisms directly: keyboard navigation, focus management, live announcements and user preferences.',
          'ここではアクセシビリティは別ページの話ではなく、サイト全体に組み込まれています。このラボでは、キーボード操作・フォーカス管理・ライブアナウンス・ユーザー設定といった仕組みを直接試せます。',
        )}
      </LabHeader>

      <Panel title="Your preferences">
        <p className="muted" style={{ marginBottom: 'var(--space-4)' }}>
          These are the real, site-wide settings (also in the header ⚙ and the command palette). They persist and
          respect your OS-level settings too.
        </p>
        <div className="stack">
          <Switch
            label="Reduced motion — minimise animation and transitions"
            checked={prefs.reducedMotion}
            onChange={(v) => set('reducedMotion', v)}
          />
          <Switch
            label="High contrast — stronger borders and text"
            checked={prefs.highContrast}
            onChange={(v) => set('highContrast', v)}
          />
          <Switch
            label="Keyboard hints — surface shortcut affordances"
            checked={prefs.keyboardHints}
            onChange={(v) => set('keyboardHints', v)}
          />
        </div>
      </Panel>

      <Panel title="Keyboard-only navigation">
        <Stage caption="Click into the list, then use ↑ ↓ Home End. Only one item is a Tab stop — arrows move within it.">
          <RovingList />
        </Stage>
        <WhyBox
          points={[
            'A roving tabindex means the whole widget is one Tab stop, matching native controls.',
            'aria-selected + role="option" tell a screen reader which item is current.',
          ]}
        />
      </Panel>

      <Panel title="Focus management & trapping">
        <Stage caption="Open the dialog: focus moves in, Tab cycles inside it only, Escape closes and focus returns to the button.">
          <Button variant="secondary" onClick={() => setModalOpen(true)}>
            Open focus-trapped dialog
          </Button>
        </Stage>
      </Panel>

      <Panel title="Live region announcements">
        <Stage caption="Screen readers announce polite live-region updates without moving focus.">
          <div className="demo-row">
            <Button size="sm" onClick={() => setAnnouncement(`Item saved at ${new Date().toLocaleTimeString()}`)}>
              Trigger announcement
            </Button>
            <span className="muted">{announcement || 'No announcement yet.'}</span>
          </div>
          <p aria-live="polite" className="sr-only">
            {announcement}
          </p>
        </Stage>
      </Panel>

      <Panel title="Checklist — applied site-wide">
        <ul className="a11y-check">
          {[
            'Semantic HTML: header / nav / main / footer / section landmarks',
            'Visible focus rings via :focus-visible (keyboard only, not on mouse)',
            'Skip-to-content link (Tab from the top of any page)',
            'Escape closes overlays; focus is restored on close',
            'Reduced-motion honoured from both the toggle and the OS setting',
            'Colour is never the only signal — icons and text back it up',
            'All interactive elements reachable and operable by keyboard',
          ].map((c) => (
            <li key={c}>
              <span className="a11y-check__tick" aria-hidden="true">
                ✓
              </span>
              {c}
            </li>
          ))}
        </ul>
      </Panel>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Focus is trapped in here"
        description="Tab and Shift+Tab cycle only through these controls. Press Escape to close."
      >
        <div className="stack">
          <Button variant="secondary">First focusable</Button>
          <Button variant="secondary">Second focusable</Button>
          <Button variant="secondary">Third focusable</Button>
        </div>
      </Modal>
    </div>
  )
}
