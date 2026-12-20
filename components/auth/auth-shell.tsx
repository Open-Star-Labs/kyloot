import { Logo } from '@/components/logo'
import { NeuralOrb } from '@/components/site/neural-orb'
import { ThemeToggle } from '@/components/theme-toggle'

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <div className="auth-page grid min-h-dvh lg:grid-cols-2">
      <div className="auth-page__main flex flex-col px-6 py-6 md:px-12">
        <div className="auth-page__header flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>
        <main className="auth-page__content mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-8 py-12">
          <div className="auth-page__intro animate-fade-up flex flex-col gap-2">
            <h1 className="auth-page__title text-3xl font-semibold text-balance">{title}</h1>
            <p className="auth-page__subtitle leading-relaxed text-muted-foreground">{subtitle}</p>
          </div>
          <div className="auth-page__form animate-fade-up" style={{ animationDelay: '80ms' }}>
            {children}
          </div>
        </main>
      </div>

      <aside className="auth-page__aside relative hidden flex-col justify-between overflow-hidden bg-brand-navy p-12 text-white lg:flex">
        <div className="auth-page__grid bg-grid absolute inset-0 opacity-[0.07]" aria-hidden="true" />
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <NeuralOrb />
        </div>
        <figure className="auth-page__quote relative flex max-w-md flex-col gap-5">
          <blockquote className="font-heading text-2xl leading-snug font-medium text-balance">
            “We replaced four provider integrations with Arcline in an afternoon. Our p95 latency dropped by a third.”
          </blockquote>
          <figcaption className="text-sm text-white/60">
            Priya Raman · Head of Platform, Lumen Health
          </figcaption>
        </figure>
      </aside>
    </div>
  )
}
