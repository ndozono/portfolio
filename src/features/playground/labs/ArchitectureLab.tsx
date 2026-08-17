import { useMemo, useState } from 'react'
import { architecture } from '../../../content/architecture'
import type { ArchNode } from '../../../types'
import { LabHeader, Panel } from '../LabShell'
import { useI18n } from '../../../app/i18n'

function flatten(node: ArchNode, depth = 0, acc: { node: ArchNode; depth: number }[] = []) {
  acc.push({ node, depth })
  node.children?.forEach((c) => flatten(c, depth + 1, acc))
  return acc
}

function TreeRow({
  node,
  depth,
  selected,
  onSelect,
}: {
  node: ArchNode
  depth: number
  selected: boolean
  onSelect: (n: ArchNode) => void
}) {
  return (
    <button
      className={`arch-row${selected ? ' arch-row--active' : ''}`}
      style={{ paddingLeft: `calc(${depth} * 1.25rem + 0.75rem)` }}
      onClick={() => onSelect(node)}
      aria-pressed={selected}
    >
      <span className="arch-row__label">{node.label}</span>
      <span className="arch-row__layer">{node.layer}</span>
    </button>
  )
}

export default function ArchitectureLab() {
  const { locale } = useI18n()
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)
  const rows = useMemo(() => flatten(architecture), [])
  const [selected, setSelected] = useState<ArchNode>(architecture)

  return (
    <div className="lab">
      <LabHeader
        title={L('Architecture Explorer', 'アーキテクチャエクスプローラ')}
        kicker={L('Playground / Architecture', 'プレイグラウンド / アーキテクチャ')}
      >
        {L(
          'The structure isn’t decoration — every boundary is a decision. Select a node to see what it owns, why it exists, what it trades off, and how it’s tested.',
          '構造は飾りではなく、あらゆる境界が判断の結果です。ノードを選ぶと、それが何を担い、なぜ存在し、何をトレードオフし、どうテストされるかが分かります(詳細は英語)。',
        )}
      </LabHeader>

      <div className="arch-layout">
        <Panel title="Layers">
          <div className="arch-tree" role="tree" aria-label="Application architecture">
            {rows.map(({ node, depth }) => (
              <div key={node.id} role="treeitem" aria-selected={selected.id === node.id}>
                <TreeRow node={node} depth={depth} selected={selected.id === node.id} onSelect={setSelected} />
              </div>
            ))}
          </div>
        </Panel>

        <Panel title={selected.label} aside={<span className="badge">{selected.layer}</span>}>
          <dl className="arch-detail">
            <dt>Responsibility</dt>
            <dd>{selected.responsibility}</dd>
            <dt>Why</dt>
            <dd>{selected.why}</dd>
            <dt>Trade-offs</dt>
            <dd>{selected.tradeoffs}</dd>
            <dt>Alternatives considered</dt>
            <dd>{selected.alternatives}</dd>
            <dt>Testing strategy</dt>
            <dd>{selected.testing}</dd>
          </dl>
          {selected.children && (
            <div className="arch-children">
              <p className="eyebrow">Contains</p>
              <div className="tag-row">
                {selected.children.map((c) => (
                  <button key={c.id} className="badge arch-chip" onClick={() => setSelected(c)}>
                    {c.label} →
                  </button>
                ))}
              </div>
            </div>
          )}
        </Panel>
      </div>
    </div>
  )
}
