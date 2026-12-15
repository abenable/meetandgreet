import { createFileRoute, Link } from '@tanstack/react-router'
import Logo from '#/components/Logo'
import { buttonClasses } from '#/components/ui'

export const Route = createFileRoute('/')({ component: LandingPage })

function LandingPage() {
  return (
    <main className="atmosphere relative flex min-h-[100dvh] flex-col overflow-hidden">
      <div className="page-wrap relative flex flex-1 flex-col px-4 pb-10 pt-[max(2.5rem,8vh)]">
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center text-left">
          <Logo className="brand-in mb-8 h-16 w-auto origin-left" />

          <h1
            className="brand-in max-w-[12ch] text-display tracking-tight text-ink sm:text-[3.25rem]"
            style={{ animationDelay: '70ms' }}
          >
            Meet & Greet
          </h1>

          <p
            className="rise-in mt-4 max-w-[22ch] text-lead text-ink-muted"
            style={{ animationDelay: '160ms' }}
          >
            Real people, in real rooms. Match where you already are.
          </p>

          <div
            className="rise-in mt-10 flex w-full flex-col gap-3"
            style={{ animationDelay: '260ms' }}
          >
            <Link to="/login" className={buttonClasses({ size: 'lg', block: true })}>
              Get started
            </Link>
            <Link
              to="/signup"
              className={buttonClasses({ variant: 'soft', size: 'lg', block: true })}
            >
              Create account
            </Link>
          </div>
        </div>

        <p
          className="rise-in mx-auto mt-10 max-w-sm text-center text-caption text-ink-faint"
          style={{ animationDelay: '360ms' }}
        >
          By continuing, you agree to our{' '}
          <Link to="/terms" className="underline underline-offset-2">
            Terms
          </Link>{' '}
          and{' '}
          <Link to="/privacy" className="underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  )
}
