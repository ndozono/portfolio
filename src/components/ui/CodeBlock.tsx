import { useMemo, useState } from 'react'
import { tokenize } from '../../lib/highlight'
import { useToast } from '../../app/toast'

interface CodeBlockProps {
  code: string
  filename?: string
  /** 1-indexed lines to highlight, e.g. explaining a specific decision. */
  highlightLines?: number[]
}

/** Read-only code viewer with copy-to-clipboard and optional line highlights. */
export function CodeBlock({ code, filename, highlightLines = [] }: CodeBlockProps) {
  const { push } = useToast()
  const [copied, setCopied] = useState(false)
  const trimmed = code.replace(/^\n+|\n+$/g, '')
  const lines = useMemo(() => trimmed.split('\n'), [trimmed])
  const highlight = new Set(highlightLines)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(trimmed)
      setCopied(true)
      push('Copied to clipboard', 'success', 1800)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      push('Clipboard unavailable in this context', 'error')
    }
  }

  return (
    <figure className="codeblock">
      <figcaption className="codeblock__bar">
        <span className="codeblock__name mono">{filename ?? 'snippet.ts'}</span>
        <button className="codeblock__copy" onClick={copy} aria-label="Copy code to clipboard">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </figcaption>
      <pre className="codeblock__pre" tabIndex={0}>
        <code>
          {lines.map((line, i) => (
            <span key={i} className={`codeblock__line${highlight.has(i + 1) ? ' codeblock__line--hl' : ''}`}>
              <span className="codeblock__ln" aria-hidden="true">
                {i + 1}
              </span>
              <span className="codeblock__code">
                {tokenize(line).map((t, j) => (
                  <span key={j} className={`tok tok--${t.type}`}>
                    {t.value}
                  </span>
                ))}
                {line === '' ? '​' : ''}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
