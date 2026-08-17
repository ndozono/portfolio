/**
 * A discriminated-union async state machine. The whole point: `data` only
 * exists in the `success` state and `error` only in the `error` state, so a
 * component literally cannot render "data" while "loading" — the classic bug
 * that boolean flags (isLoading + isError + data) allow. Exhaustive `switch`
 * on `status` is compiler-checked.
 */
export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'retrying'; attempt: number }
  | { status: 'success'; data: T; optimistic?: boolean }
  | { status: 'empty' }
  | { status: 'error'; error: string }

export type AsyncEvent<T> =
  | { type: 'FETCH' }
  | { type: 'RETRY'; attempt: number }
  | { type: 'RESOLVE'; data: T; empty?: boolean }
  | { type: 'REJECT'; error: string }
  | { type: 'OPTIMISTIC'; data: T }
  | { type: 'RESET' }

export function asyncReducer<T>(_state: AsyncState<T>, event: AsyncEvent<T>): AsyncState<T> {
  switch (event.type) {
    case 'FETCH':
      return { status: 'loading' }
    case 'RETRY':
      return { status: 'retrying', attempt: event.attempt }
    case 'RESOLVE':
      return event.empty ? { status: 'empty' } : { status: 'success', data: event.data }
    case 'REJECT':
      return { status: 'error', error: event.error }
    case 'OPTIMISTIC':
      return { status: 'success', data: event.data, optimistic: true }
    case 'RESET':
      return { status: 'idle' }
    default: {
      // Exhaustiveness guard: adding an event without handling it is a type error.
      const _never: never = event
      return _never
    }
  }
}
