import type { Certification } from './types'

/**
 * Aishee's certificates, in display order. Titles, issuers and dates are exactly as printed on
 * each certificate. Images are her originals; the only edit was trimming the black PDF-viewer
 * frame from the Deloitte and Accenture screenshots (no certificate content touched).
 */
export const certifications: Certification[] = [
  {
    id: 'infosys-ai',
    title: 'Artificial Intelligence',
    issuer: 'Infosys Springboard',
    date: 'May 3, 2026',
    image: '/certificates/infosys-artificial-intelligence.webp',
    imageAlt: 'Infosys Springboard course completion certificate for Artificial Intelligence, awarded to Aishee Mukherjee',
  },
  {
    id: 'infosys-cv',
    title: 'Computer Vision 101',
    issuer: 'Infosys Springboard',
    date: 'April 24, 2026',
    image: '/certificates/infosys-computer-vision-101.webp',
    imageAlt: 'Infosys Springboard course completion certificate for Computer Vision 101, awarded to Aishee Mukherjee',
  },
  {
    id: 'infosys-dl',
    title: 'Deep Learning for Developers',
    issuer: 'Infosys Springboard',
    date: 'May 2, 2026',
    image: '/certificates/infosys-deep-learning-for-developers.webp',
    imageAlt: 'Infosys Springboard course completion certificate for Deep Learning for Developers, awarded to Aishee Mukherjee',
  },
  {
    id: 'accenture-se',
    title: 'Software Engineering Job Simulation',
    issuer: 'Accenture',
    platform: 'Forage',
    date: 'June 15, 2025',
    image: '/certificates/accenture-software-engineering-job-simulation.webp',
    imageAlt: 'Accenture Software Engineering Job Simulation certificate of completion on Forage, awarded to Aishee Mukherjee',
  },
  {
    id: 'deloitte-cyber',
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte',
    platform: 'Forage',
    date: 'June 8, 2025',
    image: '/certificates/deloitte-cyber-job-simulation.webp',
    imageAlt: 'Deloitte Cyber Job Simulation certificate of completion on Forage, awarded to Aishee Mukherjee',
  },
]
