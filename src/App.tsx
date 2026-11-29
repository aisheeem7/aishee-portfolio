import { MotionConfig } from 'motion/react'
import { Header } from './components/layout/Header'
import { Cursor } from './components/ui/Cursor'
import { LensCursor, supportsLens } from './components/ui/LensCursor'
import { Hero } from './sections/Hero'

import { Skills } from './sections/Skills'
import { Journey } from './sections/Journey'
import { Projects } from './sections/Projects'
import { Certifications } from './sections/Certifications'
import { Connect } from './sections/Connect'
import { Testimonials } from './sections/Testimonials'
import { Footer } from './components/layout/Footer'

// Chromium renders the magnifying lens; other browsers keep the lightweight ring cursor.
const lens = supportsLens()

export default function App() {
  return (
    // reducedMotion="user": transforms are dropped for users who ask for less motion; opacity fades remain.
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <Header />
        <main id="main">
          <Hero />
          <Skills />
          <Journey />
          <Projects />
          <Certifications />
          <Connect />
          <Testimonials />
        </main>
        <Footer />
        {lens ? <LensCursor /> : <Cursor />}
      </div>
    </MotionConfig>
  )
}
