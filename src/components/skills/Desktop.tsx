import { AnimatePresence, motion, useDragControls, useInView, useReducedMotion, type Variants } from 'motion/react'
import { BatteryFull, FileText, Folder, Search, Wifi } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { desktopWallpaper, skillApps, type SkillApp } from '../../data/skills'
import { TechIcon, brandColor, hasIcon } from '../ui/TechIcon'

/* ─────────────────────────────────────────────────────────────
   The laptop's operating system: wallpaper, menu bar, four app
   shortcuts and one floating window at a time.
   Sizes use clamp(px, cqw, px) so text stays legible on a phone-sized laptop.
   ───────────────────────────────────────────────────────────── */

const ease = [0.22, 1, 0.36, 1] as const

type ExitMode = 'close' | 'minimise'

/** Offset from the window's resting centre to its desktop icon, so it can grow out of / shrink into it. */
interface Origin {
  dx: number
  dy: number
}
interface WindowMotion extends Origin {
  mode: ExitMode
}

const windowVariants: Variants = {
  // Opens from its icon: starts small at the icon, expands to the centre.
  initial: (c: WindowMotion) => ({ opacity: 0, scale: 0.12, x: c.dx, y: c.dy }),
  open: { opacity: 1, scale: 1, x: 0, y: 0, transition: { duration: 0.5, ease } },
  exit: (c: WindowMotion) =>
    c.mode === 'minimise'
      ? { opacity: 0, scale: 0.25, y: '45%', transition: { duration: 0.38, ease } }
      : // Closes back into its icon.
        { opacity: 0, scale: 0.12, x: c.dx, y: c.dy, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
}

/* ── Automatic demo timing (ms) ───────────────────────────────── */
const DEMO_START = 700 // after the laptop comes into view
const DEMO_SELECT = 450 // icon highlighted, as if clicked
const DEMO_HOLD = 2600 // window open
const DEMO_GAP = 650 // desktop pause between apps

/* ── Menu bar ─────────────────────────────────────────────────── */

function useClock() {
  const format = () =>
    new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 15_000)
    return () => clearInterval(id)
  }, [])
  return time
}

function MenuBar({ activeTitle }: { activeTitle: string | null }) {
  const time = useClock()
  return (
    <div className="desktop-menubar absolute inset-x-0 top-0 z-30 flex items-center justify-between px-[1.6%] text-ink">
      <div className="flex min-w-0 items-center gap-[1.4em]">
        <span className="font-bold">Aishee</span>
        <span className="truncate font-semibold">{activeTitle ?? 'Finder'}</span>
        <span className="hidden opacity-80 @lg:inline">File</span>
        <span className="hidden opacity-80 @lg:inline">Edit</span>
        <span className="hidden opacity-80 @lg:inline">View</span>
        <span className="hidden opacity-80 @2xl:inline">Window</span>
      </div>
      <div className="flex shrink-0 items-center gap-[1em]">
        <Wifi className="hidden size-[1.15em] @md:block" aria-hidden />
        <BatteryFull className="size-[1.25em]" aria-hidden />
        <Search className="hidden size-[1.05em] @md:block" aria-hidden />
        <span className="tabular-nums">{time}</span>
      </div>
    </div>
  )
}

/* ── App logo (shared by shortcuts and title bars) ──────────── */

/** Official app logos (devicon, MIT) — original shapes and colours, square viewBox. */
function AppLogo({ app, className }: { app: SkillApp; className: string }) {
  return (
    <img
      src={`/icons/apps/${app.appIcon}.svg`}
      alt=""
      width={128}
      height={128}
      draggable={false}
      className={`object-contain ${className}`}
    />
  )
}

/* ── Window ───────────────────────────────────────────────────── */

interface WindowProps {
  app: SkillApp
  motionFrom: WindowMotion
  /** False while the demo drives the desktop, so it never steals keyboard focus. */
  autoFocus: boolean
  constraints: React.RefObject<HTMLDivElement | null>
  onClose: () => void
  onMinimise: () => void
}

function AppWindow({ app, motionFrom, autoFocus, constraints, onClose, onMinimise }: WindowProps) {
  const drag = useDragControls()
  const [maximised, setMaximised] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (autoFocus) ref.current?.focus({ preventScroll: true })
  }, [autoFocus])

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-label={app.title}
      tabIndex={-1}
      custom={motionFrom}
      variants={windowVariants}
      initial="initial"
      animate="open"
      exit="exit"
      drag={!maximised}
      dragControls={drag}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={constraints}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      layout
      transition={{ layout: { duration: 0.35, ease } }}
      className={`desktop-window pointer-events-auto flex flex-col overflow-hidden outline-none ${
        maximised ? 'h-full w-full' : 'h-full w-full @xl:h-auto @xl:max-h-[86%] @xl:w-[64%] @4xl:w-[52%]'
      }`}
    >
      {/* Title bar — drag handle */}
      <div
        className="desktop-titlebar relative flex shrink-0 touch-none items-center"
        onPointerDown={(e) => drag.start(e)}
        onDoubleClick={() => setMaximised((m) => !m)}
      >
        <div className="flex items-center gap-[0.55em]" onPointerDown={(e) => e.stopPropagation()}>
          <button type="button" aria-label={`Close ${app.title}`} className="desktop-light bg-[#f0776d]" onClick={onClose}>
            <span aria-hidden>×</span>
          </button>
          <button type="button" aria-label={`Minimise ${app.title}`} className="desktop-light bg-[#f4c25a]" onClick={onMinimise}>
            <span aria-hidden>–</span>
          </button>
          <button
            type="button"
            aria-label={maximised ? `Restore ${app.title}` : `Maximise ${app.title}`}
            className="desktop-light bg-[#71c47e]"
            onClick={() => setMaximised((m) => !m)}
          >
            <span aria-hidden>+</span>
          </button>
        </div>
        <div className="pointer-events-none absolute inset-x-0 flex items-center justify-center gap-[0.5em] px-[5.5em]">
          <AppLogo app={app} className="size-[1.25em] shrink-0" />
          <span className="truncate font-semibold">{app.title}</span>
        </div>
      </div>

      {/* Body — a Finder-style list */}
      <div className="desktop-window-body min-h-0 flex-1 overflow-y-auto">
        <div className="desktop-list-head flex justify-between">
          <span>Name</span>
          <span>{app.items.length} items</span>
        </div>
        <motion.ul
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.12 } } }}
        >
          {app.items.map((item) => (
            <motion.li
              key={item.name}
              variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0, transition: { duration: 0.3, ease } } }}
              className="desktop-row flex items-center gap-[0.75em]"
              style={{ '--brand': brandColor(item.icon) } as CSSProperties}
            >
              <span className="grid w-[1.5em] shrink-0 place-items-center">
                {item.icon === 'mern' ? (
                  // A stack is a folder of tools; its four marks sit at the end of the row.
                  <Folder className="size-[1.1em] fill-lavender text-iris" strokeWidth={1.6} aria-hidden />
                ) : hasIcon(item.icon) ? (
                  <TechIcon icon={item.icon!} className="size-[1.05em] text-[var(--brand)]" />
                ) : (
                  <FileText className="size-[1.05em] text-ink/45" strokeWidth={1.6} aria-hidden />
                )}
              </span>
              <span className="min-w-0 flex-1 truncate">{item.name}</span>
              {item.icon === 'mern' && (
                <span className="shrink-0 text-ink/55">
                  <TechIcon icon="mern" className="size-[0.95em]" />
                </span>
              )}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  )
}

/* ── Desktop ──────────────────────────────────────────────────── */

export function Desktop() {
  const [openId, setOpenId] = useState<string | null>(null)
  const [minimised, setMinimised] = useState<string | null>(null)
  const [exitMode, setExitMode] = useState<ExitMode>('close')
  const [origin, setOrigin] = useState<Origin>({ dx: 0, dy: 0 })
  const rootRef = useRef<HTMLDivElement>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const iconRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  /** Distance from the window area's centre to an icon's centre. */
  const originFor = useCallback((id: string): Origin => {
    const icon = iconRefs.current[id]?.getBoundingClientRect()
    const area = areaRef.current?.getBoundingClientRect()
    if (!icon || !area) return { dx: 0, dy: 0 }
    return {
      dx: icon.left + icon.width / 2 - (area.left + area.width / 2),
      dy: icon.top + icon.height / 2 - (area.top + area.height / 2),
    }
  }, [])

  /* ── Automatic demo ──────────────────────────────────────────
     Plays once, the first time the laptop is at least half visible.
     Pauses (timers cleared) whenever it scrolls out of view and resumes
     where it left off. Any visitor input on the laptop ends it for good.
     Skipped entirely when reduced motion is requested. */
  const reduce = useReducedMotion()
  const inView = useInView(rootRef, { amount: 0.5 })
  const [demo, setDemo] = useState<'pending' | 'running' | 'done'>('pending')
  const [demoSelected, setDemoSelected] = useState<string | null>(null)
  const [demoDriven, setDemoDriven] = useState(false)
  const stepRef = useRef(0)

  const steps = useMemo(
    () =>
      skillApps.flatMap((app, i) => [
        { delay: i === 0 ? DEMO_START : DEMO_GAP, run: () => setDemoSelected(app.id) },
        {
          delay: DEMO_SELECT,
          run: () => {
            setDemoDriven(true)
            setExitMode('close')
            setOrigin(originFor(app.id))
            setOpenId(app.id)
          },
        },
        {
          delay: DEMO_HOLD,
          run: () => {
            setOrigin(originFor(app.id))
            setOpenId(null)
            setDemoSelected(null)
          },
        },
      ]),
    [originFor],
  )

  useEffect(() => {
    if (demo === 'pending' && inView && !reduce) setDemo('running')
  }, [demo, inView, reduce])

  useEffect(() => {
    if (demo !== 'running' || !inView) return
    let timer: ReturnType<typeof setTimeout>
    const next = () => {
      const step = steps[stepRef.current]
      if (!step) {
        setDemo('done')
        setDemoDriven(false)
        return
      }
      timer = setTimeout(() => {
        step.run()
        stepRef.current += 1
        next()
      }, step.delay)
    }
    next()
    return () => clearTimeout(timer)
  }, [demo, inView, steps])

  /** The visitor takes over: stop the demo permanently and leave the desktop as it is. */
  const takeOver = useCallback(() => {
    if (demo === 'done') return
    setDemo('done')
    setDemoSelected(null)
    setDemoDriven(false)
  }, [demo])

  /* ── Manual window actions ─────────────────────────────────── */

  const openApp = useCallback(
    (id: string) => {
      setDemoDriven(false)
      setExitMode('close')
      setOrigin(originFor(id))
      setMinimised((m) => (m === id ? null : m))
      setOpenId(id)
    },
    [originFor],
  )

  const close = useCallback(() => {
    if (!openId) return
    const id = openId
    setExitMode('close')
    setOrigin(originFor(id))
    setOpenId(null)
    setMinimised((m) => (m === id ? null : m))
    requestAnimationFrame(() => iconRefs.current[id]?.focus({ preventScroll: true }))
  }, [openId, originFor])

  const minimise = useCallback(() => {
    if (!openId) return
    setExitMode('minimise')
    setMinimised(openId)
    setOpenId(null)
  }, [openId])

  const active = skillApps.find((a) => a.id === openId) ?? null

  return (
    <div
      ref={rootRef}
      data-desktop-screen
      className="desktop absolute inset-0 select-none"
      // Capture phase: the demo stops before the visitor's own click is handled.
      onPointerDownCapture={takeOver}
      onKeyDownCapture={takeOver}
      onPointerDown={(e) => {
        // Clicking empty wallpaper deselects, like a real desktop.
        if (e.target === e.currentTarget) (document.activeElement as HTMLElement | null)?.blur()
      }}
    >
      {/* The supplied wallpaper, unmodified; 16:9 screen = no crop, no stretch. */}
      <img
        src={desktopWallpaper}
        alt=""
        width={1920}
        height={1080}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <MenuBar activeTitle={active?.title ?? null} />

      {/* Shortcuts sit on the wallpaper's empty centre panel. */}
      <div className="absolute left-[29.3%] top-[11.5%] grid h-[78%] w-[33.4%] grid-cols-2 place-content-center place-items-center gap-x-[4%] gap-y-[10%] px-[4%]">
        {skillApps.map((app) => {
          const isOpen = openId === app.id
          const isMin = minimised === app.id
          return (
            <button
              key={app.id}
              ref={(el) => {
                iconRefs.current[app.id] = el
              }}
              type="button"
              onClick={() => openApp(app.id)}
              aria-label={app.title}
              aria-haspopup="dialog"
              aria-expanded={isOpen}
              className="desktop-shortcut flex flex-col items-center gap-[0.35em] outline-none"
              data-active={isOpen || demoSelected === app.id || undefined}
            >
              <span className="relative">
                <AppLogo app={app} className="desktop-shortcut-logo size-[clamp(18px,2.65cqw,30px)]" />
                {(isOpen || isMin) && (
                  <span aria-hidden className="absolute -bottom-[0.38em] left-1/2 size-[0.28em] -translate-x-1/2 rounded-full bg-ink/70" />
                )}
              </span>
              <span className="desktop-shortcut-label" aria-hidden>
                <span className="@xl:hidden">{app.shortTitle}</span>
                <span className="hidden @xl:inline">{app.title}</span>
              </span>
            </button>
          )
        })}
      </div>

      {/* Window layer (below the menu bar). */}
      <div
        ref={areaRef}
        className="desktop-window-area pointer-events-none absolute inset-x-[2.5%] bottom-[3%] z-20 flex items-center justify-center"
      >
        <AnimatePresence custom={{ mode: exitMode, ...origin }} mode="wait">
          {active && (
            <AppWindow
              key={active.id}
              app={active}
              motionFrom={{ mode: exitMode, ...origin }}
              autoFocus={!demoDriven}
              constraints={areaRef}
              onClose={close}
              onMinimise={minimise}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Faint glass reflection on the screen surface. */}
      <span aria-hidden className="desktop-glare pointer-events-none absolute inset-0 z-40" />
    </div>
  )
}
