'use client'

import { useRef } from 'react'
import { Thermometer, ArrowUpFromLine, Droplets, Cloud, Fish, Flame, Waves, type LucideIcon } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'
import { BREAKTHROUGHS } from '@/lib/content'
import { SectionHeading } from '@/components/site/section-heading'
import { revealHeadings } from '@/hooks/use-heading-reveal'
import { cn } from '@/lib/utils'

const ICONS: LucideIcon[] = [Thermometer, ArrowUpFromLine, Droplets, Cloud, Fish, Flame, Waves]

export function Breakthroughs() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      revealHeadings(ref.current)
      gsap.from('.bt-card', {
        y: 80,
        autoAlpha: 0,
        rotateX: -12,
        transformPerspective: 900,
        stagger: 0.08,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.bt-grid', start: 'top 80%' },
      })
    },
    { scope: ref },
  )

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section ref={ref} aria-labelledby="bt-title" className="relative py-28 md:py-40">
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading
          eyebrow="Scientific Breakthroughs"
          title="What we can now see from orbit"
          body="Long satellite records turned fragmented observations into a planetary picture. These are some of the areas where that view has changed science."
        />
        <ul className="bt-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BREAKTHROUGHS.map((item, i) => {
            const Icon = ICONS[i]
            const featured = i === 0
            return (
              <li
                key={item.title}
                onPointerMove={onMove}
                className={cn(
                  'bt-card group relative flex min-h-64 flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-border bg-card/60 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-primary/40',
                  featured && 'sm:col-span-2 lg:min-h-80',
                )}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: 'radial-gradient(360px circle at var(--mx) var(--my), color-mix(in oklab, var(--primary) 16%, transparent), transparent 70%)' }}
                />
                <div className="relative flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl border border-primary/30 bg-background/60 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:border-primary">
                    <Icon className="size-5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{item.tag}</span>
                </div>
                <div className="relative flex flex-col gap-3">
                  <h3 className={cn('font-display font-medium tracking-tight', featured ? 'text-3xl md:text-4xl' : 'text-xl')}>{item.title}</h3>
                  <p className="max-h-0 overflow-hidden text-sm leading-relaxed text-muted-foreground opacity-0 transition-all duration-700 group-hover:max-h-40 group-hover:opacity-100 group-focus-within:max-h-40 group-focus-within:opacity-100 max-lg:max-h-40 max-lg:opacity-100">
                    {item.body}
                  </p>
                  <span className="h-px w-10 bg-primary transition-all duration-700 group-hover:w-full" />
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
