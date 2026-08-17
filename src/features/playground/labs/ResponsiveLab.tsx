import { useRef, useState } from 'react'
import { LabHeader, Panel } from '../LabShell'
import { useI18n } from '../../../app/i18n'

const PRESETS = [
  { w: 375, label: 'Mobile', device: 'iPhone-class' },
  { w: 768, label: 'Tablet', device: 'iPad portrait' },
  { w: 1024, label: 'Laptop', device: 'small laptop' },
  { w: 1440, label: 'Desktop', device: 'standard desktop' },
  { w: 1920, label: 'Ultra-wide', device: 'large display' },
]

export default function ResponsiveLab() {
  const { locale } = useI18n()
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)
  const [width, setWidth] = useState(768)
  const [dragging, setDragging] = useState(false)
  const frameWrapRef = useRef<HTMLDivElement>(null)

  const startDrag = (e: React.PointerEvent) => {
    e.preventDefault()
    setDragging(true)
    const startX = e.clientX
    const startW = width
    const onMove = (ev: PointerEvent) => {
      const max = frameWrapRef.current?.clientWidth ?? 1200
      setWidth(Math.max(320, Math.min(max, startW + (ev.clientX - startX) * 2)))
    }
    const onUp = () => {
      setDragging(false)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const active = PRESETS.find((p) => p.w === width)

  return (
    <div className="lab">
      <LabHeader
        title={L('Responsive Lab', 'レスポンシブラボ')}
        kicker={L('Playground / Responsive', 'プレイグラウンド / レスポンシブ')}
      >
        {L(
          'The layout is fluid, not a set of frozen breakpoints. Preview the real site at common widths — or drag the edge to any width — and watch the header collapse, grids reflow, and spacing adapt.',
          'レイアウトは固定のブレークポイントの集合ではなく流動的です。よく使う幅で実際のサイトをプレビューしたり、端をドラッグして任意の幅にしたりして、ヘッダーの折りたたみ・グリッドの再配置・余白の調整を確認できます。',
        )}
      </LabHeader>

      <Panel
        title="Viewport preview"
        aside={
          <div className="viewport-presets" role="group" aria-label="Viewport width presets">
            {PRESETS.map((p) => (
              <button
                key={p.w}
                className={`viewport-preset${width === p.w ? ' viewport-preset--active' : ''}`}
                onClick={() => setWidth(p.w)}
              >
                {p.w}
              </button>
            ))}
          </div>
        }
      >
        <div className="viewport-meta muted">
          <span className="mono">{Math.round(width)}px</span>
          {active && (
            <span>
              {active.label} · {active.device}
            </span>
          )}
        </div>
        <div className="viewport-wrap" ref={frameWrapRef}>
          <div className="viewport-frame" style={{ width }}>
            <iframe
              title="Responsive preview of this site"
              src={`${window.location.origin}${window.location.pathname}#/`}
              className="viewport-iframe"
              style={{ height: 620 }}
            />
            <button
              className={`viewport-handle${dragging ? ' viewport-handle--active' : ''}`}
              onPointerDown={startDrag}
              aria-label="Drag to resize viewport"
              title="Drag to resize"
            >
              ⋮⋮
            </button>
          </div>
        </div>
      </Panel>

      <Panel title="What changes, and why">
        <ul className="a11y-check">
          {[
            'Mobile (≤860px): primary nav collapses to a toggle; the command-palette label hides to its ⌘K icon.',
            'Grids (labs, tech, footer) switch from multi-column to single column as space runs out.',
            'The Playground sidebar moves from a fixed left rail to a horizontal scroller above the content.',
            'Typography uses clamp() so headings scale smoothly instead of jumping at breakpoints.',
            'Touch targets stay comfortably tappable; no hover-only affordances hide functionality.',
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
    </div>
  )
}
