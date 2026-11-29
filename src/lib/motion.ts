import type { Transition, Variants } from 'motion/react'

/** One easing curve and three durations for the entire site. */
export const ease = [0.22, 1, 0.36, 1] as const
export const duration = { fast: 0.35, base: 0.7, slow: 1.1 } as const

export const transition = (d: keyof typeof duration = 'base', delay = 0): Transition => ({
  duration: duration[d],
  ease,
  delay,
})

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: transition('base') },
}

export const maskUp: Variants = {
  hidden: { y: '105%' },
  show: { y: '0%', transition: transition('slow') },
}

export const stagger = (step = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren } },
})

/** Shared viewport options so every reveal triggers at the same point. */
export const inView = { once: true, margin: '0px 0px -12% 0px' } as const
