/**
 * Development-only marker for content that still needs verified details.
 * Never rendered in production builds.
 */
export function DraftTag({ show, className = '' }: { show?: boolean; className?: string }) {
  if (!import.meta.env.DEV || !show) return null
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-dashed border-iris/60 bg-paper/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-iris ${className}`}
      title="Draft content — replace with verified details in /src/data"
    >
      draft
    </span>
  )
}
