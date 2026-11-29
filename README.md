# Aishee Mukherjee — Portfolio

A personal portfolio for **Aishee Mukherjee**, a final-year B.Tech Computer Science and Engineering student and aspiring software engineer working across full-stack web development, AI/ML and interface design.

The site is a single-page, editorial-style experience with a soft pastel palette, expressive typography and carefully paced motion, built to be as considered as the projects it presents.

## Sections

| Section | What it shows |
| --- | --- |
| **About** | Oversized editorial name, a typewriter that cycles through roles, portrait, current focus and a résumé download |
| **Skills** | A languages marquee, an interactive laptop whose desktop apps open windows of technical skills (with an automatic first-visit demo), and a professional-strengths feature with a handwritten language note |
| **Journey** | A scroll-linked timeline of education, internships and achievements |
| **Projects** | Four featured projects with real screenshots, plus a *Collaborative Work* subsection for hackathon and open-source work |
| **Certifications** | Original certificate images in a curated grid |
| **Connect** | Email, LinkedIn, GitHub and résumé |
| **Testimonials** | A continuously flowing row of teammate testimonials |

## Features

- **Editorial design system:** Instrument Serif, Manrope and JetBrains Mono, with lavender, butter, blush and mint tints on a warm cream ground.
- **Custom cursor:** a magnifying-glass lens that magnifies the live page (Chromium browsers), handing over to a desktop arrow inside the laptop.
- **Interactive laptop:** CSS-built laptop with 3D keyboard deck, desktop icons, draggable / minimisable / maximisable app windows and a one-time guided demo.
- **Motion throughout:** scroll-triggered reveals, masked headline reveals, seamless marquees, a pencil that writes on a note, and a typewriter role line, all built with Motion for React.
- **Accessible by default:** semantic sections, keyboard navigation, visible focus states, meaningful alt text, and full `prefers-reduced-motion` support (animations are replaced with static layouts).
- **Responsive:** layouts adapt for desktop, tablet and mobile; custom cursors are disabled on touch devices.
- **Content-driven:** all copy and data live in `src/data`, separate from presentation.

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 7](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion for React](https://motion.dev)
- [Lucide](https://lucide.dev) and [Simple Icons](https://simpleicons.org) for icons
- [Fontsource](https://fontsource.org) for self-hosted fonts

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) **20.19 or newer** (required by Vite 7)
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/aisheeem7/aishee-portfolio.git
cd aishee-portfolio
npm install
```

### Run locally

```bash
npm run dev
```

Then open <http://localhost:5173> in your browser.

### Other commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Run the TypeScript compiler only |

## Project structure

```
├── public/              Static assets served as-is
│   ├── certificates/    Certificate images
│   ├── icons/apps/      App logos used on the laptop desktop (devicon, MIT)
│   ├── images/          Portrait and laptop wallpaper
│   ├── projects/        Project screenshots and visuals
│   ├── teammates/       Teammate portraits
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── layout/      Header and footer
│   │   ├── skills/      Laptop, desktop OS and handwritten note
│   │   └── ui/          Shared UI: reveals, marquee, cursors, icons, typewriter
│   ├── data/            All site content (profile, skills, journey, projects, certifications, testimonials)
│   ├── hooks/           Active-section tracking, pointer detection
│   ├── lib/             Shared motion settings and cursor state
│   ├── sections/        One component per page section
│   ├── App.tsx
│   ├── index.css        Design tokens and global styles
│   └── main.tsx
├── index.html           Page shell and SEO metadata
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Editing content

Text, links and images are defined in `src/data/`, so most updates need no component changes:

- `profile.ts`: name, headline, roles, contact links
- `skills.ts`: languages, laptop apps and soft skills
- `journey.ts`: education, internships and achievements
- `projects.ts`: projects and collaborative work
- `certifications.ts`: certificates
- `testimonials.ts`: teammate testimonials

## Credits

- App logos on the laptop desktop come from [devicon](https://github.com/devicons/devicon) (MIT licence). All logos are trademarks of their respective owners.
- Technology icons from [Simple Icons](https://simpleicons.org) (CC0).

---

Designed and built by **Aishee Mukherjee** · [LinkedIn](https://www.linkedin.com/in/aisheem/) · [GitHub](https://github.com/aisheeem7)
