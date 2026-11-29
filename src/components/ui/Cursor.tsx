import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { pointInLaptopZone, setInsideLaptop, useInsideLaptop } from '../../lib/cursorZone'

/**
 * A soft ring that trails the native cursor (which stays visible — we never hide it).
 * Elements opt in with data-cursor="Label" to make the ring expand and show a word.
 * Rendered only for fine pointers without reduced-motion.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 })
  const [label, setLabel] = useState<string | null>(null)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  const enabled = fine && !reduce
  const insideLaptop = useInsideLaptop()

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      // Inside the Skills laptop the ring is unmounted (see below); keep the zone in sync.
      setInsideLaptop(pointInLaptopZone(e.clientX, e.clientY))
      const target = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button')
      setHovering(Boolean(target))
      setLabel(target?.dataset.cursor ?? null)
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled || insideLaptop) return null

  const size = label ? 84 : hovering ? 44 : 22

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70] flex items-center justify-center rounded-full"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor: label ? 'rgba(41,38,49,0.92)' : 'rgba(220,214,247,0)',
        borderColor: label ? 'rgba(41,38,49,0)' : 'rgba(41,38,49,0.45)',
      }}
      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
    >
      <span className="absolute inset-0 rounded-full border" style={{ borderColor: 'inherit' }} />
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            className="font-mono text-[10px] uppercase tracking-[0.1em] text-lavender"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
