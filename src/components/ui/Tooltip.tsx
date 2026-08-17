import { useId, useState } from 'react'
import type { ReactNode } from 'react'

/**
 * Tooltip that appears on both hover AND focus (keyboard users get it too),
 * dismisses on Escape, and is wired via aria-describedby so it is announced.
 */
export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <span className="tooltip">
      <span
        className="tooltip__trigger"
        tabIndex={0}
        aria-describedby={open ? id : undefined}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      >
        {children}
      </span>
      <span role="tooltip" id={id} className="tooltip__bubble" data-open={open} aria-hidden={!open}>
        {label}
      </span>
    </span>
  )
}
