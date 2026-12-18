import { useEffect, useMemo, useRef, type CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { getInsideLaptop, pointInLaptopZone, setInsideLaptop, subscribeInsideLaptop } from '../../lib/cursorZone'

/* ─────────────────────────────────────────────────────────────
   Magnifying-glass cursor.

   How it works: the lens is a fixed, pointer-transparent circle whose
   `backdrop-filter` runs an SVG feDisplacementMap. The displacement map is
   generated once on a canvas and encodes, for every pixel in the lens, where
   to sample the live page behind it. Sampling closer to the centre = optical
   magnification, with a slight pincushion curve toward the rim the way a real
   convex lens bends the image. The bezel covers the seam with the page.

   Nothing is cloned or re-rendered — the lens reads the page's actual pixels,
   so text, images, hover states and animations are all magnified live, and
   scrolling never desyncs it. Supported in Chromium browsers; elsewhere the
   app falls back to the simple ring cursor (see supportsLens()).
   ───────────────────────────────────────────────────────────── */

const D = 124 // lens diameter (px); handle + bezel in index.css are sized to match
const R = D / 2
const MAG = 1.6 // magnification at the centre
const PINCUSHION = 0.14 // magnification grows slightly toward the rim, like a real convex lens

/** Sample radius (as a fraction of R) for an output radius fraction t. */
function sampleAt(t: number) {
  return (t / MAG) * (1 - PINCUSHION * t * t)
}

// Largest displacement is at the rim; the bezel hides the seam with the page.
const MAX_SHIFT = R * (1 - sampleAt(1))
const SCALE = Math.ceil(MAX_SHIFT * 2 + 8)

function buildDisplacementMap(): string {
  const canvas = document.createElement('canvas')
  canvas.width = D
  canvas.height = D
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(D, D)
  for (let y = 0; y < D; y++) {
    for (let x = 0; x < D; x++) {
      const dx = x + 0.5 - R
      const dy = y + 0.5 - R
      const r = Math.hypot(dx, dy)
      const t = r / R
      let sx = 0
      let sy = 0
      if (t < 1 && r > 0) {
        const shift = R * sampleAt(t) - r // negative: sample toward the centre
        sx = (dx / r) * shift
        sy = (dy / r) * shift
      }
      const i = (y * D + x) * 4
      img.data[i] = Math.round(255 * (0.5 + sx / SCALE))
      img.data[i + 1] = Math.round(255 * (0.5 + sy / SCALE))
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

/** backdrop-filter with an SVG url() is only rendered by Chromium-based browsers. */
export function supportsLens() {
  if (typeof navigator === 'undefined') return false
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands
  if (brands) return brands.some((b) => /Chromium/i.test(b.brand))
  return /Chrome\/\d+/.test(navigator.userAgent) && !/Firefox|FxiOS/.test(navigator.userAgent)
}

const LENS_FILTER: CSSProperties = {
  backdropFilter: 'url(#lens-magnify)',
  WebkitBackdropFilter: 'url(#lens-magnify)',
}

const INTERACTIVE ='[data-cursor], a, button, [role="button"], summary, label'

export function LensCursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const enabled = fine && !reduce
  const rootRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const map = useMemo(() => (typeof document !== 'undefined' ? buildDisplacementMap() : ''), [])

  useEffect(() => {
    const root = rootRef.current
    if (!enabled || !root) return
    document.documentElement.classList.add('lens-cursor')

    let x = -200
    let y = -200
    let frame = 0

    const paint = () => {
      frame = 0
      root.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    // Inside the laptop the lens is taken out of the page entirely (display: none),
    // never faded or covered, so it can't show alongside the desktop arrow.
    const applyZone = () => {
      root.dataset.suppressed = getInsideLaptop() ? 'true' : 'false'
    }
    const unsubscribe = subscribeInsideLaptop(applyZone)
    applyZone()

    const updateTarget = (el: Element | null) => {
      setInsideLaptop(pointInLaptopZone(x, y))
      applyZone()
      const target = el?.closest<HTMLElement>(INTERACTIVE)
      root.dataset.hover = target ? 'true' : 'false'
      const label = target?.dataset.cursor ?? ''
      if (labelRef.current && labelRef.current.textContent !== label) labelRef.current.textContent = label
      root.dataset.label = label ? 'true' : 'false'
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      x = e.clientX
      y = e.clientY
      root.dataset.visible = 'true'
      updateTarget(e.target as Element)
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onScroll = () => updateTarget(document.elementFromPoint(x, y))
    const onDown = () => (root.dataset.pressed = 'true')
    const onUp = () => (root.dataset.pressed = 'false')
    const onLeave = () => (root.dataset.visible = 'false')

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      unsubscribe()
      document.documentElement.classList.remove('lens-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('scroll', onScroll)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <svg aria-hidden width="0" height="0" className="pointer-events-none absolute">
        <filter
          id="lens-magnify"
          x="0"
          y="0"
          width={D}
          height={D}
          filterUnits="userSpaceOnUse"
          primitiveUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feImage href={map} x="0" y="0" width={D} height={D} preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale={SCALE} xChannelSelector="R" yChannelSelector="G" result="lensed" />
          {/* Chromium samples the displacement nearest-neighbour; a hair of blur hides the stair-steps. */}
          <feGaussianBlur in="lensed" stdDeviation="0.35" />
        </filter>
      </svg>

      <div
        ref={rootRef}
        aria-hidden
        className="lens pointer-events-none fixed left-0 top-0 z-[70]"
        data-visible="false"
        style={{ transform: 'translate3d(-200px,-200px,0)' }}
      >
        <div className="lens-body" style={{ width: D, height: D, left: -R, top: -R }}>
          {/* Set inline, not in index.css: the production CSS minifier collapses
              backdrop-filter + -webkit-backdrop-filter into the prefixed one only,
              which Chromium ignores for SVG url() filters — the lens then shows no zoom. */}
          <div className="lens-glass" style={LENS_FILTER} />
          <div className="lens-shine" />
          <div className="lens-rim" />
          <span className="lens-handle" />
        </div>
        <span ref={labelRef} className="lens-label" />
      </div>
    </>
  )
}
