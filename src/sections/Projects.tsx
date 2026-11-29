import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { collaborations, projects } from '../data/projects'
import type { Collaboration, Project, ProjectImageFit, Tint } from '../data/types'
import { SectionHeader } from '../components/ui/SectionHeader'
import { GithubGlyph } from '../components/ui/BrandGlyphs'
import { ease, inView } from '../lib/motion'

/** 'cover' images fill the frame from the top; 'contain' logos sit centred on their tint. */
function Cover({
  src,
  alt,
  fit,
  tint,
  position = 'top',
  background,
  inset = true,
  className = '',
}: {
  src: string
  alt: string
  fit: ProjectImageFit
  tint: Tint
  position?: 'top' | 'center'
  /** Frame colour behind a contained image (e.g. matching a dark screenshot's edges). */
  background?: string
  /** Breathing room around a contained image. */
  inset?: boolean
  className?: string
}) {
  return (
    <div className={`tint-${tint} relative overflow-hidden ${className}`} style={background ? { background } : undefined}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        width={1200}
        height={750}
        className={`h-full w-full transition-transform duration-[900ms] ease-[var(--ease-soft)] group-hover:scale-[1.04] ${
          fit === 'cover' ? `object-cover ${position === 'top' ? 'object-top' : 'object-center'}` : `object-contain ${inset ? 'p-[6%]' : ''}`
        }`}
      />
    </div>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-ink/12 bg-paper/70 px-2.5 py-0.5 font-mono text-[11px] text-ink/75">
          {t}
        </li>
      ))}
    </ul>
  )
}

/* ── Main project card ────────────────────────────────────────── */

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className={`group col-span-12 md:col-span-6 ${index % 2 ? 'md:mt-24' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.9, ease }}
    >
      <a
        href={project.repo}
        target="_blank"
        rel="noreferrer"
        data-cursor="View"
        tabIndex={-1}
        aria-hidden
        className="relative block"
      >
        <motion.div
          className="overflow-hidden rounded-[18px] shadow-[var(--shadow-sheet)] ring-1 ring-ink/[0.06]"
          initial={{ clipPath: 'inset(10% 6% 10% 6% round 18px)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 18px)' }}
          viewport={inView}
          transition={{ duration: 1.1, ease }}
        >
          <Cover src={project.image} alt={project.imageAlt} fit={project.imageFit} tint={project.tint} className="aspect-[16/10]" />
        </motion.div>
        <span className="pointer-events-none absolute right-4 top-4 grid size-11 translate-y-2 place-items-center rounded-full bg-ink text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-5" />
        </span>
      </a>

      <div className="mt-6 grid grid-cols-[auto_1fr] gap-x-5">
        <span className="label pt-2.5">{String(index + 1).padStart(2, '0')}</span>
        <div>
          <h3 className="display text-[clamp(2rem,3.2vw,2.75rem)] !leading-none">{project.title}</h3>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">{project.description}</p>
          <div className="mt-4">
            <Tags tags={project.tags} />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
              <GithubGlyph className="size-4" />
              <span className="link-underline">View on GitHub</span>
            </a>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5">
                <span className="link-underline">Live demo</span>
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

/* ── Collaborative work card ──────────────────────────────────── */

const PROGRAM_STYLE: Record<Collaboration['program'], string> = {
  GSSoC: 'bg-mint',
  SIH: 'bg-butter',
}

function CollaborationCard({ c, index }: { c: Collaboration; index: number }) {
  return (
    <motion.article
      className="group grid grid-cols-1 overflow-hidden rounded-[22px] bg-cream shadow-[var(--shadow-sheet)] ring-1 ring-ink/[0.06] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.85, ease, delay: index * 0.08 }}
    >
      <Cover
        src={c.image}
        alt={c.imageAlt}
        fit={c.imageFit}
        tint="paper"
        position="center"
        background={c.imageBackground}
        inset={c.imageInset ?? true}
        className="aspect-[16/10] border-b border-ink/[0.06] md:aspect-auto md:min-h-full md:border-b-0 md:border-r"
      />

      <div className="flex flex-col p-6 md:p-8">
        <p className="flex flex-wrap items-center gap-2">
          <span className={`${PROGRAM_STYLE[c.program]} rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em]`}>
            {c.program}
          </span>
          <span className="label">{c.programDetail}</span>
        </p>
        <h4 className="display mt-3 text-[clamp(1.75rem,2.6vw,2.25rem)] !leading-none">{c.title}</h4>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{c.summary}</p>

        {c.role && (
          <div className="mt-5 rounded-xl bg-lavender/55 px-4 py-3">
            <p className="label !text-ink/70">My role</p>
            <p className="mt-1 text-[15px] font-semibold">{c.role.title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{c.role.detail}</p>
          </div>
        )}

        {c.contribution && <p className="label mt-5">My contribution</p>}
        {!c.contribution ? null : c.contribution.length > 0 ? (
          <ul className="mt-2 space-y-1.5 text-[15px] leading-snug">
            {c.contribution.map((line) => {
              // "Lead: text" renders the lead in bold, so each point scans at a glance.
              const split = line.indexOf(': ')
              return (
                <li key={line} className="flex gap-2.5">
                  <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-iris/70" />
                  {split > 0 ? (
                    <span>
                      <strong className="font-semibold">{line.slice(0, split)}</strong>
                      <span className="text-ink-soft"> — {line.slice(split + 2)}</span>
                    </span>
                  ) : (
                    <span>{line}</span>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          // Placeholder until Aishee confirms her contribution — never invented.
          <p className="mt-2 rounded-lg border border-dashed border-ink/20 px-3 py-2 text-sm text-ink-soft">
            Contribution details to be added.
          </p>
        )}

        <div className="mt-5">
          <Tags tags={c.tags} />
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="mb-16 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="work-title"
            title={[{ text: 'My' }, { text: 'Projects.', className: 'italic pl-[0.6em]' }]}
          />
          <p className="max-w-sm text-[15px] leading-relaxed text-ink-soft md:pb-3">
            Products I’ve designed and engineered end to end — from the model or API underneath to the screen
            someone actually uses.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-16 lg:gap-x-12 lg:gap-y-20">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        {/* Collaborative work — a distinct band: team and open-source repositories. */}
        <div className="mt-28 rounded-[28px] bg-lilac px-5 py-14 md:mt-36 md:px-12 md:py-16">
          <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
            <h3 className="display text-[clamp(2.25rem,4.4vw,3.75rem)] !leading-[0.95]">
              Collaborative <span className="italic">Work</span>
            </h3>
            <p className="max-w-sm text-[15px] leading-relaxed text-ink-soft">
              Projects built with hackathon teams and open-source communities.
            </p>
          </div>
          <div className="grid gap-6 md:gap-8">
            {collaborations.map((c, i) => (
              <CollaborationCard key={c.slug} c={c} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
