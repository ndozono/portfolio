import { useState } from 'react'
import {
  Button,
  Checkbox,
  CodeBlock,
  Dropdown,
  Input,
  Modal,
  Radio,
  Segmented,
  Select,
  Skeleton,
  StatusBlock,
  Switch,
  Tabs,
  Tooltip,
} from '../../../components/ui'
import { useToast } from '../../../app/toast'
import { useI18n } from '../../../app/i18n'
import { LabHeader, Panel, Stage, WhyBox } from '../LabShell'

type UiState = 'default' | 'disabled' | 'loading' | 'error' | 'success' | 'empty'
const STATES: { value: UiState; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'disabled', label: 'Disabled' },
  { value: 'loading', label: 'Loading' },
  { value: 'error', label: 'Error' },
  { value: 'success', label: 'Success' },
  { value: 'empty', label: 'Empty' },
]

const BUTTON_CODE = `// Loading sets aria-busy and keeps the label for screen readers —
// hiding the text behind a spinner would strip meaning for non-visual users.
<Button variant="primary" loading={loading} onClick={submit}>
  Save changes
</Button>`

/** Local pagination primitive — windowed page numbers with ellipses. */
function Pagination({ total, page, onChange }: { total: number; page: number; onChange: (p: number) => void }) {
  const pages = Array.from({ length: total }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === total || Math.abs(p - page) <= 1,
  )
  const out: (number | '…')[] = []
  let prev = 0
  for (const p of pages) {
    if (p - prev > 1) out.push('…')
    out.push(p)
    prev = p
  }
  return (
    <nav className="pagination" aria-label="Pagination">
      <button className="pagination__btn" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        ‹
      </button>
      {out.map((p, i) =>
        p === '…' ? (
          <span key={`e${i}`} className="pagination__ellipsis" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={p}
            className={`pagination__btn${p === page ? ' pagination__btn--active' : ''}`}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ),
      )}
      <button
        className="pagination__btn"
        disabled={page === total}
        onClick={() => onChange(page + 1)}
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  )
}

const ROWS = [
  { id: 1, name: 'Ayaka Mori', role: 'Designer', status: 'Active' },
  { id: 2, name: 'Kenji Sato', role: 'Engineer', status: 'Invited' },
  { id: 3, name: 'Rin Takeda', role: 'PM', status: 'Active' },
]

export default function ComponentLab() {
  const { push } = useToast()
  const { locale } = useI18n()
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)
  const [state, setState] = useState<UiState>('default')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [page, setPage] = useState(3)
  const [switchOn, setSwitchOn] = useState(true)

  const disabled = state === 'disabled'
  const loading = state === 'loading'
  const fieldError = state === 'error' ? 'This field needs attention.' : undefined

  return (
    <div className="lab">
      <LabHeader
        title={L('Component Lab', 'コンポーネントラボ')}
        kicker={L('Playground / Components', 'プレイグラウンド / コンポーネント')}
      >
        {L(
          'Every primitive here is hand-built — focus management, keyboard support and ARIA included — rather than pulled from a library. Flip the state control to see each component across its lifecycle.',
          'ここにあるプリミティブはすべて手作り——フォーカス管理・キーボード対応・ARIA まで含めて——であり、ライブラリからの流用ではありません。状態コントロールを切り替えると、各コンポーネントのライフサイクルを確認できます。',
        )}
      </LabHeader>

      <Panel
        title="Interaction state"
        aside={<Segmented<UiState> label="Component state" value={state} onChange={setState} options={STATES} />}
      >
        <p className="muted">
          One control drives the gallery below. This is how I think about components: not a single happy render, but a
          set of states that all have to look and behave correctly.
        </p>
      </Panel>

      <Panel title="Buttons">
        <Stage caption="Variants stay consistent across every state; loading disables interaction and sets aria-busy.">
          <div className="demo-row">
            <Button variant="primary" disabled={disabled} loading={loading}>
              Primary
            </Button>
            <Button variant="secondary" disabled={disabled} loading={loading}>
              Secondary
            </Button>
            <Button variant="ghost" disabled={disabled} loading={loading}>
              Ghost
            </Button>
            <Button variant="danger" disabled={disabled} loading={loading}>
              Delete
            </Button>
          </div>
        </Stage>
        <CodeBlock code={BUTTON_CODE} filename="Button usage.tsx" highlightLines={[3]} />
      </Panel>

      <Panel title="Form fields">
        <Stage>
          <div className="demo-form">
            <Input
              label="Email"
              placeholder="you@example.com"
              disabled={disabled}
              error={fieldError}
              defaultValue={state === 'success' ? 'valid@example.com' : ''}
            />
            <Select
              label="Role"
              disabled={disabled}
              options={[
                { value: 'fe', label: 'Frontend Engineer' },
                { value: 'ui', label: 'UI Engineer' },
                { value: 'pe', label: 'Product Engineer' },
              ]}
            />
            <div className="demo-row">
              <Checkbox label="Remember me" disabled={disabled} defaultChecked />
              <Radio name="plan" label="Monthly" disabled={disabled} defaultChecked />
              <Radio name="plan" label="Yearly" disabled={disabled} />
              <Switch label="Notifications" checked={switchOn} onChange={setSwitchOn} disabled={disabled} />
            </div>
          </div>
        </Stage>
        <WhyBox
          points={[
            'Every field is a labelled control wired with htmlFor / aria-describedby.',
            'Errors set aria-invalid and are announced via role="alert".',
            'The switch is a real checkbox with role="switch" — keyboard and SR support for free.',
          ]}
        />
      </Panel>

      <Panel title="Overlays — Modal, Dialog, Dropdown, Tooltip">
        <Stage caption="Modals trap focus, restore it on close, lock scroll, and close on Escape.">
          <div className="demo-row">
            <Button variant="secondary" onClick={() => setModalOpen(true)} disabled={disabled}>
              Open modal
            </Button>
            <Button variant="danger" onClick={() => setConfirmOpen(true)} disabled={disabled}>
              Delete… (alertdialog)
            </Button>
            <Dropdown
              trigger={<span>Actions ▾</span>}
              items={[
                { id: 'edit', label: 'Edit', onSelect: () => push('Edit selected', 'info') },
                { id: 'dup', label: 'Duplicate', onSelect: () => push('Duplicated', 'info') },
                { id: 'del', label: 'Delete', danger: true, onSelect: () => push('Deleted', 'error') },
              ]}
            />
            <span>
              Hover or focus{' '}
              <Tooltip label="Appears on hover AND keyboard focus">
                <span className="mono">this</span>
              </Tooltip>
            </span>
          </div>
        </Stage>
      </Panel>

      <Panel title="Toasts">
        <Stage>
          <div className="demo-row">
            <Button size="sm" variant="secondary" onClick={() => push('Saved successfully', 'success')}>
              Success toast
            </Button>
            <Button size="sm" variant="secondary" onClick={() => push('Heads up — check your input', 'info')}>
              Info toast
            </Button>
            <Button size="sm" variant="secondary" onClick={() => push('Something failed', 'error')}>
              Error toast
            </Button>
          </div>
        </Stage>
      </Panel>

      <Panel title="Tabs">
        <Tabs
          items={[
            { id: 'a', label: 'Overview', content: <p className="muted">Roving-tabindex tabs — try the arrow keys, Home and End.</p> },
            { id: 'b', label: 'Details', content: <p className="muted">Only the active panel’s content is mounted.</p> },
            { id: 'c', label: 'Activity', content: <p className="muted">Each panel is aria-labelled by its tab.</p> },
          ]}
        />
      </Panel>

      <Panel title="Data display — Table, Pagination, Skeleton, States">
        {state === 'loading' ? (
          <div className="stack">
            <Skeleton h="2.4rem" />
            <Skeleton h="2.4rem" />
            <Skeleton h="2.4rem" />
          </div>
        ) : state === 'empty' ? (
          <StatusBlock
            icon="◍"
            title="No members yet"
            message="Invite someone to see them listed here."
            action={{ label: 'Invite', onClick: () => push('Invite flow', 'info') }}
          />
        ) : state === 'error' ? (
          <StatusBlock
            tone="error"
            icon="⚠"
            title="Couldn’t load members"
            message="The request failed. This is a rehearsed error state, not a real outage."
            action={{ label: 'Retry', onClick: () => push('Retrying…', 'info') }}
            secondaryAction={{ label: 'Details', onClick: () => push('Request 500', 'error') }}
          />
        ) : (
          <>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Role</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.id}>
                      <td>{r.name}</td>
                      <td className="muted">{r.role}</td>
                      <td>
                        <span className={`pill pill--${r.status === 'Active' ? 'ok' : 'muted'}`}>{r.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination total={12} page={page} onChange={setPage} />
          </>
        )}
      </Panel>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Edit profile"
        description="Focus is trapped here. Tab around, then press Escape or click the backdrop to close."
      >
        <div className="stack">
          <Input label="Display name" defaultValue="Nagisa Dozono" />
          <Input label="Title" defaultValue="Frontend Engineer" />
        </div>
      </Modal>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Delete this item?"
        description="This can’t be undone. An alertdialog won’t close on a backdrop click — it needs an explicit choice."
        variant="alertdialog"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setConfirmOpen(false)
                push('Item deleted', 'error')
              }}
            >
              Delete
            </Button>
          </>
        }
      />
    </div>
  )
}
