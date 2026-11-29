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
    id: 'nirmalya-mandal',
    quote: TESTIMONIAL_PLACEHOLDER.quote,
    name: 'Nirmalya Mandal',
    linkedin: 'https://www.linkedin.com/in/nirmalya-mandal-9b2475313/',
    photo: '/teammates/nirmalya-mandal.webp',
    tint: 'lavender',
  },
  {
    id: 'debopriya-das',
    quote: TESTIMONIAL_PLACEHOLDER.quote,
    name: 'Debopriya Das',
    linkedin: 'https://www.linkedin.com/in/debopriya-das-828a52322/',
    photo: '/teammates/debopriya-das.webp',
    tint: 'butter',
  },
  {
    id: 'anmol-trivedi',
    quote: TESTIMONIAL_PLACEHOLDER.quote,
    name: 'Anmol Trivedi',
    linkedin: 'https://www.linkedin.com/in/anmol-trivedi-973891348/',
    photo: '/teammates/anmol-trivedi.webp',
    tint: 'blush',
  },
  {
    id: 'ashmita-dutta',
    quote: TESTIMONIAL_PLACEHOLDER.quote,
    name: 'Ashmita Dutta',
    linkedin: 'https://www.linkedin.com/in/ashmita-dutta-782b45320/',
    photo: '/teammates/ashmita-dutta.webp',
    tint: 'mint',
  },
  {
    id: 'adrija-tarafder',
    quote: TESTIMONIAL_PLACEHOLDER.quote,
    name: 'Adrija Tarafder',
    linkedin: 'https://www.linkedin.com/in/adrija-tarafder-0a7792333/',
    photo: '/teammates/adrija-tarafder.webp',
    tint: 'paper',
  },
]
