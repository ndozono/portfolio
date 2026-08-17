import { CodeBlock } from '../../../components/ui'
import { LabHeader, Panel, WhyBox } from '../LabShell'
import { testSuites, testTotals } from '../../../content/testManifest'
import { useI18n } from '../../../app/i18n'

const SAMPLE = `it('is disabled and non-interactive while loading, and sets aria-busy', async () => {
  const onClick = vi.fn()
  render(<Button loading onClick={onClick}>Saving</Button>)
  const btn = screen.getByRole('button', { name: 'Saving' })
  expect(btn).toBeDisabled()
  expect(btn).toHaveAttribute('aria-busy', 'true')
  await userEvent.click(btn)
  expect(onClick).not.toHaveBeenCalled()
})`

export default function TestingLab() {
  const { locale } = useI18n()
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)
  return (
    <div className="lab">
      <LabHeader title={L('Testing Lab', 'テストラボ')} kicker={L('Playground / Testing', 'プレイグラウンド / テスト')}>
        {locale === 'ja' ? (
          <>
            バッジではなく、実際のテスト。下記のスイートはこのリポジトリに存在し、<code>npm test</code> で実行できます。
            ここの合計は直近実行の実際の Vitest 出力です——スイートが出せない数字は表示しません。
          </>
        ) : (
          <>
            Real tests, not a badge. The suite below lives in this repository and runs with <code>npm test</code>. The
            totals here are the actual Vitest output from the last run — I don’t print numbers the suite can’t produce.
          </>
        )}
      </LabHeader>

      <Panel title="Test suite">
        <div className="test-summary">
          <div className="test-summary__big">
            <span className="test-summary__pass mono">
              {testTotals.tests} / {testTotals.tests}
            </span>
            <span className="badge">passed</span>
          </div>
          <p className="muted">
            {testTotals.files} files · {testTotals.runner}
          </p>
        </div>
        <div className="test-note">
          <span className="status-dot status-dot--ok" /> Reproduce it yourself:{' '}
          <code>npm test</code> at the repo root.
        </div>
      </Panel>

      <Panel title="What’s covered">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">File</th>
                <th scope="col">Kind</th>
                <th scope="col">Tests</th>
                <th scope="col">Covers</th>
              </tr>
            </thead>
            <tbody>
              {testSuites.map((s) => (
                <tr key={s.file}>
                  <td className="mono test-file">{s.file.replace('src/', '')}</td>
                  <td>
                    <span className="pill pill--muted">{s.kind}</span>
                  </td>
                  <td className="mono">{s.count}</td>
                  <td className="muted">{s.covers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="A representative test">
        <CodeBlock code={SAMPLE} filename="Button.test.tsx" highlightLines={[5, 6, 8]} />
        <WhyBox
          points={[
            'Queried by role and accessible name — the test asserts what a user (and a screen reader) perceives.',
            'Behaviour over implementation: it checks that loading blocks the click, not internal state shape.',
            'Utilities and the async state machine are unit-tested in isolation; components are tested through interaction.',
          ]}
        />
      </Panel>

      <Panel title="End-to-end (Playwright)">
        <p className="muted">
          For a shipped product I add Playwright for the critical flows — navigation, keyboard operation, responsive
          layout, and the primary user journey. It isn’t bundled into this static demo to keep the install lean, but the
          candidate flows are: open command palette → navigate, submit the contact form with validation, and trap/return
          focus through a modal. I’d rather be honest that these aren’t wired here than show a green E2E badge I can’t
          back up.
        </p>
      </Panel>
    </div>
  )
}
