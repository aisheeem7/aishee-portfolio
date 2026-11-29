/**
 * Skills section content. Sourced from Aishee's own skill list.
 * `icon` keys map to the registry in components/ui/TechIcon.tsx; omit it for
 * concepts (no logo is better than a made-up one).
 */

export interface SkillItem {
  name: string
  icon?: string
}

export interface SkillApp {
  id: string
  /** App name on the desktop and in the window title bar. */
  title: string
  /** Label under the desktop icon when the laptop is phone-sized. */
  shortTitle: string
  /** Official app logo, served from /public/icons/apps/<appIcon>.svg (devicon, MIT). */
  appIcon: 'windows11' | 'vscode' | 'google-colab' | 'jupyter'
  tint: 'lavender' | 'butter' | 'blush' | 'mint'
  items: SkillItem[]
}

export const skillsIntro =
  'A collection of the languages, tools, libraries, and frameworks I use in my everyday work.'

export const languages: SkillItem[] = [
  { name: 'Java', icon: 'java' },
  { name: 'Python', icon: 'python' },
  { name: 'C', icon: 'c' },
  { name: 'C++', icon: 'cpp' },
  { name: 'HTML', icon: 'html' },
  { name: 'CSS', icon: 'css' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'TypeScript', icon: 'typescript' },
]

/** The four desktop apps on the laptop, in desktop order. */
export const skillApps: SkillApp[] = [
  {
    id: 'core',
    title: 'Core Computer Science',
    shortTitle: 'Core CS',
    appIcon: 'windows11',
    tint: 'butter',
    items: [
      { name: 'Data Structures and Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Computer Networks' },
      { name: 'Database Management Systems' },
      { name: 'Operating Systems' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    shortTitle: 'Web Dev',
    appIcon: 'vscode',
    tint: 'blush',
    items: [
      { name: 'MERN Stack', icon: 'mern' },
      { name: 'REST APIs' },
      { name: 'Authentication' },
      { name: 'Authorization' },
      { name: 'Responsive Web Design' },
      { name: 'API Integration' },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    shortTitle: 'AI & ML',
    appIcon: 'google-colab',
    tint: 'lavender',
    items: [
      { name: 'Machine Learning Fundamentals' },
      { name: 'Data Preprocessing' },
      { name: 'Model Training' },
      { name: 'Model Evaluation' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'OpenCV', icon: 'opencv' },
      { name: 'MediaPipe', icon: 'mediapipe' },
    ],
  },
  {
    id: 'data',
    title: 'Data Analysis',
    shortTitle: 'Data Analysis',
    appIcon: 'jupyter',
    tint: 'mint',
    items: [
      { name: 'NumPy', icon: 'numpy' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'Matplotlib' },
      { name: 'Data Processing' },
      { name: 'Data Visualization' },
    ],
  },
]

/** Wallpaper supplied by Aishee — shown unmodified on the laptop screen (16:9). */
export const desktopWallpaper = '/images/desktop-wallpaper.webp'

/** Technologies used in projects — shown as the second, slower marquee. */
export const projectTech: SkillItem[] = [
  { name: 'TensorFlow', icon: 'tensorflow' },
  { name: 'OpenCV', icon: 'opencv' },
  { name: 'MediaPipe', icon: 'mediapipe' },
  { name: 'Supabase', icon: 'supabase' },
]

export const softSkills = {
  strengths: ['Leadership', 'Teamwork & Collaboration', 'Fast Learner', 'Analytical Thinking'],
  languagesSpoken: ['English', 'Bengali', 'Hindi'],
}
