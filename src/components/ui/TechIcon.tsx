import {
  siC,
  siCplusplus,
  siCss,
  siExpress,
  siHtml5,
  siJavascript,
  siMediapipe,
  siMongodb,
  siNodedotjs,
  siNumpy,
  siOpencv,
  siOpenjdk,
  siPandas,
  siPython,
  siReact,
  siSupabase,
  siTensorflow,
  siTypescript,
} from 'simple-icons'

type Brand = { path: string; hex: string; title: string }

/**
 * Official marks from simple-icons. Java has no redistributable official logo
 * (Oracle had it removed), so the OpenJDK mark stands in for it.
 */
const brands: Record<string, Brand> = {
  java: siOpenjdk,
  python: siPython,
  c: siC,
  cpp: siCplusplus,
  html: siHtml5,
  css: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  numpy: siNumpy,
  pandas: siPandas,
  tensorflow: siTensorflow,
  opencv: siOpencv,
  mediapipe: siMediapipe,
  supabase: siSupabase,
  mongodb: siMongodb,
  express: siExpress,
  react: siReact,
  node: siNodedotjs,
}

/** The four MERN marks, rendered as one compact cluster. */
const MERN = ['mongodb', 'express', 'react', 'node'] as const

export function hasIcon(icon?: string) {
  return Boolean(icon && (icon === 'mern' || brands[icon]))
}

/** Brand colour for hover states. Near-black marks fall back to ink. */
export function brandColor(icon?: string) {
  const b = icon ? brands[icon] : undefined
  if (!b || b.hex === '000000') return 'var(--color-ink)'
  return `#${b.hex}`
}

function Mark({ brand, className }: { brand: Brand; className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={brand.path} />
    </svg>
  )
}

/** Monochrome by default (inherits currentColor) so marks sit inside the palette. */
export function TechIcon({ icon, className = 'size-4' }: { icon: string; className?: string }) {
  if (icon === 'mern') {
    return (
      <span className="inline-flex items-center gap-[0.2em]" aria-hidden>
        {MERN.map((k) => (
          <Mark key={k} brand={brands[k]} className={className} />
        ))}
      </span>
    )
  }
  const b = brands[icon]
  return b ? <Mark brand={b} className={className} /> : null
}
