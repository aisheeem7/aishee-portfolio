import { useEffect, useState } from 'react'

/** Tracks which section currently occupies the reading line (~35% from the top). */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    els.forEach((el) => observer.observe(el))

    // The last section is often too short to reach the reading line, so at the very
    // bottom of the page it becomes active explicitly.
    const atBottom = () => {
      const doc = document.documentElement
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) setActive(ids[ids.length - 1])
    }
    window.addEventListener('scroll', atBottom, { passive: true })
    atBottom()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', atBottom)
    }
  }, [ids])

  return active
}
