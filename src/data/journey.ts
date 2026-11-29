import type { JourneyChapter } from './types'

/**
 * Source: Aishee's CV (AisheeMukherjeeUpdatedCV) plus details she supplied directly.
 * Nothing here is inferred. The CV lists no internship dates, so none are shown.
 *
 * Cognifyz and Nayoda descriptions are Aishee's own wording, used verbatim.
 *
 * TODO(Aishee): add dates (`period`) for any entry once confirmed.
 */
export const journey: JourneyChapter[] = [
  {
    id: 'education',
    title: 'Education',
    tint: 'lavender',
    milestones: [
      {
        organisation: 'Amity University Kolkata',
        role: 'B.Tech, Computer Science and Engineering',
        kind: 'Education',
        icon: 'education',
        description:
          'Core training in algorithms, systems and software engineering — the base everything else is built on.',
      },
    ],
  },
  {
    id: 'internships',
    title: 'Internships',
    tint: 'mint',
    milestones: [
      {
        organisation: 'Infosys Springboard',
        role: 'Artificial Intelligence Intern',
        kind: 'Internship',
        icon: 'ai',
        description:
          'Worked on FocusGuard AI, a platform for human attention preservation and digital distraction intelligence. Built AI features to detect distractions, analyse focus patterns and generate attention insights.',
        tags: ['AI/ML', 'Computer vision'],
      },
      {
        organisation: 'Cognifyz Technologies',
        role: 'Machine Learning Intern',
        kind: 'Internship',
        icon: 'ml',
        description:
          'Worked on a restaurant recommendation system, applying machine learning concepts to analyse restaurant-related data and generate relevant recommendations.',
        tags: ['Recommendation Systems', 'Data Preprocessing', 'Model Evaluation'],
      },
      {
        organisation: 'Nayoda',
        role: 'Full Stack Developer Intern',
        kind: 'Internship',
        icon: 'fullstack',
        description:
          'Developed My Meal Prep, a full-stack meal planning platform featuring meal discovery, user ratings and comments, and calendar-based meal scheduling. Worked on building and integrating frontend and backend functionality.',
        tags: ['MongoDB', 'Express.js', 'React', 'Node.js'],
      },
    ],
  },
  {
    id: 'achievements',
    title: 'Achievements & Contributions',
    tint: 'butter',
    milestones: [
      {
        organisation: 'Smart India Hackathon',
        role: 'Three-time participant',
        kind: 'Hackathon',
        icon: 'trophy',
        highlight: 'Top 10 · internal college round',
      },
      {
        organisation: 'GirlScript Summer of Code',
        role: 'Open Source Contributor',
        kind: 'Open source',
        icon: 'open-source',
        period: '2026',
        description:
          'Contributed to multiple open-source projects by resolving issues, improving features and enhancing documentation through GitHub pull requests, working with maintainers through code reviews.',
        tags: ['Git', 'GitHub', 'Code reviews'],
      },
    ],
  },
]
