import type { ReactNode } from 'react'
import { SplitHeading } from './SplitHeading'
import { Reveal } from './Reveal'

interface SectionHeaderProps {
  id?: string
  /** Optional wayfinding label ("02 — Name"). Omit to show the title alone. */
  index?: string
  name?: string
  title: { text: string; className?: string }[]
  intro?: ReactNode
  tone?: 'ink' | 'light'
  className?: string
}

/**
 * Section opener. The index + name mirror the contents list in the hero,
 * so the numbers are wayfinding, not ornament.
 */
export function SectionHeader({ id, index, name, title, intro, tone = 'ink', className = '' }: SectionHeaderProps) {
  const soft = tone === 'light' ? 'text-lavender/70' : 'text-ink-soft'
  return (
    <header className={className}>
      {index && name && (
        <p className={`label mb-6 flex items-center gap-3 ${tone === 'light' ? '!text-lavender/70' : ''}`}>
          <span>{index}</span>
          <span className={`h-px w-10 ${tone === 'light' ? 'bg-lavender/40' : 'bg-ink/25'}`} />
          <span>{name}</span>
        </p>
      )}
      <SplitHeading
        id={id}
        lines={title}
        className="display text-[clamp(2.75rem,7vw,6rem)]"
      />
      {intro && (
        <Reveal className={`mt-6 max-w-md text-base leading-relaxed ${soft}`}>{intro}</Reveal>
      )}
    </header>
  )
}
