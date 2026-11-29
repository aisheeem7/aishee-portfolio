import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'

/** Site footer — sits after the testimonials, in the same ink as Connect. */
export function Footer() {
  return (
    <footer className="bg-ink text-lavender/60">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-5 px-5 py-10 text-sm md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
        </p>
        <p className="text-[15px] text-cream md:text-center">୨ৎ made with ♡ by ash ୨ৎ</p>
        <a href="#about" className="inline-flex items-center gap-2 text-lavender hover:text-cream">
          Back to top <ArrowUp className="size-4" />
        </a>
      </div>
    </footer>
  )
}
