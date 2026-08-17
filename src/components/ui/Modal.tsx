import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { Button } from './Button'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children?: ReactNode
  footer?: ReactNode
  /** role="alertdialog" for destructive confirmations that need attention. */
  variant?: 'dialog' | 'alertdialog'
}

/**
 * Accessible modal dialog: rendered in a portal, focus-trapped, Escape-closable,
 * labelled by its title, and it locks background scroll. Clicking the backdrop
 * closes a dialog but NOT an alertdialog (which demands an explicit choice).
 */
export function Modal({ open, onClose, title, description, children, footer, variant = 'dialog' }: ModalProps) {
  const ref = useFocusTrap<HTMLDivElement>(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  const titleId = `modal-title-${title.replace(/\s+/g, '-').toLowerCase()}`

  return createPortal(
    <div className="modal-overlay" onMouseDown={variant === 'dialog' ? onClose : undefined}>
      <div
        ref={ref}
        className="modal"
        role={variant}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? `${titleId}-desc` : undefined}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal__head">
          <h2 id={titleId} className="modal__title">
            {title}
          </h2>
          <button className="modal__close" aria-label="Close dialog" onClick={onClose}>
            ×
          </button>
        </div>
        {description && (
          <p id={`${titleId}-desc`} className="modal__desc muted">
            {description}
          </p>
        )}
        {children && <div className="modal__body">{children}</div>}
        <div className="modal__foot">
          {footer ?? (
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
