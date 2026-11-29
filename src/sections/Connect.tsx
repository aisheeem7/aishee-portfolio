import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Download, FileText } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { profile } from '../data/profile'
import { SectionHeader } from '../components/ui/SectionHeader'
import { GithubGlyph, LinkedinGlyph } from '../components/ui/BrandGlyphs'
import { Magnetic } from '../components/ui/Magnetic'
import { Reveal, RevealItem } from '../components/ui/Reveal'

interface ChannelRowProps {
  href: string
  icon: ReactNode
  name: string
  note: string
  /** Accessible name, including that the link opens in a new tab. */
  label: string
}

/** A full-width contact row. Every row opens in a new tab (profiles and the résumé PDF). */
function ChannelRow({ href, icon, name, note, label }: ChannelRowProps) {
  return (
    <RevealItem>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        className="group relative flex items-center gap-5 overflow-hidden border-t border-lavender/15 px-1 py-6 md:py-7"
      >
        {/* Lavender sweep on hover */}
        <span
          aria-hidden
          className="absolute inset-0 origin-left scale-x-0 bg-lavender transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
        <span className="relative grid size-10 place-items-center rounded-full border border-lavender/30 text-lavender transition-colors duration-500 group-hover:border-ink/20 group-hover:text-ink">
          {icon}
        </span>
        <span className="display relative flex-1 text-[clamp(1.75rem,3.4vw,3rem)] !leading-none text-cream transition-colors duration-500 group-hover:text-ink">
          {name}
        </span>
        <span className="label relative hidden !text-lavender/60 transition-colors duration-500 group-hover:!text-ink/60 sm:block">
          {note}
        </span>
        <ArrowUpRight className="relative size-6 text-lavender transition-[color,transform] duration-500 group-hover:rotate-45 group-hover:text-ink" />
      </a>
    </RevealItem>
  )
}

const pill =
  'inline-flex items-center gap-2 rounded-full border border-lavender/40 px-4 py-2 text-sm text-lavender transition-colors hover:bg-lavender hover:text-ink'

export function Connect() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="connect" aria-labelledby="connect-title" className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-24 md:px-10 md:pb-32 md:pt-32">
        <div className="grid grid-cols-12 gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <SectionHeader
              id="connect-title"
              tone="light"
              title={[{ text: 'Connect' }]}
              className="[&_h2]:!text-[clamp(3.25rem,10vw,9.5rem)]"
            />
            <Reveal>
              <p className="display mt-4 text-[clamp(1.75rem,3.4vw,3rem)] italic !leading-[1.05] text-lavender">
                Let’s build something considered.
              </p>
            </Reveal>
          </div>
          <Reveal className="col-span-12 self-end lg:col-span-4 lg:pb-4">
            <p className="max-w-sm text-[15px] leading-relaxed text-lavender/80">
              I’m looking for internships and early-career roles in software engineering — especially teams where
              engineering and design sit close together. Recruiters, collaborators and fellow builders are all
              welcome.
            </p>
          </Reveal>
        </div>

        {/* Email — the primary action, with the résumé one click away. */}
        <Reveal className="mt-20 md:mt-28">
          <p className="label mb-4 !text-lavender/60">Write to me</p>
          <a
            href={`mailto:${profile.email}`}
            data-cursor="Write"
            aria-label={`Email Aishee at ${profile.email}`}
            className="display inline-block break-all text-[clamp(2rem,6.5vw,5.75rem)] !leading-none text-cream transition-colors hover:text-lavender"
          >
            {profile.email}
          </a>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Magnetic>
              <button type="button" onClick={copy} className={pill}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'done' : 'copy'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-2"
                  >
                    {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                    {copied ? 'Copied' : 'Copy address'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.links.resume}
                download="Aishee-Mukherjee-Resume.pdf"
                className={`${pill} bg-lavender !text-ink hover:bg-cream`}
              >
                <Download className="size-4" />
                Download résumé
              </a>
            </Magnetic>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>
        </Reveal>

        <Reveal group className="mt-16 border-b border-lavender/15">
          <ChannelRow
            href={profile.links.linkedin}
            icon={<LinkedinGlyph className="size-4" />}
            name="LinkedIn"
            note="Professional profile"
            label="LinkedIn profile (opens in a new tab)"
          />
          <ChannelRow
            href={profile.links.github}
            icon={<GithubGlyph className="size-4" />}
            name="GitHub"
            note="Code & contributions"
            label="GitHub profile (opens in a new tab)"
          />
          <ChannelRow
            href={profile.links.resume}
            icon={<FileText className="size-4" />}
            name="Résumé"
            note="View PDF"
            label="View résumé PDF (opens in a new tab)"
          />
        </Reveal>
      </div>
    </section>
  )
}
