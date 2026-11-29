/**
 * Content model for the portfolio.
 *
 * Every piece of copy on the site lives in /src/data. Components only render it.
 * `draft: true` marks content that still needs verified details from Aishee —
 * in development a small "draft" tag is shown on those items so nothing
 * unverified ships unnoticed. Remove the flag once the entry is confirmed.
 */

export type Tint = 'lavender' | 'lilac' | 'butter' | 'blush' | 'mint' | 'paper'

export interface Profile {
  firstName: string
  lastName: string
  headline: string
  roles: string[]
  statement: string
  focusAreas: string[]
  currentFocus: { label: string; detail: string }
  /** Path inside /public, e.g. "/images/aishee.jpg". Leave empty to show the monogram placeholder. */
  portrait: string
  portraitCaption: string
  email: string
  links: { github: string; linkedin: string; resume: string }
  draft?: boolean
}

export type JourneyKind = 'Education' | 'Internship' | 'Open source' | 'Hackathon'

/** Marker icon on the journey rail (mapped to Lucide icons in sections/Journey.tsx). */
export type JourneyIcon = 'education' | 'ai' | 'ml' | 'fullstack' | 'trophy' | 'open-source'

export interface Milestone {
  organisation: string
  role: string
  kind: JourneyKind
  icon: JourneyIcon
  /** Omitted when no verified description exists. */
  description?: string
  /** Only fill when verified, e.g. "Jun – Aug 2025". Hidden when empty. */
  period?: string
  /** A short, accurate result shown as a badge, e.g. a ranking. */
  highlight?: string
  /** Skills or tools named in the CV for this entry. */
  tags?: string[]
  draft?: boolean
}

export interface JourneyChapter {
  id: string
  title: string
  /** Chapter colour: marks its rail markers and index swatch. */
  tint: Tint
  milestones: Milestone[]
}

/** How a project image is framed: 'cover' fills the card (screenshots, full-bleed diagrams); 'contain' centres a logo on a tint. */
export type ProjectImageFit = 'cover' | 'contain'

export interface Project {
  slug: string
  title: string
  description: string
  /** Technologies named in the repository (README, package.json or languages). */
  tags: string[]
  /** Path inside /public. */
  image: string
  imageAlt: string
  imageFit: ProjectImageFit
  /** Where the image came from, for honesty in code review. */
  imageSource: string
  repo: string
  demo?: string
  tint: Tint
}

export type CollabProgram = 'GSSoC' | 'SIH'

export interface Collaboration {
  slug: string
  program: CollabProgram
  /** e.g. "SIH 2026 · SIH26175" or "GSSoC 2026" */
  programDetail: string
  title: string
  /** What the project / programme is, or Aishee's own description. */
  summary: string
  /** Aishee's role on the team, shown as a highlighted block between the summary and her contributions. */
  role?: { title: string; detail: string }
  /**
   * Aishee's contribution, from her merged pull requests or her own words.
   * "Lead: text" renders the lead in bold. `[]` shows a "to be added" placeholder;
   * omit it when the summary already describes her work.
   */
  contribution?: string[]
  tags: string[]
  image: string
  imageAlt: string
  imageFit: ProjectImageFit
  /** Frame colour behind a contained image. */
  imageBackground?: string
  /** Padding around a contained image (default true). */
  imageInset?: boolean
}

export interface Certification {
  id: string
  title: string
  issuer: string
  /** Platform the certificate was issued through, when different from the issuer (e.g. Forage). */
  platform?: string
  /** Completion date exactly as printed on the certificate. */
  date: string
  /** The certificate itself, unaltered, in /public/certificates. */
  image: string
  imageAlt: string
}
