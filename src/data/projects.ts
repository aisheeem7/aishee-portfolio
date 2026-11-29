import type { Collaboration, Project } from './types'

/**
 * Verified against https://github.com/aisheeem7 (READMEs, package.json, languages, merged PRs).
 * Descriptions for FocusGuard AI, ASL Alphabet Detection and My Meal Prep are Aishee's wording;
 * Nova's comes from its README. Images are real screenshots of the live/built apps or repo assets,
 * except ASL (no assets in the repo), which uses a diagram of the MediaPipe hand landmarks it uses.
 */
export const projects: Project[] = [
  {
    slug: 'focusguard-ai',
    title: 'FocusGuard AI',
    description:
      'AI-powered productivity platform that monitors digital activity, identifies productive and distracting behaviour, and provides progress insights and recommendations.',
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'Chrome Extension'],
    image: '/projects/focusguard-ai.webp',
    imageAlt: 'FocusGuard AI landing page: "Welcome! Are you ready to be focused?"',
    imageFit: 'cover',
    imageSource: 'Screenshot of the live app',
    repo: 'https://github.com/aisheeem7/focusguard-ai',
    demo: 'https://focusguard-ai-y4tt.onrender.com',
    tint: 'lavender',
  },
  {
    slug: 'asl-alphabet-detection',
    title: 'ASL Alphabet Detection',
    description:
      'A computer vision project that detects American Sign Language alphabet gestures using machine learning and image processing.',
    tags: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe'],
    image: '/projects/asl-hand-landmarks.svg',
    imageAlt: 'Diagram of the 21 MediaPipe hand landmarks used by the pose-based model',
    imageFit: 'cover',
    imageSource: 'Diagram (the repository has no images)',
    repo: 'https://github.com/aisheeem7/ASL-alphabet-detection',
    tint: 'lilac',
  },
  {
    slug: 'my-meal-prep',
    title: 'My Meal Prep',
    description:
      'A full-stack meal planning platform featuring meal discovery, user ratings and comments, and calendar-based meal scheduling.',
    tags: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    image: '/projects/my-meal-prep.webp',
    imageAlt: 'My Meal Prep home page: "Cook beautifully, plan effortlessly."',
    imageFit: 'cover',
    imageSource: 'Screenshot of the live app',
    repo: 'https://github.com/aisheeem7/my-meal-prep',
    demo: 'https://my-meal-prep-kohl.vercel.app',
    tint: 'butter',
  },
  {
    slug: 'virtual-assistant-nova',
    title: 'Virtual Chatbot Nova',
    description:
      'A conversational AI assistant with voice input, speech output, live web search, and persistent chat history.',
    tags: ['React', 'Vite', 'Gemini API', 'Web Speech API'],
    image: '/projects/virtual-assistant-nova.webp',
    imageAlt: 'NOVA chatbot interface with chat history sidebar and message box',
    imageFit: 'cover',
    imageSource: 'Screenshot of the app built from the repository',
    repo: 'https://github.com/aisheeem7/virtual-assistant-nova',
    tint: 'mint',
  },
]

/**
 * Order is deliberate: DepthWizard, TRISETU, GSSoC. No repository or GitHub links here, by request:
 * this subsection is about the projects, Aishee's contributions and skills.
 * - DepthWizard: role and contributions are Aishee's own wording, deliberately collaborative
 *   ("co-owned", "contributed to"). Model training, depth estimation and calibration belong to
 *   other team roles and are not attributed to her; the viewer is described, not as a product.
 * - TRISETU: role and contribution lines come only from her merged pull requests (frontend work).
 * - GSSoC: Aishee's own description, not tied to any single project. Visual is her
 *   GSSoC 2026 certificate, rendered unaltered from the PDF she supplied.
 */
export const collaborations: Collaboration[] = [
  {
    slug: 'depthwizard',
    program: 'SIH',
    programDetail: 'SIH26175 · ISRO problem statement',
    title: 'DepthWizard',
    summary:
      'Turns single overhead satellite or aerial images into Digital Surface Models (DSMs) and explorable 3D visualisations using AI-based monocular depth estimation.',
    role: {
      title: '3D/Graphics co-owner',
      detail:
        'Co-owned the 3D/Graphics implementation with a fellow teammate, focusing on 3D meshes, performance optimisation and the viewer experience.',
    },
    contribution: [
      '3D mesh generation: Contributed to converting generated surface-height data into textured 3D meshes using the original RGB imagery.',
      'Performance optimisation: Worked on Level of Detail (LOD) mesh simplification to reduce 3D model size while preserving its overall shape.',
      '3D viewer: Contributed to the Three.js-based 3D viewer and testing the loading of generated 3D models.',
    ],
    tags: ['3D Graphics', 'Mesh Generation', 'Three.js', 'LOD Optimization'],
    image: '/projects/depthwizard.webp',
    imageAlt: 'DepthWizard 3D viewer showing a terrain surface generated from an aerial image',
    imageFit: 'contain',
    // Matches the screenshot's own navy edges, so the full, uncropped image sits seamlessly.
    imageBackground: '#10151f',
    imageInset: false,
  },
  {
    slug: 'trisetu',
    program: 'SIH',
    programDetail: 'Team Luminex03 · PS 26239',
    title: 'TRISETU',
    summary:
      'AI-enabled scholarship and fellowship verification for Scheduled Tribes, built for Smart India Hackathon problem statement 26239.',
    // Role and contributions are drawn only from Aishee's merged pull requests, which are all frontend work.
    role: {
      title: 'Frontend contributor',
      detail:
        'Worked on the TRISETU frontend, building the student and admin experiences and connecting them to the team’s backend APIs.',
    },
    contribution: [
      'Student & admin flows: Built the student and admin application flows in the frontend.',
      'Review pipeline: Completed the admin review flow and the end-to-end student pipeline.',
      'Multilingual interface: Built the government-style frontend with multilingual support.',
      'API integration: Connected the frontend to the team’s API contracts.',
    ],
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'Supabase'],
    image: '/projects/trisetu-logo.webp',
    imageAlt: 'TRISETU logo',
    imageFit: 'contain',
  },
  {
    slug: 'gssoc',
    program: 'GSSoC',
    programDetail: 'GSSoC 2026',
    title: 'GirlScript Summer of Code',
    summary:
      'Contributed to multiple open-source projects, collaborating with developers on UI improvements, layout refinements, bug identification, and overall project enhancements. Gained hands-on experience working with collaborative repositories and contributing to community-driven development.',
    tags: ['Open source', 'Git', 'Code reviews'],
    image: '/projects/gssoc-certificate.webp',
    imageAlt: 'GirlScript Summer of Code 2026 Certificate of Participation awarded to Aishee Mukherjee',
    imageFit: 'contain',
    // A soft lavender mat so the white certificate's own edges read clearly.
    imageBackground: '#efeaf8',
  },
]
