import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
  /** Render-prop fallback so callers can scope a boundary to one widget. */
  fallback?: (error: Error, reset: () => void) => ReactNode
  onError?: (error: Error, info: ErrorInfo) => void
  /** Changing this value resets the boundary (e.g. on route change). */
  resetKey?: unknown
}

interface State {
  error: Error | null
}

/**
 * React error boundaries are the ONLY way to stop a render-time throw from
 * unmounting the whole tree. Scoping a boundary around a feature means one
 * broken component degrades to a local fallback instead of a blank page.
 * (Boundaries do not catch async/event errors — those are handled where they
 * occur; see the Error lab.)
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidUpdate(prev: Props) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null })
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // In a real app this is where a monitoring client (Sentry, etc.) is called.
    this.props.onError?.(error, info)
    if (import.meta.env.DEV) console.error('[ErrorBoundary]', error, info.componentStack)
  }

  reset = () => this.setState({ error: null })

  render() {
    const { error } = this.state
    if (error) {
      if (this.props.fallback) return this.props.fallback(error, this.reset)
      return (
        <div className="boundary-fallback" role="alert">
          <p className="boundary-fallback__title">Something went wrong.</p>
          <p className="muted">A component failed to render. The rest of the app kept working.</p>
          <pre className="boundary-fallback__detail">{error.message}</pre>
          <button className="btn btn--secondary btn--sm" onClick={this.reset}>
            Try again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
