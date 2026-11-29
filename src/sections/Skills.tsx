import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { languages, projectTech, skillsIntro, softSkills, type SkillItem } from '../data/skills'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Reveal } from '../components/ui/Reveal'
import { Marquee } from '../components/ui/Marquee'
import { TechIcon, brandColor } from '../components/ui/TechIcon'
import { Laptop } from '../components/skills/Laptop'
import { Desktop } from '../components/skills/Desktop'
import { HandwrittenNote } from '../components/skills/HandwrittenNote'
import { ease, inView, maskUp, stagger } from '../lib/motion'

/* ── Languages marquee tile ───────────────────────────────────── */

function LanguageTile({ item }: { item: SkillItem }) {
  return (
    <div
      className="group flex w-28 flex-col items-center text-center"
      style={{ '--brand': brandColor(item.icon) } as CSSProperties}
    >
      <span className="grid size-16 place-items-center rounded-full bg-paper shadow-[var(--shadow-sheet)] ring-1 ring-ink/[0.06] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-110 md:size-[4.5rem]">
        {item.icon && (
          <TechIcon
            icon={item.icon}
            className="size-7 text-ink transition-colors duration-300 group-hover:text-[var(--brand)] md:size-8"
          />
        )}
      </span>
      <span className="mt-3 text-sm font-semibold transition-colors duration-300 group-hover:text-iris">
        {item.name}
      </span>
    </div>
  )
}

/* ── Project-tech marquee item: a different voice from the language tiles ── */

function ProjectTechItem({ item }: { item: SkillItem }) {
  return (
    <span
      className="group inline-flex items-center gap-4"
      style={{ '--brand': brandColor(item.icon) } as CSSProperties}
    >
      {item.icon && (
        <TechIcon
          icon={item.icon}
          className="size-7 text-ink/70 transition-colors duration-300 group-hover:text-[var(--brand)] md:size-8"
        />
      )}
      <span className="display text-[clamp(2rem,4vw,3.25rem)] italic leading-none">{item.name}</span>
      <span aria-hidden className="ml-6 size-1.5 rounded-full bg-ink/25 md:ml-10" />
    </span>
  )
}

/* ── Section ──────────────────────────────────────────────────── */

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden bg-lilac py-24 md:py-32">
      {/* Header */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 items-end gap-y-8 px-5 md:px-10">
        <SectionHeader
          id="skills-title"
          title={[{ text: 'Skills,' }, { text: 'in everyday use.', className: 'italic' }]}
          className="col-span-12 lg:col-span-7"
        />
        <Reveal className="col-span-12 max-w-md text-base leading-relaxed text-ink-soft lg:col-span-4 lg:col-start-9 lg:pb-3">
          {skillsIntro}
        </Reveal>
      </div>

      {/* Languages */}
      <div className="mt-20 md:mt-28">
        <Reveal className="mx-auto max-w-[1440px] px-5 md:px-10">
          <h3 className="display text-[clamp(1.9rem,3.4vw,2.75rem)]">
            Languages I <span className="italic">work with</span>
          </h3>
        </Reveal>
        <Reveal>
          <Marquee
            label="Programming languages"
            items={languages}
            getKey={(l) => l.name}
            renderItem={(l) => <LanguageTile item={l} />}
            duration={45}
            gap="clamp(1.25rem, 3vw, 3rem)"
            repeat={3}
            className="mt-8 py-5"
          />
        </Reveal>
      </div>

      {/* Technical skills — an interactive laptop */}
      <div className="mx-auto mt-20 max-w-[1440px] px-5 md:mt-28 md:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h3 className="display text-[clamp(1.9rem,3.4vw,2.75rem)]">
            Technical <span className="italic">skills</span>
          </h3>
          <p className="label pb-2">Open an app on the desktop</p>
        </Reveal>
        <motion.div
          // On phones the laptop borrows the side gutters so the screen stays legible.
          className="-mx-3 mt-10 sm:mx-0 md:mt-14"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1, ease }}
        >
          <Laptop label="Aishee's laptop — technical skills, organised as desktop apps">
            <Desktop />
          </Laptop>
        </motion.div>
      </div>

      {/* Technologies from projects — second marquee, slower voice, no tiles */}
      <div className="mt-20 md:mt-28">
        <Reveal className="mx-auto max-w-[1440px] px-5 md:px-10">
          <p className="label">Also in my projects</p>
        </Reveal>
        <Marquee
          label="Technologies used in projects"
          items={projectTech}
          getKey={(t) => t.name}
          renderItem={(t) => <ProjectTechItem item={t} />}
          duration={30}
          gap="clamp(1.5rem, 4vw, 2.5rem)"
          repeat={4}
          className="mt-5 py-3"
        />
      </div>

      {/* Soft skills — the highlighted feature */}
      <div className="mx-auto mt-20 max-w-[1440px] px-5 md:mt-28 md:px-10">
        <Reveal className="relative overflow-hidden rounded-[28px] bg-blush px-6 py-14 md:px-14 md:py-20">
          <div className="grid grid-cols-12 gap-y-14 lg:gap-x-10">
            <div className="col-span-12 lg:col-span-8">
              <p className="label !text-ink/70">Beyond the code — professional strengths</p>
              <motion.ul
                className="mt-8"
                initial="hidden"
                whileInView="show"
                viewport={inView}
                variants={stagger(0.12)}
                aria-label="Professional strengths"
              >
                {softSkills.strengths.map((s, i) => (
                  <li
                    key={s}
                    className={`pb-[0.12em] [clip-path:inset(0_-0.4em_0_-0.4em)] ${i % 2 ? 'pl-[8%]' : ''}`}
                  >
                    <motion.span
                      variants={maskUp}
                      className={`strength display inline-block text-[clamp(2.4rem,6.4vw,5.75rem)] !leading-[1] ${i % 2 ? 'italic' : ''}`}
                    >
                      {s}
                    </motion.span>
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* Languages spoken — heading above a pinned note that echoes the hero's */}
            <div className="col-span-12 flex flex-col justify-center lg:col-span-4">
              <h3 className="display text-[clamp(1.6rem,2.4vw,2.1rem)] !leading-[1.1]">
                Languages I Speak <span className="italic">and Work On</span>
              </h3>
              <motion.div
                className="mt-6 w-full max-w-[17rem] bg-butter px-7 py-6 shadow-[var(--shadow-sheet)]"
                initial={{ opacity: 0, y: 24, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: -2 }}
                viewport={inView}
                transition={{ duration: 0.9, ease, delay: 0.3 }}
              >
                <HandwrittenNote words={softSkills.languagesSpoken} label="Languages I speak" />
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
