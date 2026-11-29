import { motion } from 'motion/react'
import type { ElementType, ReactNode } from 'react'
import { inView, maskUp, stagger } from '../../lib/motion'

type Line = string | { text: string; className?: string }

interface SplitHeadingProps {
  id?: string
  as?: ElementType
  lines: Line[]
  className?: string
  /** Animate on mount instead of on scroll (used in the hero). */
  immediate?: boolean
  delay?: number
  children?: ReactNode
}

/**
 * Line-by-line masked reveal. Screen readers get the full sentence via aria-label;
 * the animated spans are hidden from the accessibility tree.
 */
export function SplitHeading({ id, as: Tag = 'h2', lines, className, immediate, delay = 0 }: SplitHeadingProps) {
  const label = lines.map((l) => (typeof l === 'string' ? l : l.text)).join(' ')
  const trigger = immediate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: inView }

  return (
    <Tag id={id} className={className} aria-label={label}>
      <motion.span aria-hidden className="block" variants={stagger(0.1, delay)} {...trigger}>
        {lines.map((line, i) => {
          const text = typeof line === 'string' ? line : line.text
          const cls = typeof line === 'string' ? '' : line.className ?? ''
          return (
            <span
              key={i}
              // Masks vertically only (for the slide-up). clip-path instead of overflow-hidden so
              // italic overhangs, like the final "e", can extend sideways without being cut off.
              className="block pb-[0.18em] -mb-[0.18em] [clip-path:inset(0_-0.5em_0_-0.5em)]"
            >
              <motion.span className={`block ${cls}`} variants={maskUp}>
                {text}
              </motion.span>
            </span>
          )
        })}
      </motion.span>
    </Tag>
  )
}
