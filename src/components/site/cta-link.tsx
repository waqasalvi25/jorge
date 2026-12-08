import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CtaLink({
  href,
  children,
  variant = 'primary',
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
}) {
  return (
    <Link
      to={href}
      className={cn(
        'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3.5 font-display text-sm font-medium tracking-wide transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
        variant === 'primary'
          ? 'bg-primary text-primary-foreground shadow-[0_0_40px_-8px_var(--glow)] hover:-translate-y-0.5 hover:shadow-[0_0_60px_-6px_var(--glow)]'
          : 'glass text-foreground hover:-translate-y-0.5 hover:border-primary/50',
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.45)_50%,transparent_80%)] transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10">{children}</span>
      <ArrowRight className="relative z-10 size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  )
}
