import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('mx-auto flex max-w-2xl flex-col items-center gap-4 text-center', className)}>
      <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">{eyebrow}</span>
      <h2 className="text-4xl leading-tight font-semibold text-balance md:text-5xl">{title}</h2>
      {description && <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>}
    </div>
  )
}
