'use client'

import { Check } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

const plans = [
  {
    name: 'Starter',
    monthly: 0,
    description: 'For builders exploring what’s possible.',
    cta: 'Start for free',
    features: ['2M tokens / month', 'All fast-tier models', 'Chat workspace', 'Community support'],
  },
  {
    name: 'Pro',
    monthly: 49,
    description: 'For teams shipping AI to production.',
    cta: 'Start 14-day trial',
    featured: true,
    features: [
      '150M tokens / month',
      'Every frontier model',
      'Intelligent routing & fallbacks',
      'Usage analytics & tracing',
      'Unlimited API keys',
    ],
  },
  {
    name: 'Enterprise',
    monthly: null,
    description: 'For organizations with scale and compliance needs.',
    cta: 'Talk to sales',
    features: ['Custom token volumes', 'SSO, SCIM & audit logs', 'Dedicated capacity', 'Zero data retention', '24/7 support & SLA'],
  },
]

export function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="pricing" className="scroll-mt-20 bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing that scales with you"
          description="Start free. Upgrade when you go to production. Pay provider rates with no markup on Enterprise."
        />

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-border bg-card p-1" role="group" aria-label="Billing period">
            {[
              { label: 'Monthly', value: false },
              { label: 'Annual', value: true },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                onClick={() => setAnnual(o.value)}
                aria-pressed={annual === o.value}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all',
                  annual === o.value ? 'bg-inverse text-inverse-foreground shadow' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {o.label}
                {o.value && <span className="rounded-full bg-highlight px-1.5 py-0.5 text-[10px] font-semibold text-highlight-foreground">-20%</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-3">
          {plans.map((plan) => {
            const price = plan.monthly === null ? null : annual ? Math.round(plan.monthly * 0.8) : plan.monthly
            return (
              <article
                key={plan.name}
                className={cn(
                  'relative flex flex-col gap-8 rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1',
                  plan.featured
                    ? 'bg-inverse text-inverse-foreground shadow-2xl shadow-primary/25 lg:-my-4 lg:py-12'
                    : 'border border-border bg-card',
                )}
              >
                {plan.featured && (
                  <span className="absolute top-6 right-6 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Most popular
                  </span>
                )}
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <p className={cn('text-sm', plan.featured ? 'opacity-70' : 'text-muted-foreground')}>{plan.description}</p>
                </div>
                <p className="flex items-baseline gap-1.5">
                  <span className="font-heading text-5xl font-semibold tracking-tight">
                    {price === null ? 'Custom' : `$${price}`}
                  </span>
                  {price !== null && (
                    <span className={cn('text-sm', plan.featured ? 'opacity-70' : 'text-muted-foreground')}>/ seat / mo</span>
                  )}
                </p>
                <Link
                  href={plan.monthly === null ? '#' : '/signup'}
                  className={cn(
                    'inline-flex h-11 items-center justify-center rounded-full text-sm font-medium transition-all',
                    plan.featured
                      ? 'bg-primary text-primary-foreground hover:brightness-110'
                      : 'border border-border hover:bg-accent',
                  )}
                >
                  {plan.cta}
                </Link>
                <ul className="flex flex-col gap-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span
                        className={cn(
                          'inline-flex size-5 shrink-0 items-center justify-center rounded-full',
                          plan.featured ? 'bg-highlight text-highlight-foreground' : 'bg-accent text-primary',
                        )}
                      >
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
