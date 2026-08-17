import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from './Button'

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return <span className="spinner" role="status" aria-label={label} />
}

export function Skeleton({ w, h, radius }: { w?: string; h?: string; radius?: string }) {
  return (
    <span
      className="skeleton"
      aria-hidden="true"
      style={{ width: w ?? '100%', height: h ?? '1em', borderRadius: radius ?? 'var(--radius-sm)' }}
    />
  )
}

/** A canned "card skeleton" for the loading state of list/detail screens. */
export function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <Skeleton w="42%" h="0.9rem" />
      <Skeleton w="100%" h="0.8rem" />
      <Skeleton w="88%" h="0.8rem" />
      <Skeleton w="60%" h="0.8rem" />
    </div>
  )
}

interface StatusBlockProps {
  icon?: ReactNode
  title: string
  message?: string
  action?: { label: string; onClick: () => void }
  secondaryAction?: { label: string; onClick: () => void }
  tone?: 'neutral' | 'error' | 'success'
}

/** Shared shell for Empty / Error / Success states so they feel like one system. */
export function StatusBlock({ icon, title, message, action, secondaryAction, tone = 'neutral' }: StatusBlockProps) {
  return (
    <div className={cn('status-block', `status-block--${tone}`)} role={tone === 'error' ? 'alert' : undefined}>
      {icon && <div className="status-block__icon" aria-hidden="true">{icon}</div>}
      <p className="status-block__title">{title}</p>
      {message && <p className="status-block__message muted">{message}</p>}
      {(action || secondaryAction) && (
        <div className="status-block__actions">
          {action && (
            <Button size="sm" onClick={action.onClick}>
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button size="sm" variant="ghost" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

export function StatusDot({ tone = 'neutral' }: { tone?: 'ok' | 'warn' | 'error' | 'neutral' }) {
  return <span className={cn('status-dot', `status-dot--${tone}`)} aria-hidden="true" />
}
