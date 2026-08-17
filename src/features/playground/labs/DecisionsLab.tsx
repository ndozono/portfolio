import { useState } from 'react'
import { useDecisions } from '../../../content/decisions'
import { LabHeader, Panel } from '../LabShell'
import { useI18n } from '../../../app/i18n'

export default function DecisionsLab() {
  const { locale } = useI18n()
  const decisions = useDecisions()
  const [openId, setOpenId] = useState<string>(decisions[0]?.id ?? '')
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)

  return (
    <div className="lab">
      <LabHeader
        title={L('Engineering Decisions', '技術的判断')}
        kicker={L('Playground / Decisions', 'プレイグラウンド / 判断')}
      >
        {L(
          'A stack list proves nothing. What matters is the reasoning behind each choice — and being able to argue the other side. Each entry follows Problem → Decision → Alternatives → Trade-offs → Result.',
          '技術の羅列は何も証明しません。大切なのは各選択の理由と、反対の立場も論じられること。各項目は「課題 → 判断 → 代替案 → トレードオフ → 結果」の形式です。',
        )}
      </LabHeader>

      <div className="decisions">
        {decisions.map((d) => {
          const open = openId === d.id
          return (
            <Panel key={d.id}>
              <button
                className="decision__q"
                aria-expanded={open}
                onClick={() => setOpenId(open ? '' : d.id)}
              >
                <span>{d.question}</span>
                <span className="decision__toggle" aria-hidden="true">
                  {open ? '−' : '+'}
                </span>
              </button>
              {open && (
                <div className="decision__body">
                  <div className="decision__field">
                    <span className="decision__label">{L('Problem', '課題')}</span>
                    <p>{d.problem}</p>
                  </div>
                  <div className="decision__field">
                    <span className="decision__label">{L('Decision', '判断')}</span>
                    <p>{d.decision}</p>
                  </div>
                  <div className="decision__field">
                    <span className="decision__label">{L('Alternatives', '代替案')}</span>
                    <ul className="decision__alts">
                      {d.alternatives.map((a) => (
                        <li key={a.name}>
                          <strong>{a.name}</strong> — {a.why}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="decision__field">
                    <span className="decision__label">{L('Trade-offs', 'トレードオフ')}</span>
                    <ul className="decision__alts">
                      {d.tradeoffs.map((tradeoff, i) => (
                        <li key={i}>{tradeoff}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="decision__field decision__field--result">
                    <span className="decision__label">{L('Result', '結果')}</span>
                    <p>{d.result}</p>
                  </div>
                </div>
              )}
            </Panel>
          )
        })}
      </div>
    </div>
  )
}
