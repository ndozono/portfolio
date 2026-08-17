import { cn } from '../../lib/cn'

export interface SegmentedOption<T extends string> {
  value: T
  label: string
}

/**
 * Segmented control implemented as a radiogroup so arrow keys move selection
 * and screen readers announce it correctly.
 */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T
  onChange: (value: T) => void
  options: SegmentedOption<T>[]
  label: string
}) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => {
        const selected = o.value === value
        return (
          <button
            key={o.value}
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            className={cn('segmented__item', { 'segmented__item--active': selected })}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault()
                const i = options.findIndex((x) => x.value === value)
                const next = options[(i + 1) % options.length]
                if (next) onChange(next.value)
              } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault()
                const i = options.findIndex((x) => x.value === value)
                const next = options[(i - 1 + options.length) % options.length]
                if (next) onChange(next.value)
              }
            }}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
