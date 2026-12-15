import { createFileRoute, Link } from '@tanstack/react-router'
import Logo from '../components/Logo'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <main className="atmosphere min-h-[70vh]">
      <div className="page-wrap mx-auto max-w-lg px-4 py-10 pb-nav md:py-14">
        <Logo className="mb-8 h-12 w-auto" />
        <h1 className="text-display text-ink">Meet & Greet</h1>
        <p className="mt-4 max-w-[34ch] text-lead text-ink-muted">
          A quieter way to meet people who are already in the same place as you.
        </p>

        <div className="mt-10 space-y-6 text-body text-ink-soft">
          <p>
            Discovery starts with context — an event, a room, a shared night out —
            not an endless feed of strangers. Swipe when it feels right, match when
            it is mutual, and talk without the noise.
          </p>
          <p>
            Safety stays close: report, block, and verify so the room stays real.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-ink-muted">
          <Link to="/safety" className="underline underline-offset-2 hover:text-ink">
            Safety
          </Link>
          <Link to="/terms" className="underline underline-offset-2 hover:text-ink">
            Terms
          </Link>
          <Link to="/privacy" className="underline underline-offset-2 hover:text-ink">
            Privacy
          </Link>
        </div>
      </div>
    </main>
  )
}
