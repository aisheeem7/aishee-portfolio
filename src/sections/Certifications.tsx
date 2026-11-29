import { motion } from 'motion/react'
import { certifications } from '../data/certifications'
import type { Certification } from '../data/types'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Reveal } from '../components/ui/Reveal'
import { ease, inView } from '../lib/motion'

/**
 * One certificate, shown whole: the original image sits on a butter mat at a fixed
 * A-series frame (√2 : 1) with object-contain, so nothing is cropped or stretched.
 * Clicking opens the full-size certificate.
 */
function CertificateCard({ cert, index }: { cert: Certification; index: number }) {
  return (
    <motion.li
      className="group w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.75rem)]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.7, ease, delay: (index % 3) * 0.08 }}
    >
      <a
        href={cert.image}
        target="_blank"
        rel="noreferrer"
        data-cursor="View"
        aria-label={`View the ${cert.title} certificate full size`}
        className="block bg-butter p-3 transition-transform duration-500 ease-[var(--ease-soft)] group-hover:-translate-y-1 group-hover:-rotate-1 sm:p-4"
      >
        <div className="aspect-[1.414/1] overflow-hidden bg-paper shadow-[var(--shadow-sheet)]">
          <img
            src={cert.image}
            alt={cert.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>
      </a>

      <div className="mt-4">
        <p className="label">
          {cert.issuer}
          {cert.platform && <span className="text-ink-soft/70"> · {cert.platform}</span>}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug">{cert.title}</h3>
        <p className="mt-0.5 text-sm text-ink-soft">{cert.date}</p>
      </div>
    </motion.li>
  )
}

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certs-title"
      className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32"
    >
      <SectionHeader id="certs-title" title={[{ text: 'Certifications' }]} className="mb-14 md:mb-16" />

      <ul className="flex flex-wrap justify-center gap-x-8 gap-y-14 lg:gap-x-[2.625rem]">
        {certifications.map((c, i) => (
          <CertificateCard key={c.id} cert={c} index={i} />
        ))}
      </ul>

      {/* Understated close: there are more certificates than shown. */}
      <Reveal className="mt-16 text-center md:mt-20">
        <p className="display text-[clamp(1.5rem,2.4vw,2rem)] italic text-ink-soft">and many more…</p>
      </Reveal>
    </section>
  )
}
