import type { ReactNode } from 'react'
import { setInsideLaptop } from '../../lib/cursorZone'

/* ─────────────────────────────────────────────────────────────
   A laptop built from real elements, not an image.

   Everything is sized in `cqw` (percent of the laptop's own width via
   container queries), so the whole object scales as one piece from a
   phone to a large desktop without breakpoints.

   - Lid: dark bezel + 16:9 screen (the screen content is passed in as children).
   - Deck: a flat keyboard plate rotated back in 3D, so its far edge meets the
     hinge at the lid's width and its near edge widens toward the viewer.
   ───────────────────────────────────────────────────────────── */

/** Key widths (in units) per row, modelled on a standard laptop layout. */
const ROWS: number[][] = [
  [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4], // function row (rendered shorter)
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6],
  [1.6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1.9, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.7],
  [2.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.2],
  [1, 1, 1, 1.25, 5.2, 1.25, 1, 2.6], // last slot = arrow cluster
]

function Key({ grow, short }: { grow: number; short?: boolean }) {
  return <span className={`laptop-key ${short ? 'laptop-key--short' : ''}`} style={{ flexGrow: grow }} />
}

function ArrowCluster({ grow }: { grow: number }) {
  return (
    <span className="flex flex-col justify-end gap-[0.28cqw]" style={{ flexGrow: grow, flexBasis: 0 }}>
      <span className="flex justify-center">
        <span className="laptop-key laptop-key--half w-1/3" />
      </span>
      <span className="flex gap-[0.28cqw]">
        <span className="laptop-key laptop-key--half flex-1" />
        <span className="laptop-key laptop-key--half flex-1" />
        <span className="laptop-key laptop-key--half flex-1" />
      </span>
    </span>
  )
}

function Keyboard() {
  return (
    <div className="flex flex-col gap-[0.42cqw]" aria-hidden>
      {ROWS.map((row, r) => (
        <div key={r} className="flex gap-[0.42cqw]">
          {row.map((w, k) =>
            r === ROWS.length - 1 && k === row.length - 1 ? (
              <ArrowCluster key={k} grow={w} />
            ) : (
              <Key key={k} grow={w} short={r === 0} />
            ),
          )}
        </div>
      ))}
    </div>
  )
}

export function Laptop({ children, label }: { children: ReactNode; label: string }) {
  return (
    <figure className="laptop @container relative mx-auto w-full max-w-[940px] md:w-[92%]" aria-label={label}>
      {/* Lid — screen + bezel form one cursor zone: page cursors switch off, desktop arrow on. */}
      <div
        data-cursor-zone="laptop"
        onPointerEnter={(e) => e.pointerType !== 'touch' && setInsideLaptop(true)}
        onPointerLeave={() => setInsideLaptop(false)}
        className="laptop-lid relative mx-auto w-[84%] rounded-t-[2cqw] rounded-b-[0.5cqw] p-[1.3cqw] pb-[1.9cqw]"
      >
        <span aria-hidden className="absolute left-1/2 top-[0.5cqw] size-[0.42cqw] -translate-x-1/2 rounded-full bg-[#3b3842]" />
        <div className="relative aspect-video overflow-hidden rounded-[0.45cqw] bg-ink">{children}</div>
      </div>

      {/* Hinge */}
      <div aria-hidden className="laptop-hinge mx-auto h-[0.9cqw] w-[80%] rounded-b-[0.6cqw]" />

      {/* Deck — rotated back in 3D. Negative margin reclaims the height the rotation frees up. */}
      <div aria-hidden className="relative -mt-[0.2cqw] mb-[-25.5cqw] [perspective:260cqw]">
        <div className="laptop-deck mx-auto w-[84%] origin-top rounded-[1.4cqw] px-[4.5%] pb-[3%] pt-[3.5%] [transform:rotateX(62deg)]">
          <Keyboard />
          <div className="laptop-trackpad mx-auto mt-[3.2%] aspect-[16/9.5] w-[36%] rounded-[1.1cqw]" />
        </div>
      </div>

      {/* Front lip + contact shadow */}
      <div aria-hidden className="laptop-lip relative mx-auto h-[1.1cqw] w-[100%] rounded-b-[1.2cqw]">
        <span className="absolute left-1/2 top-0 h-[0.45cqw] w-[13%] -translate-x-1/2 rounded-b-[0.6cqw] bg-black/10" />
      </div>
      <div aria-hidden className="laptop-shadow mx-auto mt-[0.4cqw] h-[2.6cqw] w-[92%]" />
    </figure>
  )
}
