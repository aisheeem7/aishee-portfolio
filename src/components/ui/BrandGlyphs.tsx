import { siGithub } from 'simple-icons'

export function GithubGlyph({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={siGithub.path} />
    </svg>
  )
}

/** Simple-icons no longer ships the LinkedIn mark; this is a neutral "in" glyph. */
export function LinkedinGlyph({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M3 3h18v18H3zM6.5 9.5V18h2.6V9.5zm1.3-4.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM10.8 9.5V18h2.6v-4.4c0-1.2.4-2.1 1.6-2.1s1.4 1 1.4 2.2V18H19v-4.9c0-2.5-1.3-3.8-3.2-3.8-1.3 0-2.1.6-2.4 1.2V9.5z" fillRule="evenodd" />
    </svg>
  )
}
