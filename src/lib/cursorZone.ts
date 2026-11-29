import { useSyncExternalStore } from 'react'

/* ─────────────────────────────────────────────────────────────
   Shared "is the pointer inside the laptop?" state.

   The Skills laptop's lid (screen + bezel) is one cursor zone, marked
   with data-cursor-zone="laptop". Inside it the custom page cursors
   (magnifying lens / ring) are removed and only the desktop arrow shows.

   Two inputs keep the state honest:
   1. pointerenter / pointerleave on the zone itself — these don't bubble,
      so moving between icons, windows and buttons inside never flips it.
   2. A bounds check on every pointermove and scroll, so the state can't
      get stuck if the page scrolls under a stationary mouse.
   ───────────────────────────────────────────────────────────── */

let insideLaptop = false
const listeners = new Set<() => void>()

export function setInsideLaptop(next: boolean) {
  if (next === insideLaptop) return
  insideLaptop = next
  listeners.forEach((l) => l())
}

export function getInsideLaptop() {
  return insideLaptop
}

export function subscribeInsideLaptop(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useInsideLaptop() {
  return useSyncExternalStore(subscribeInsideLaptop, getInsideLaptop, () => false)
}

/** Bounds check against every laptop zone on the page. */
export function pointInLaptopZone(x: number, y: number) {
  for (const el of document.querySelectorAll('[data-cursor-zone="laptop"]')) {
    const r = el.getBoundingClientRect()
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return true
  }
  return false
}
