/**
 * Teammate testimonials — real words from real teammates only. Order is deliberate.
 *
 * TODO(Aishee):
 * - Replace each `quote` placeholder with the teammate's own words.
 * - Photos are the ones Aishee supplied, mapped strictly by her upload order, square-cropped to the
 *   face. An empty `photo` falls back to an initials placeholder — never someone else's picture.
 * - `role` is optional (e.g. "Teammate, DepthWizard").
 */
export interface Testimonial {
  id: string
  /** The teammate's own words. */
  quote: string
  name: string
  /** Role or project association — optional. */
  role?: string
  /** Full LinkedIn profile URL. */
  linkedin: string
  /** Path inside /public, e.g. "/teammates/nirmalya-mandal.webp". Empty shows an initials placeholder. */
  photo: string
  tint: 'lavender' | 'blush' | 'butter' | 'mint' | 'paper'
}

export const TESTIMONIAL_PLACEHOLDER = {
  quote: '[Testimonial coming soon]',
  name: '[Name]',
  role: '[Role or project]',
  linkedin: '[LinkedIn profile]',
} as const

export const testimonials: Testimonial[] = [
  {
    id: 'anmol-trivedi',
    quote:
      'Working alongside her, I have come to appreciate her diligence, responsiveness, natural flair for creativity, strong technical proficiency, and remarkable ability to adapt to new challenges.',
    name: 'Anmol Trivedi',
    linkedin: 'https://www.linkedin.com/in/anmol-trivedi-973891348/',
    photo: '/teammates/anmol-trivedi.webp',
    tint: 'blush',
  },
  {
    id: 'debopriya-das',
    quote:
      'She is a supportive and reliable team member who works well with others. As a working professional, she is committed to her work and delivers quality work within the specified deadline.',
    name: 'Debopriya Das',
    linkedin: 'https://www.linkedin.com/in/debopriya-das-828a52322/',
    photo: '/teammates/debopriya-das.webp',
    tint: 'butter',
  },
  {
    id: 'adrija-tarafder',
    quote:
      'She is a great leader and helped out when the project was at critical points and i felt uncertain. Always patient but very stern when it is needed.',
    name: 'Adrija Tarafder',
    linkedin: 'https://www.linkedin.com/in/adrija-tarafder-0a7792333/',
    photo: '/teammates/adrija-tarafder.webp',
    tint: 'paper',
  },
]
