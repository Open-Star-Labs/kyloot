import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-block size-7 shrink-0 overflow-hidden rounded-lg bg-white', className)}>
      <Image
        src="/brand/kylot-horizontal-color-2048.png"
        alt=""
        fill
        sizes="28px"
        className="object-cover object-left"
      />
    </span>
  )
}

export function Logo({ className, href = '/' }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      aria-label="Kyloot home"
      className={cn('inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-white p-1', className)}
    >
      <LogoMark className="size-7" />
    </Link>
  )
}
