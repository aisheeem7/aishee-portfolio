import { motion, useInView, useScroll, useSpring } from 'motion/react'
import { BrainCircuit, GitPullRequest, GraduationCap, Layers, Network, Trophy, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { journey } from '../data/journey'
import type { JourneyChapter, JourneyIcon, Milestone, Tint } from '../data/types'
import { SectionHeader } from '../components/ui/SectionHeader'
import { DraftTag } from '../components/ui/DraftTag'
import { ease, inView } from '../lib/motion'

const ICONS: Record<JourneyIcon, LucideIcon> = {
  education: GraduationCap,
  ai: BrainCircuit,
  ml: Network,
  fullstack: Layers,
  trophy: Trophy,
  'open-source': GitPullRequest,
}

/** Rail marker: a small tinted tile carrying the entry's icon, centred on the rail. */
function Marker({ icon, tint }: { icon: JourneyIcon; tint: Tint }) {
  const Icon = ICONS[icon]
  return (
    <motion.span
      aria-hidden
      className={`tint-${tint} absolute left-0 top-9 grid size-9 -translate-x-1/2 place-items-center rounded-[10px] shadow-[var(--shadow-sheet)] ring-4 ring-cream md:top-10`}
      variants={{
        hidden: { scale: 0.5, opacity: 0 },
        show: { scale: 1, opacity: 1, transition: { duration: 0.55, ease, delay: 0.1 } },
      }}
    >
      <Icon className="size-4 text-ink" strokeWidth={1.7} />
    </motion.span>
  )
}

function MilestoneEntry({ m, tint }: { m: Milestone; tint: Tint }) {
  return (
    <motion.li className="relative py-8 pl-10 md:py-10 md:pl-14" initial="hidden" whileInView="show" viewport={inView}>
      <Marker icon={m.icon} tint={tint} />
      <motion.div
        variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease, delay: 0.05 } } }}
      >
        <p className="label flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{m.kind}</span>
          {m.period && (
            <>
              <span aria-hidden className="h-px w-5 bg-ink/25" />
              <span className="!text-ink">{m.period}</span>
            </>
          )}
        </p>
        <h4 className="display mt-2 text-[clamp(1.75rem,3.2vw,2.6rem)] !leading-[1.02]">{m.organisation}</h4>
        <p className="mt-2 text-[15px] font-semibold">{m.role}</p>

        {m.highlight && (
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-butter px-3 py-1 text-sm font-semibold shadow-[var(--shadow-sheet)]">
            <Trophy className="size-3.5" strokeWidth={2} aria-hidden />
            {m.highlight}
          </p>
        )}

        {m.description && (
          <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-ink-soft">{m.description}</p>
        )}

        {m.tags && m.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills used">
            {m.tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/12 bg-paper/70 px-2.5 py-0.5 font-mono text-[11px] text-ink/75">
                {t}
              </li>
            ))}
          </ul>
        )}
        <DraftTag show={m.draft} className="mt-3" />
      </motion.div>
    </motion.li>
  )
}

/** Chapter block on the rail. Reports itself as active while it occupies the reading line. */
function Chapter({ chapter, letter, onActive }: { chapter: JourneyChapter; letter: string; onActive: (id: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const active = useInView(ref, { margin: '-45% 0px -50% 0px' })
  useEffect(() => {
    if (active) onActive(chapter.id)
  }, [active, chapter.id, onActive])

  return (
    <div ref={ref} id={`journey-${chapter.id}`} className="relative scroll-mt-28">
      <motion.div
        className="flex items-center gap-3 pb-1 pl-10 pt-12 md:pl-14"
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={inView}
        transition={{ duration: 0.8, ease }}
      >
        <span className={`tint-${chapter.tint} grid size-6 place-items-center rounded-full font-mono text-[10px] font-semibold`}>
          {letter}
        </span>
        <h3 className="display text-2xl italic">{chapter.title}</h3>
      </motion.div>
      <ol className="divide-y divide-ink/10">
        {chapter.milestones.map((m) => (
          <MilestoneEntry key={m.organisation + m.role} m={m} tint={chapter.tint} />
        ))}
      </ol>
    </div>
  )
}

export function Journey() {
  const railRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: railRef, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  const [activeId, setActiveId] = useState(journey[0].id)

  return (
    <section id="journey" aria-labelledby="journey-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-12 gap-y-12 lg:gap-x-10">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              id="journey-title"
              title={[{ text: 'A journey,' }, { text: 'in chapters.', className: 'italic' }]}
              intro="Where I’ve studied, where I’ve worked, and what I’ve built alongside others."
            />

            {/* Chapter index — follows your place in the timeline. */}
            <nav aria-label="Journey chapters" className="mt-10 hidden lg:block">
              <ol className="space-y-1">
                {journey.map((c, i) => {
                  const isActive = activeId === c.id
                  return (
                    <li key={c.id}>
                      <a
                        href={`#journey-${c.id}`}
                        aria-current={isActive ? 'step' : undefined}
                        className={`flex items-center gap-3 rounded-full py-1.5 pr-2 text-sm transition-colors duration-300 ${
                          isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
                        }`}
                      >
                        <span
                          className={`tint-${c.tint} grid size-6 place-items-center rounded-full font-mono text-[10px] font-semibold transition-transform duration-300 ${
                            isActive ? 'scale-110' : 'scale-90 opacity-70'
                          }`}
                        >
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className={isActive ? 'font-semibold' : ''}>{c.title}</span>
                        <span className="h-px flex-1 bg-ink/10" />
                        <span className="font-mono text-[10px]">{c.milestones.length}</span>
                      </a>
                    </li>
                  )
                })}
              </ol>
            </nav>
          </div>
        </div>

        <div ref={railRef} className="relative col-span-12 lg:col-span-7 lg:col-start-6">
          {/* Rail + scroll-linked progress */}
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-ink/12" />
          <motion.span
            aria-hidden
            className="absolute left-0 top-0 h-full w-px origin-top bg-ink"
            style={{ scaleY: progress }}
          />

          {journey.map((chapter, i) => (
            <Chapter key={chapter.id} chapter={chapter} letter={String.fromCharCode(65 + i)} onActive={setActiveId} />
          ))}
        </div>
      </div>
    </section>
  )
}
