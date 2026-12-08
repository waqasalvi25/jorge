import { cn } from '@/lib/utils'
import { SplitWords } from './split-words'

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'left',
  className,
}: {
  eyebrow: string
  title: string
  body?: string
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div className={cn('reveal-heading flex flex-col gap-5', align === 'center' && 'items-center text-center', className)}>
      <span className="eyebrow reveal-fade">{eyebrow}</span>
      <h2 className="text-balance font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
        <SplitWords text={title} />
      </h2>
      {body && <p className="reveal-fade max-w-2xl text-pretty leading-relaxed text-muted-foreground md:text-lg">{body}</p>}
    </div>
  )
}
