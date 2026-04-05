import { useState } from 'react'

/**
 * Counter: single piece of state (count) and three actions.
 *
 * Decisions documented here match README “Design decisions”.
 */
export default function Counter() {
  // Initial count is 0; useState returns [value, setter].
  const [count, setCount] = useState(0)

  // Functional updater: always uses the latest count when React batches updates.
  const increment = () => setCount((c) => c + 1)

  const decrement = () => {
    // Never go below 0 in state (defensive even if UI is bypassed).
    setCount((c) => (c > 0 ? c - 1 : 0))
  }

  const reset = () => setCount(0)

  // Single source of truth for “at floor” — keeps JSX and disabled logic in sync.
  const atMinimum = count === 0

  return (
    <section className="counter-card" aria-labelledby="counter-heading">
      <h1 id="counter-heading" className="counter-card__title">
        Counter
      </h1>

      {/* Polite live region: announces updates without interrupting mid-task. */}
      <p className="counter-card__value" aria-live="polite">
        {count}
      </p>

      {/*
        Reserved hint row: if we only rendered the message when count === 0, that
        line would mount/unmount and the buttons would jump (layout shift). The slot
        always uses the same vertical space; placeholder is invisible when not at min.
      */}
      <p className="counter-card__hint-slot">
        {atMinimum ? (
          <span role="status">Minimum limit reached</span>
        ) : (
          <span aria-hidden="true" className="counter-card__hint-placeholder">
            &nbsp;
          </span>
        )}
      </p>

      <div className="counter-card__actions">
        <button
          type="button"
          className="counter-card__btn counter-card__btn--secondary"
          onClick={decrement}
          disabled={atMinimum}
          aria-disabled={atMinimum}
        >
          Decrement
        </button>
        <button
          type="button"
          className="counter-card__btn counter-card__btn--ghost"
          onClick={reset}
        >
          Reset
        </button>
        <button
          type="button"
          className="counter-card__btn counter-card__btn--primary"
          onClick={increment}
        >
          Increment
        </button>
      </div>
    </section>
  )
}
