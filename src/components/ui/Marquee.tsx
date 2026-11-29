import type { CSSProperties, ReactNode } from 'react'

interface MarqueeProps<T> {
  items: T[]
  renderItem: (item: T) => ReactNode
  getKey: (item: T) => string
  /** Seconds for one full loop. Larger = slower. */
  duration?: number
  /** Space between items, any CSS length. */
  gap?: string
  /** How many times the list repeats inside each half, so one half is always wider than the screen. */
  repeat?: number
  label: string
  className?: string
}

/**
 * Seamless right-to-left marquee, pure CSS.
 *
 * The track holds two identical halves; it slides by exactly -50%, so the second
 * half lands where the first began and the loop restarts invisibly. Each item
 * carries its own trailing gap (instead of flex `gap`) so the seam spacing is
 * identical to every other gap. Only `transform` animates — compositor-only, no layout.
 *
 * Screen readers get one plain list; the visual copies are aria-hidden.
 * Reduced motion: no animation, a single copy that can be scrolled by hand.
 * Hover pauses it so names can be read.
 */
export function Marquee<T>({
  items,
  renderItem,
  getKey,
  duration = 40,
  gap = '2.5rem',
  repeat = 3,
  label,
  className = '',
}: MarqueeProps<T>) {
  const half = Array.from({ length: repeat }, () => items).flat()

  return (
    <div
      className={`marquee ${className}`}
      style={{ '--marquee-duration': `${duration}s`, '--marquee-gap': gap } as CSSProperties}
    >
      <ul className="sr-only" aria-label={label}>
        {items.map((item) => (
          <li key={getKey(item)}>{getKey(item)}</li>
        ))}
      </ul>
      <div className="marquee-track" aria-hidden>
        {[0, 1].map((copy) => (
          <ul key={copy} className="marquee-half">
            {half.map((item, i) => (
              <li
                key={`${copy}-${i}-${getKey(item)}`}
                // Everything after the first pass is a duplicate, hidden when motion is reduced.
                className={`marquee-item ${copy > 0 || i >= items.length ? 'marquee-dup' : ''}`}
              >
                {renderItem(item)}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
