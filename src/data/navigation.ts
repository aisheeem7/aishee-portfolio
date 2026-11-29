export const sections = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'skills', label: 'Skills', index: '02' },
  { id: 'journey', label: 'Journey', index: '03' },
  { id: 'work', label: 'Work', index: '04' },
  { id: 'certifications', label: 'Certificates', index: '05' },
  { id: 'connect', label: 'Connect', index: '06' },
  { id: 'testimonials', label: 'Testimonials', index: '07' },
] as const

export type SectionId = (typeof sections)[number]['id']
