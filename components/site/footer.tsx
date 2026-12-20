import { ArrowRight, AtSign, Code2, Users } from 'lucide-react'
import Link from 'next/link'
import { Logo } from '@/components/logo'

const columns = [
  { title: 'Product', links: ['Platform', 'Models', 'Pricing', 'Changelog'] },
  { title: 'Developers', links: ['Documentation', 'API reference', 'SDKs', 'Status'] },
  { title: 'Company', links: ['About', 'Careers', 'Customers', 'Contact'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'DPA'] },
]

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-14 text-primary-foreground md:px-14 md:py-16">
          <div className="bg-grid absolute inset-0 opacity-15 [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex max-w-xl flex-col gap-3">
              <h2 className="text-3xl font-semibold text-balance md:text-4xl">Build on every model, starting today.</h2>
              <p className="leading-relaxed opacity-80">2 million free tokens. No credit card. Production-ready in minutes.</p>
            </div>
            <Link
              href="/signup"
              className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-inverse px-6 font-medium text-inverse-foreground transition-transform hover:-translate-y-0.5"
            >
              Get started
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              The control plane for production AI. Built in Berlin, San Francisco, and Montréal.
            </p>
            <div className="flex gap-2">
              {[
                { icon: AtSign, label: 'Arcline on X' },
                { icon: Code2, label: 'Arcline on GitHub' },
                { icon: Users, label: 'Arcline on LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h3 className="font-sans text-sm font-semibold tracking-normal">{col.title}</h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row md:items-center">
          <p>© 2026 Arcline Technologies GmbH. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  )
}
