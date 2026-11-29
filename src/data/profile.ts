import type { Profile } from './types'

export const profile: Profile = {
  firstName: 'Aishee',
  lastName: 'Mukherjee',
  headline: 'Software engineer in the making, with a designer’s eye.',
  /** Cycled by the typewriter under the hero subtitle. */
  roles: ['Full Stack Web Developer', 'Open Source Contributor', 'AI/ML Enthusiast', 'B.Tech CSE Student'],
  statement:
    'Hey! I’m Aishee, a final-year B.Tech CSE student. I work across AI/ML and full-stack web development, and I contribute to open source. I’m an aspiring software engineer, currently open to internships and freelance work.',
  focusAreas: ['Full-stack web', 'AI & machine learning', 'Interface design'],
  currentFocus: {
    label: 'Currently',
    detail: 'Open to work and looking for internships',
  },
  portrait: '/images/aishee.jpg',
  portraitCaption: 'hi this is me ^^',
  email: 'aisheeur7@gmail.com',
  links: {
    github: 'https://github.com/aisheeem7',
    linkedin: 'https://www.linkedin.com/in/aisheem/',
    resume: '/resume.pdf', // Aishee's CV, in /public/resume.pdf
  },
}
