import { useRouterState, Link } from '@tanstack/react-router'

const SHOW_ON_PATHS = ['/about']

export default function Footer() {
  const router = useRouterState()
  const path = router.location.pathname

  const showFooter = SHOW_ON_PATHS.some((p) => path === p || path.startsWith(p + '/'))
  if (!showFooter) return null

  return (
    <footer className="pb-24 pt-10">
      <div className="page-wrap flex flex-col items-center gap-2 text-center text-caption text-ink-faint">
        <p className="m-0 text-body-sm text-ink-muted">Meet & Greet</p>
        <div className="flex items-center gap-3">
          <Link to="/terms" className="text-ink-faint no-underline transition hover:text-ink-muted">
            Terms
          </Link>
          <Link to="/privacy" className="text-ink-faint no-underline transition hover:text-ink-muted">
            Privacy
          </Link>
        </div>
        <p className="m-0 mb-2">&copy; 2026 Meet & Greet Inc.</p>
      </div>
    </footer>
  )
}
