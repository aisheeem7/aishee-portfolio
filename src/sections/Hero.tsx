import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import { profile } from '../data/profile'
import { sections } from '../data/navigation'
import { SplitHeading } from '../components/ui/SplitHeading'
import { Magnetic } from '../components/ui/Magnetic'
import { DraftTag } from '../components/ui/DraftTag'
import { Typewriter } from '../components/ui/Typewriter'
import { useFinePointer } from '../hooks/useFinePointer'
import { ease, transition } from '../lib/motion'

/** Hand-drawn eight-point asterisk — the one illustrated mark in the hero. */
function Asterisk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M50 8 C51 30 49 70 50 92" />
        <path d="M8 50 C30 49 70 51 92 50" />
        <path d="M21 21 C36 35 64 64 79 79" />
        <path d="M79 21 C64 36 36 63 21 79" />
      </g>
    </svg>
  )
}

function Portrait() {
  if (profile.portrait) {
    return (
      <img
        src={profile.portrait}
        alt={`${profile.firstName} ${profile.lastName}, smiling, wearing glasses and a pinstripe blazer`}
        className="h-full w-full object-cover object-[50%_30%]"
        width={466}
        height={464}
        decoding="async"
        fetchPriority="high"
      />
    )
  }
  return (
    <div
      role="img"
      aria-label="Portrait placeholder"
      className="relative flex h-full w-full items-end justify-between overflow-hidden bg-lavender p-5"
    >
      <span className="display pointer-events-none absolute -right-4 -top-10 select-none text-[13rem] italic leading-none text-paper/60">
        am
      </span>
      <span className="label relative !text-ink/60">portrait</span>
      <DraftTag show className="relative" />
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()

  // Scroll parallax: portrait drifts slower than the page, asterisk turns.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90])
  const starRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])

  // Pointer parallax, a few pixels only.
  const px = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 })
  const py = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 })
  const portraitPX = useTransform(px, (v) => v * -10)
  const portraitPY = useTransform(py, (v) => v * -8)
  const starPX = useTransform(px, (v) => v * 18)
  const starPY = useTransform(py, (v) => v * 14)

  const onPointerMove = (e: PointerEvent) => {
    if (!fine || reduce) return
    px.set(e.clientX / window.innerWidth - 0.5)
    py.set(e.clientY / window.innerHeight - 0.5)
  }

  return (
    <section
      id="about"
      ref={ref}
      onPointerMove={onPointerMove}
      aria-labelledby="hero-name"
      className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col px-5 pb-10 pt-20 md:px-10 md:pt-24"
    >
      {/* Name + portrait composition */}
      <div className="relative mt-4 grid flex-1 grid-cols-12 items-start md:mt-6">
        <div className="relative z-10 col-span-12 lg:col-span-9 lg:row-start-1">
          {/* Shrink-wrapped to the name; the subtitle (w-0 min-w-full) never widens it, so it centres under the name and wraps if longer. */}
          <div className="w-fit max-w-full">
            <SplitHeading
              as="h1"
              id="hero-name"
              immediate
              delay={0.15}
              lines={[
                { text: profile.firstName },
                { text: profile.lastName, className: 'italic pl-[5vw] lg:pl-[min(8.5vw,7.5rem)]' },
              ]}
              className="display text-[clamp(3.75rem,12.5vw,12.5rem)] !leading-[0.86]"
            />
            <motion.p
              className="mt-8 w-0 min-w-full text-center font-display text-[clamp(1.5rem,2.3vw,2.1rem)] leading-[1.15] text-wisteria md:mt-10 lg:whitespace-nowrap"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition('base', 0.75)}
            >
              {profile.headline}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={transition('base', 1.0)}
            >
              <Typewriter
                phrases={profile.roles}
                startDelay={1200}
                className="mt-5 text-center font-mono text-[14.5px] text-ink md:mt-7 md:text-[17px]"
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          className="pointer-events-none absolute right-[3%] top-[8%] z-20 w-[clamp(3.5rem,7vw,6.5rem)] text-wisteria max-md:hidden lg:right-[33%] lg:top-[-2%]"
          style={{ rotate: starRotate, x: starPX, y: starPY }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition('slow', 0.7)}
        >
          <Asterisk className="w-full" />
        </motion.div>

        {/* Portrait — pinned print. Below lg it stacks under the name; its top margin is trimmed by
            the extra space above the subtitle so the photo itself doesn't move. In grid flow (not absolute) so the row grows to fit it;
            pb-14 reserves room for the status note that hangs off its bottom edge. */}
        <motion.figure
          className="relative z-0 col-span-7 col-start-6 mt-8 pb-24 sm:col-span-5 sm:pb-14 sm:col-start-8 md:mt-7 lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:mt-2"
          style={{ y: portraitY }}
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: 2.5 }}
          transition={{ duration: 1.2, ease, delay: 0.35 }}
        >
          <motion.div style={{ x: portraitPX, y: portraitPY }} className="relative">
            <span
              aria-hidden
              className="absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 bg-butter/90 shadow-sm"
            />
            <div className="aspect-[4/5] overflow-hidden bg-paper p-2.5 pb-12 shadow-[var(--shadow-lift)]">
              <Portrait />
            </div>
            <figcaption className="label absolute bottom-3.5 right-3.5 !text-ink/70">
              {profile.portraitCaption}
            </figcaption>

            {/* Current focus note */}
            <motion.div
              className="absolute -bottom-12 -left-24 w-44 -rotate-[5deg] bg-butter p-4 shadow-[var(--shadow-sheet)] sm:-bottom-10 sm:-left-10 sm:w-52"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition('base', 1.1)}
            >
              <p className="label flex items-center gap-2 !text-ink/70">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 rounded-full bg-[#3f9a6a]" />
                </span>
                {profile.currentFocus.label}
              </p>
              <p className="mt-2 text-sm font-medium leading-snug">{profile.currentFocus.detail}</p>
            </motion.div>
          </motion.div>
        </motion.figure>
      </div>

      {/* Lower band: statement · actions · contents */}
      <motion.div
        className="relative z-10 mt-10 grid grid-cols-12 gap-y-10 border-t border-ink/15 pt-8 md:mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition('base', 0.95)}
      >
        <p className="col-span-12 max-w-[46ch] text-[15px] leading-relaxed text-ink-soft md:col-span-6 lg:col-span-5">
          {profile.statement}
        </p>

        <div className="col-span-12 flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-6 md:justify-end lg:col-span-4 lg:justify-center">
          <Magnetic>
            <a
              href="#work"
              data-cursor="Work"
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-3.5 pl-6 pr-4 text-sm font-medium text-cream transition-colors hover:bg-[#3a3645]"
            >
              Explore selected work
              <span className="grid size-7 place-items-center rounded-full bg-lavender text-ink transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </Magnetic>
          <a href={profile.links.resume} className="link-underline text-sm font-medium" download>
            Download résumé
          </a>
        </div>

        <nav aria-label="Contents" className="col-span-12 hidden lg:col-span-3 lg:block">
          <p className="label mb-3">Contents</p>
          <ol className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="group flex items-baseline gap-2 text-ink-soft hover:text-ink">
                  <span className="font-mono text-[10px]">{s.index}</span>
                  <span className="link-underline">{s.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </motion.div>

      <a
        href="#skills"
        className="label mt-10 inline-flex items-center gap-2 self-start hover:text-ink"
        aria-label="Scroll to skills"
      >
        <ArrowDown className="size-3.5" /> Scroll
      </a>
    </section>
  )
}
