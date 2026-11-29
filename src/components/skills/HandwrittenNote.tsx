import { animate, motion, motionValue, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef } from 'react'
import '@fontsource/dancing-script/600.css'

/* ─────────────────────────────────────────────────────────────
   A pencil writes each word in turn.

   One value per word — `frac`, 0 → 1 — is the single source of truth.
   Every animation frame it sets BOTH the word's reveal edge (clip-path)
   AND the pencil tip's position (x across the word, y bobbing with the
   strokes), so the ink can never run ahead of or behind the pencil.
   Between words the pencil lifts and travels; at the end it lifts away.

   Words are laid out at full size from the start (only clipped), so
   nothing shifts. Plays once, when the note is first on screen.
   Reduced motion: the words are simply shown, no pencil.
   ───────────────────────────────────────────────────────────── */

const ease = [0.45, 0.05, 0.55, 0.95] as const
const WRITE_PX_PER_SEC = 95 // writing speed — about a second per word, like a real hand
const START_DELAY = 1.1 // s — lets the note finish settling into place
const PAUSE = 0.28 // s — pen rests at the end of a word

function Word({ text, frac, className }: { text: string; frac: MotionValue<number>; className: string }) {
  // Extra room above/below/left for cursive ascenders, descenders and overhangs.
  const clip = useTransform(frac, (f) => (f >= 1 ? 'none' : `inset(-30% ${(1 - f) * 100}% -40% -8%)`))
  return (
    <motion.span data-word className={`inline-block ${className}`} style={{ clipPath: clip }}>
      {text}
    </motion.span>
  )
}

/** A wooden pencil, pointing left; its graphite tip is at the element's left-centre. */
function Pencil() {
  return (
    <svg viewBox="0 0 100 12" className="block h-[0.62rem] w-[5.2rem]" aria-hidden>
      <path d="M0 6 L7 3.6 L7 8.4 Z" fill="#3b3744" />
      <path d="M7 3.6 L18 1 L18 11 L7 8.4 Z" fill="#e9c99b" />
      <rect x="18" y="1" width="66" height="10" fill="#b9aef0" />
      <rect x="18" y="1" width="66" height="3.2" fill="#d4ccfa" />
      <rect x="18" y="7.8" width="66" height="3.2" fill="#9d90e0" />
      <rect x="84" y="0.6" width="7" height="10.8" rx="0.8" fill="#c9c6d1" />
      <rect x="86.3" y="0.6" width="1.1" height="10.8" fill="#a7a3b1" />
      <rect x="91" y="0.8" width="9" height="10.4" rx="2.6" fill="#f2a7bd" />
    </svg>
  )
}

export function HandwrittenNote({ words, label }: { words: string[]; label: string }) {
  const listRef = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(listRef, { once: true, amount: 0.7 })

  // One reveal value per word (created once; the word list is static content).
  const fracs = useRef(words.map(() => motionValue(0))).current
  const penX = useMotionValue(0)
  const penY = useMotionValue(0)
  const penOpacity = useMotionValue(0)
  const penLift = useMotionValue(1) // 0 = touching paper, 1 = lifted
  const penRotate = useTransform(penLift, [0, 1], [-38, -30])
  const penScale = useTransform(penLift, [0, 1], [1, 1.06])
  const penShadow = useTransform(penLift, [0, 1], [
    'drop-shadow(1px 2px 1.5px rgb(41 38 49 / 0.35))',
    'drop-shadow(5px 9px 4px rgb(41 38 49 / 0.22))',
  ])
  useEffect(() => {
    if (reduce) fracs.forEach((f) => f.set(1))
  }, [reduce, fracs])

  useEffect(() => {
    // useInView({ once: true }) fires a single time per page visit, so this plays once.
    if (!inView || reduce) return
    let cancelled = false
    fracs.forEach((f) => f.set(0))
    const running: { stop: () => void }[] = []
    const run = <T,>(a: T & { stop: () => void }) => (running.push(a), a)

    const measure = () => {
      const els = listRef.current?.querySelectorAll<HTMLElement>('[data-word]') ?? []
      // offsetLeft/Top are layout values relative to the list — unaffected by the note's tilt.
      return Array.from(els).map((el) => ({
        x: el.offsetLeft,
        w: el.offsetWidth,
        baseline: el.offsetTop + el.offsetHeight * 0.72,
      }))
    }

    const sequence = async () => {
      await document.fonts?.load('600 1em "Dancing Script"').catch(() => undefined)
      const spots = measure()
      if (!spots.length || cancelled) return

      // Pen arrives just above the first word.
      penX.set(spots[0].x + 10)
      penY.set(spots[0].baseline - 26)
      await Promise.all([
        run(animate(penOpacity, 1, { duration: 0.35, delay: START_DELAY })),
        run(animate(penX, spots[0].x, { duration: 0.5, delay: START_DELAY, ease })),
        run(animate(penY, spots[0].baseline, { duration: 0.5, delay: START_DELAY, ease })),
        run(animate(penLift, 0, { duration: 0.5, delay: START_DELAY, ease })),
      ])

      for (let i = 0; i < words.length && !cancelled; i++) {
        const s = spots[i]
        if (i > 0) {
          // Lift, glide to the next line's start, touch down — never a jump.
          await Promise.all([
            run(animate(penLift, [0, 1, 0], { duration: 0.55, ease: 'easeInOut' })),
            run(animate(penX, s.x, { duration: 0.55, ease })),
            run(animate(penY, s.baseline, { duration: 0.55, ease })),
          ])
        }
        const strokes = words[i].length
        await run(
          animate(fracs[i], 1, {
            duration: Math.max(0.9, s.w / WRITE_PX_PER_SEC),
            ease: [0.33, 0.08, 0.6, 0.96],
            onUpdate: (f) => {
              penX.set(s.x + f * s.w)
              // Small vertical bob per letter, like real strokes.
              penY.set(s.baseline - Math.abs(Math.sin(f * strokes * Math.PI)) * 5)
            },
          }),
        )
        await new Promise((r) => setTimeout(r, PAUSE * 1000))
      }
      if (cancelled) return
      // Done: lift away and fade out.
      await Promise.all([
        run(animate(penLift, 1, { duration: 0.4 })),
        run(animate(penX, penX.get() + 28, { duration: 0.6, ease })),
        run(animate(penY, penY.get() - 30, { duration: 0.6, ease })),
        run(animate(penOpacity, 0, { duration: 0.6, delay: 0.1 })),
      ])
    }

    sequence()
    return () => {
      cancelled = true
      running.forEach((a) => a.stop())
    }
  }, [inView, reduce, fracs, words, penX, penY, penOpacity, penLift])

  return (
    <ul ref={listRef} className="relative divide-y divide-ink/10" aria-label={label}>
      {words.map((w, i) => (
        <li key={w} className={`py-2 leading-none ${i % 2 ? 'pl-6' : ''}`}>
          <Word text={w} frac={fracs[i]} className="font-hand text-[2.55rem] text-[#2f2c37]" />
        </li>
      ))}

      {/* The pencil — its tip sits exactly at (penX, penY). */}
      {!reduce && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10"
          style={{ x: penX, y: penY, opacity: penOpacity }}
        >
          <motion.span
            className="block origin-[0%_50%] -translate-y-1/2"
            style={{ rotate: penRotate, scale: penScale, filter: penShadow }}
          >
            <Pencil />
          </motion.span>
        </motion.span>
      )}
    </ul>
  )
}
