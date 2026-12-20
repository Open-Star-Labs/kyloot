import { ArrowRight, Gauge, ShieldCheck, Zap } from 'lucide-react'
import Link from 'next/link'
import { NeuralOrb } from './neural-orb'

const providers = ['Anthropic', 'OpenAI', 'Google', 'Mistral', 'DeepSeek']

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-12 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-20 lg:pb-28">
        <div className="flex flex-col items-start gap-7">
          <Link
            href="#models"
            className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pr-3 pl-1 text-sm text-muted-foreground shadow-sm transition-colors hover:text-foreground"
          >
            <span className="rounded-full bg-highlight px-2 py-0.5 text-xs font-semibold text-highlight-foreground">
              New
            </span>
            Claude Sonnet 5.5 and GPT-5.2 now live
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>

          <h1
            className="animate-fade-up text-5xl leading-[1.02] font-semibold text-balance sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '80ms' }}
          >
            Every frontier model. <span className="text-gradient">One quiet control plane.</span>
          </h1>

          <p
            className="animate-fade-up max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground"
            style={{ animationDelay: '160ms' }}
          >
            Arcline unifies the world&apos;s leading AI models behind a single API and workspace — with intelligent
            routing, real-time observability, and enterprise security your team doesn&apos;t have to build.
          </p>

          <div className="animate-fade-up flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
            <Link
              href="/signup"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-base font-medium text-primary-foreground shadow-[0_10px_30px_-10px] shadow-primary/60 transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px] hover:shadow-primary/70"
            >
              Get started free
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex h-12 items-center rounded-full border border-border bg-card px-6 text-base font-medium transition-colors hover:bg-accent"
            >
              Explore the console
            </Link>
          </div>

          <dl
            className="animate-fade-up mt-2 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground"
            style={{ animationDelay: '320ms' }}
          >
            <div className="flex items-center gap-2">
              <Zap className="size-4 text-highlight" aria-hidden="true" />
              <dt className="sr-only">Latency</dt>
              <dd>Sub-200ms routing</dd>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              <dt className="sr-only">Compliance</dt>
              <dd>SOC 2 Type II</dd>
            </div>
            <div className="flex items-center gap-2">
              <Gauge className="size-4 text-primary" aria-hidden="true" />
              <dt className="sr-only">Uptime</dt>
              <dd>99.99% uptime SLA</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          <NeuralOrb className="animate-fade-up" />

          <div
            className="animate-float absolute top-[14%] left-0 hidden rounded-2xl border border-border bg-card/85 p-3 shadow-xl shadow-primary/10 backdrop-blur-md sm:block"
            aria-hidden="true"
          >
            <p className="text-xs text-muted-foreground">Routed to</p>
            <p className="font-mono text-sm font-medium">claude-sonnet-5.5</p>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-highlight" />
              142 tok/s · 184ms
            </div>
          </div>

          <div
            className="animate-float absolute right-0 bottom-[16%] hidden w-52 rounded-2xl border border-border bg-card/85 p-3 shadow-xl shadow-primary/10 backdrop-blur-md sm:block"
            style={{ animationDelay: '-3s' }}
            aria-hidden="true"
          >
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Cost saved this month</span>
              <span className="font-medium text-primary">-38%</span>
            </div>
            <div className="mt-2.5 flex h-8 items-end gap-1">
              {[40, 55, 35, 70, 50, 85, 62, 92].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-primary/80" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <p className="text-center text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          One API for models from
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {providers.map((p) => (
            <li key={p} className="font-heading text-xl font-semibold text-foreground/40 transition-colors hover:text-foreground">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
