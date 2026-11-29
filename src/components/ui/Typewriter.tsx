import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

interface TypewriterProps {
  phrases: readonly string[]
  /** Delay before the first phrase starts typing (lets the hero entrance finish). */
  startDelay?: number
  className?: string
}

const TYPE_MS = 70
const ERASE_MS = 38
const HOLD_MS = 1700
const GAP_MS = 420

/**
 * Types and erases each phrase in turn, forever.
 * - The box is sized to the longest phrase in `ch` (monospace), so nothing around it moves.
 * - Screen readers get the full list once, never the keystrokes.
 * - Reduced motion: the first phrase is shown statically, no caret.
 */
export function Typewriter({ phrases, startDelay = 0, className = '' }: TypewriterProps) {
  const reduce = useReducedMotion()
  const [text, setText] = useState('')

  useEffect(() => {
    if (reduce) return
    let timer: ReturnType<typeof setTimeout>
    let index = 0
    let length = 0
    let erasing = false

    const tick = () => {
      const phrase = phrases[index]
      if (!erasing) {
        length += 1
        setText(phrase.slice(0, length))
        if (length === phrase.length) {
          erasing = true
          timer = setTimeout(tick, HOLD_MS)
          return
        }
        timer = setTimeout(tick, TYPE_MS)
      } else {
        length -= 1
        setText(phrase.slice(0, length))
        if (length === 0) {
          erasing = false
          index = (index + 1) % phrases.length
          timer = setTimeout(tick, GAP_MS)
          return
        }
        timer = setTimeout(tick, ERASE_MS)
      }
    }

    timer = setTimeout(tick, startDelay)
    return () => clearTimeout(timer)
  }, [phrases, reduce, startDelay])

  const longest = Math.max(...phrases.map((p) => p.length))

  return (
    <p className={className}>
      <span className="sr-only">{phrases.join(', ')}</span>
      <span
        aria-hidden
        className="inline-block whitespace-nowrap text-center"
        // Fixed to the longest phrase (+1ch for the caret): text centres inside, the box never resizes.
        style={{ width: `${longest + 1}ch` }}
      >
        {reduce ? phrases[0] : text}
        {!reduce && <span className="typewriter-caret" />}
      </span>
    </p>
  )
}
