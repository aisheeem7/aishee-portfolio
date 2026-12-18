import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { TESTIMONIAL_PLACEHOLDER, testimonials, type Testimonial } from '../data/testimonials'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Reveal } from '../components/ui/Reveal'
import { LinkedinGlyph } from '../components/ui/BrandGlyphs'
import { ease, inView } from '../lib/motion'

const isPlaceholder = (value: string | undefined, placeholder: string) => !value || value === placeholder

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')

/** Small circular portrait. Without a photo: the person's initials in a dashed circle (a slot, never a stand-in picture). */
function Avatar({ name, photo }: { name: string; photo: string }) {
  if (photo) {
    // The frame clips to a perfect circle; the square, face-centred photo covers it fully.
    return (
      <span className="block size-12 shrink-0 overflow-hidden rounded-full bg-transparent ring-2 ring-paper">
        <img
          src={photo}
          alt={`Photo of ${name}`}
          width={96}
          height={96}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover object-center"
        />
      </span>
    )
  }
  return (
    <span
      aria-hidden
      title="Photo to be added"
      className="grid size-12 shrink-0 place-items-center rounded-full border border-dashed border-ink/30 bg-paper/60 font-mono text-xs font-semibold text-ink/55"
    >
      {initials(name)}
    </span>
  )
}

/**
 * One teammate's words. Editorial rather than "review widget": an oversized quote mark,
 * the words set in the display serif, attribution underneath. No ratings, ever.
 * Unfilled fields render muted and bracketed so they can't read as real endorsements.
 */
function TestimonialCard({ t, index, entrance = true }: { t: Testimonial; index: number; entrance?: boolean }) {
  const quotePending = isPlaceholder(t.quote, TESTIMONIAL_PLACEHOLDER.quote)
  const namePending = isPlaceholder(t.name, TESTIMONIAL_PLACEHOLDER.name)
  const rolePending = t.role === TESTIMONIAL_PLACEHOLDER.role

  return (
    <motion.figure
      className={`tint-${t.tint} flex h-full flex-col rounded-[22px] px-6 pb-5 pt-5 shadow-[var(--shadow-sheet)] ring-1 ring-ink/[0.06] md:px-7 md:pb-6 md:pt-6`}
      {...(entrance
        ? {
            initial: { opacity: 0, y: 28 },
            whileInView: { opacity: 1, y: 0 },
            viewport: inView,
            transition: { duration: 0.75, ease, delay: (index % 3) * 0.08 },
          }
        : {})}
    >
      <span aria-hidden className="display block h-7 text-[3.75rem] leading-none text-iris/35">
        “
      </span>
      <blockquote
        className={
          quotePending
            ? 'mb-5 mt-1 rounded-lg border border-dashed border-ink/20 px-3 py-6 text-center font-mono text-sm text-ink/45'
            : 'display mb-5 mt-1 text-[clamp(1.25rem,1.6vw,1.5rem)] !leading-[1.28] text-ink'
        }
      >
        {t.quote}
      </blockquote>

      <figcaption className="mt-auto flex items-center justify-between gap-4 border-t border-ink/10 pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar name={t.name} photo={t.photo} />
          <div className="min-w-0">
          <p className={namePending ? 'font-mono text-sm text-ink/45' : 'text-[15px] font-semibold'}>{t.name}</p>
          {t.role && (
            <p className={rolePending ? 'mt-0.5 font-mono text-xs text-ink/40' : 'label mt-1'}>{t.role}</p>
          )}
          </div>
        </div>
        {t.linkedin ? (
          <a
            href={t.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t.name} on LinkedIn (opens in a new tab)`}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 bg-paper/70 transition-colors hover:bg-ink hover:text-cream"
          >
            <LinkedinGlyph className="size-4" />
          </a>
        ) : (
          <span className="shrink-0 font-mono text-[11px] text-ink/40">{TESTIMONIAL_PLACEHOLDER.linkedin}</span>
        )}
      </figcaption>
    </motion.figure>
  )
}

/* ── Continuous right-to-left flow ────────────────────────────────
   A natively scrollable strip, advanced by a requestAnimationFrame loop:
   - Scrolling the real container (not a CSS transform) means touch users can
     swipe it and keyboard users can tab through it.
   - The card set is repeated COPIES times; when one full set has scrolled past,
     the position wraps back by exactly one set width, which looks identical.
   - Pauses while hovered, while focus is inside, during and shortly after a swipe
     or wheel, and whenever the strip is off screen.
   ───────────────────────────────────────────────────────────────── */

const COPIES = 5 // with only three cards per set, enough that even very wide screens never see the end
const SPEED = 32 // px per second — calm enough to read
const RESUME_AFTER = 1800 // ms after the visitor stops touching/scrolling

function TestimonialFlow() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scroller = scrollerRef.current
    const track = trackRef.current
    if (!scroller || !track) return

    let pos = 0 // float position; scrollLeft alone rounds and would stall slow speeds
    let last = performance.now()
    let raf = 0
    let hovered = false
    let focused = false
    let visible = true
    let interacting = false
    let resumeTimer: ReturnType<typeof setTimeout> | undefined

    const cycle = () => track.scrollWidth / COPIES

    const wrap = () => {
      const c = cycle()
      if (c <= 0) return
      if (pos >= c) pos -= c
      if (pos < 0) pos += c
    }

    const frame = (now: number) => {
      const dt = Math.min(64, now - last) / 1000
      last = now
      if (interacting) {
        // Follow the visitor's own swipe/scroll, keeping it inside the seamless range.
        pos = scroller.scrollLeft
        const c = cycle()
        if (c > 0 && (pos >= c * 2 || pos <= 0)) {
          wrap()
          if (pos <= 0) pos += c
          scroller.scrollLeft = pos
        }
      } else if (!hovered && !focused && visible) {
        pos += SPEED * dt
        wrap()
        scroller.scrollLeft = pos
      }
      raf = requestAnimationFrame(frame)
    }

    const startInteraction = () => {
      interacting = true
      clearTimeout(resumeTimer)
    }
    const endInteraction = () => {
      clearTimeout(resumeTimer)
      resumeTimer = setTimeout(() => {
        pos = scroller.scrollLeft
        wrap()
        interacting = false
      }, RESUME_AFTER)
    }
    const onWheel = () => {
      startInteraction()
      endInteraction()
    }
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovered = true
    }
    const onLeave = () => (hovered = false)
    const onFocusIn = () => (focused = true)
    const onFocusOut = (e: FocusEvent) => {
      if (!scroller.contains(e.relatedTarget as Node)) focused = false
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      last = performance.now()
    })
    io.observe(scroller)

    scroller.addEventListener('pointerenter', onEnter)
    scroller.addEventListener('pointerleave', onLeave)
    scroller.addEventListener('touchstart', startInteraction, { passive: true })
    scroller.addEventListener('touchend', endInteraction, { passive: true })
    scroller.addEventListener('touchcancel', endInteraction, { passive: true })
    scroller.addEventListener('wheel', onWheel, { passive: true })
    scroller.addEventListener('focusin', onFocusIn)
    scroller.addEventListener('focusout', onFocusOut)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resumeTimer)
      io.disconnect()
      scroller.removeEventListener('pointerenter', onEnter)
      scroller.removeEventListener('pointerleave', onLeave)
      scroller.removeEventListener('touchstart', startInteraction)
      scroller.removeEventListener('touchend', endInteraction)
      scroller.removeEventListener('touchcancel', endInteraction)
      scroller.removeEventListener('wheel', onWheel)
      scroller.removeEventListener('focusin', onFocusIn)
      scroller.removeEventListener('focusout', onFocusOut)
    }
  }, [])

  return (
    <Reveal>
      <div
        ref={scrollerRef}
        role="region"
        aria-label="Teammate testimonials, scrolling. Hover, focus or swipe to pause."
        tabIndex={0}
        className="testimonial-flow overflow-x-auto overscroll-x-contain py-5 outline-none focus-visible:ring-2 focus-visible:ring-iris/50"
      >
        <div ref={trackRef} className="flex w-max items-stretch">
          {Array.from({ length: COPIES }, (_, copy) => (
            // Only the first set is exposed to assistive tech and the tab order; the rest are visual repeats.
            <div key={copy} className="flex items-stretch" aria-hidden={copy > 0 || undefined} inert={copy > 0}>
              {testimonials.map((t, i) => (
                // Each item carries its own trailing gap so every set is exactly the same width.
                <div key={`${copy}-${t.id}`} className="w-[min(82vw,360px)] shrink-0 pr-5 md:pr-6">
                  <TestimonialCard t={t} index={i} entrance={false} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export function Testimonials() {
  const reduce = useReducedMotion()

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeader
          id="testimonials-title"
          title={[{ text: 'What My Teammates' }, { text: 'Say About Me', className: 'italic' }]}
          className="mb-12 md:mb-14"
        />
      </div>

      {reduce ? (
        // Reduced motion: a still, row-by-row grid in the set order.
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-6 px-5 md:grid-cols-2 md:px-10 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>
      ) : (
        <TestimonialFlow />
      )}
    </section>
  )
}
