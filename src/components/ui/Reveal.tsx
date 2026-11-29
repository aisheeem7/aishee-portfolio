import { motion, type HTMLMotionProps } from 'motion/react'
import { fadeUp, inView, stagger } from '../../lib/motion'

type RevealProps = HTMLMotionProps<'div'> & {
  /** Stagger direct <RevealItem> children instead of animating as one block. */
  group?: boolean
  step?: number
}

/** Scroll-triggered entrance. Plays once; reduced-motion users get opacity only (via MotionConfig). */
export function Reveal({ group, step = 0.08, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={group ? stagger(step) : fadeUp}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem(props: HTMLMotionProps<'div'>) {
  return <motion.div variants={fadeUp} {...props} />
}
