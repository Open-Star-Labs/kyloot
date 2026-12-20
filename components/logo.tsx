import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('size-7', className)}>
      <rect width="32" height="32" rx="9" fill="#6941F5" />
      <path
        d="M8 22.5C10.2 14.8 13.4 9.5 16 9.5s5.8 5.3 8 13"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="16" cy="18.5" r="2.4" fill="#FF8A35" />
    </svg>
  )
}

export function Logo({ className, href = '/' }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      className={cn('inline-flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight', className)}
    >
      <LogoMark />
      <span>Arcline</span>
    </Link>
  )
}
