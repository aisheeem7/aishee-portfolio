import { AnimatePresence, motion, useAnimationControls, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { sections } from '../../data/navigation'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { ease } from '../../lib/motion'

const ids = sections.map((s) => s.id)

export function Header() {
  const active = useActiveSection(ids)
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Waving hand: plays once on load and again on hover/focus — never loops on its own.
  const waveControls = useAnimationControls()
  const wave = () => {
    waveControls.start({
      rotate: [0, 16, -9, 14, -5, 9, 0],
      transition: { duration: 1.3, ease: 'easeInOut' },
    })
  }
  useEffect(() => {
    const t = setTimeout(wave, 700) // after the hero has started to appear
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24))

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[80] -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm text-cream focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open ? 'border-b border-line bg-cream/90 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr]"
        >
          <a
            href="#about"
            className="display inline-flex items-baseline gap-1.5 justify-self-start text-2xl italic leading-none text-ink"
            aria-label="Welcome! Back to top"
            onPointerEnter={wave}
            onFocus={wave}
          >
            Welcome!
            <motion.span
              aria-hidden
              className="inline-block not-italic"
              // Pivot near the wrist, like a real wave.
              style={{ originX: 0.7, originY: 0.75 }}
              animate={waveControls}
            >
              👋
            </motion.span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {sections.map((s) => {
              const isActive = active === s.id
              return (
                <li key={s.id} className="relative">
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative isolate block px-3 py-2 text-sm transition-colors ${
                      isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-lavender/70"
                        transition={{ duration: 0.45, ease }}
                      />
                    )}
                    {s.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2 justify-self-end">
            <a
              href={profile.links.resume}
              className="hidden rounded-full border border-ink/80 px-4 py-1.5 text-sm transition-colors hover:bg-ink hover:text-cream sm:inline-block"
            >
              Résumé
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-cream px-5 pb-10 pt-24 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-1">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.05 }}
                >
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-2"
                  >
                    <span className="label w-6">{s.index}</span>
                    <span className={`display text-5xl ${active === s.id ? 'italic' : ''}`}>{s.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={profile.links.resume} className="label !text-ink underline underline-offset-4">
              Download résumé
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
