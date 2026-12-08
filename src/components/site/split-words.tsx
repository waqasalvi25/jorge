import { cn } from '@/lib/utils'

/** Wraps each word in a mask so GSAP can slide `.word-inner` up into view. */
export function SplitWords({ text, className, innerClassName }: { text: string; className?: string; innerClassName?: string }) {
  const words = text.split(' ')
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <span className={cn('word-inner inline-block will-change-transform', innerClassName)}>
              {word}
              {i < words.length - 1 ? '\u00a0' : ''}
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}
