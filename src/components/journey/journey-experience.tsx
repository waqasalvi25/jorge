'use client'

import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { createRig } from '@/lib/scene-rig'
import { JOURNEY, PEOPLE } from '@/lib/content'
import { SceneCanvas } from '@/components/three/scene-canvas'
import { SplitWords } from '@/components/site/split-words'
import { SectionHeading } from '@/components/site/section-heading'
import { CtaLink } from '@/components/site/cta-link'
import { revealHeadings } from '@/hooks/use-heading-reveal'
import { cn } from '@/lib/utils'

export function JourneyExperience() {
  const root = useRef<HTMLDivElement>(null)
  const [rig] = useState(() => createRig({ camZ: 9.5 }))
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ desktop: '(min-width: 1024px)', reduce: '(prefers-reduced-motion: reduce)' }, (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }
        rig.earthX = desktop ? 2.4 : 0
        rig.earthY = desktop ? 0 : 1.4

        const intro = gsap.timeline({ delay: 0.3 })
        intro
          .from('.jh-eyebrow', { autoAlpha: 0, y: 16, duration: 0.8 })
          .from('.jh-title .word-inner', { yPercent: 115, stagger: 0.07, duration: 1.2, ease: 'power4.out' }, '-=0.4')
          .from('.jh-fade', { autoAlpha: 0, y: 20, stagger: 0.12, duration: 0.9 }, '-=0.6')

        gsap.fromTo('.j-progress', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.j-list', start: 'top center', end: 'bottom center', scrub: true } })

        gsap.utils.toArray<HTMLElement>('.j-entry').forEach((entry, i) => {
          const stage = JOURNEY[i]
          ScrollTrigger_create(entry, () => {
            setActive(i)
            gsap.to(rig, {
              earthRotY: stage.rotation,
              camX: Math.sin(i * 0.9) * (desktop ? 2.2 : 1),
              camY: 0.4 + Math.cos(i * 0.7) * 1.4,
              camZ: (desktop ? 8 : 10.5) - (i % 3) * 0.9,
              satScale: 1 + (i % 2) * 0.5,
              duration: reduce ? 0 : 1.8,
              ease: 'power2.inOut',
              overwrite: 'auto',
            })
          })
          if (!reduce) {
            gsap.from(entry.querySelectorAll('.j-anim'), { autoAlpha: 0, x: -40, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: entry, start: 'top 75%' } })
          }
        })
        revealHeadings(root.current?.querySelector('.j-people') ?? null)
        gsap.from('.j-person', { autoAlpha: 0, y: 60, stagger: 0.15, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.j-people', start: 'top 70%' } })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative">
      <SceneCanvas rig={rig} variant="hero" className="!fixed inset-0 z-0 h-svh w-full" />
      <div className="relative z-10">
        <section aria-labelledby="jh-title" className="relative flex min-h-svh items-center pb-16 pt-32">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(9,7,15,0.9),transparent_65%)] max-lg:bg-[linear-gradient(to_top,rgba(9,7,15,0.95)_30%,transparent_75%)]" />
          <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 max-lg:mt-auto max-lg:pb-20 md:px-8">
            <span className="jh-eyebrow eyebrow">Historical Journey</span>
            <h1 id="jh-title" className="jh-title max-w-3xl text-balance font-display text-5xl font-semibold leading-[0.98] tracking-tight text-glow md:text-7xl">
              <SplitWords text="From first photographs to a planetary system" />
            </h1>
            <p className="jh-fade max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
              Follow the ideas, programs and missions that turned space into a vantage point for understanding Earth.
            </p>
          </div>
        </section>

        <section aria-label="Timeline" className="relative">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <ol className="j-list relative flex flex-col lg:max-w-xl">
              <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 w-px bg-border" />
              <span aria-hidden="true" className="j-progress absolute bottom-0 left-[11px] top-0 w-px origin-top bg-primary shadow-[0_0_12px_var(--glow)]" />
              {JOURNEY.map((stage, i) => (
                <li key={stage.id} id={stage.id} className="j-entry relative flex min-h-[85svh] items-center pl-12">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute left-0 flex size-6 items-center justify-center rounded-full border bg-background transition-all duration-700',
                      active >= i ? 'border-primary shadow-[0_0_20px_var(--glow)]' : 'border-border',
                    )}
                  >
                    <span className={cn('size-2 rounded-full transition-colors duration-700', active >= i ? 'bg-primary' : 'bg-muted-foreground/40')} />
                  </span>
                  <article className={cn('glass flex flex-col gap-4 rounded-2xl p-7 transition-opacity duration-700 md:p-9', active === i ? 'opacity-100' : 'opacity-60')}>
                    <span className="j-anim font-display text-sm uppercase tracking-[0.3em] text-primary">{stage.period}</span>
                    <h2 className="j-anim text-balance font-display text-3xl font-medium tracking-tight md:text-4xl">{stage.title}</h2>
                    <p className="j-anim text-pretty leading-relaxed text-foreground/80">{stage.body}</p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="people-title" className="j-people relative bg-background/85 py-28 backdrop-blur-sm md:py-40">
          <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
            <SectionHeading eyebrow="Key People" title="The people who looked down" />
            <ul className="grid gap-5 md:grid-cols-2">
              {PEOPLE.map((p) => (
                <li key={p.name} className="j-person glass flex flex-col gap-6 rounded-3xl p-8 md:p-10">
                  <div className="flex items-center gap-5">
                    <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full border border-primary/40 font-display text-xl text-primary">
                      {p.name.replace('Dr. ', '').split(' ').map((w) => w[0]).filter((c) => /[A-Z]/.test(c)).slice(0, 2).join('')}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-medium tracking-tight">{p.name}</h3>
                      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{p.role}</p>
                    </div>
                  </div>
                  <p className="text-pretty leading-relaxed text-foreground/85">{p.body}</p>
                  <p className="border-t border-border pt-4 text-sm italic text-muted-foreground">{p.placeholder}</p>
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-start gap-6 pt-10">
              <p className="max-w-2xl font-display text-3xl leading-snug tracking-tight">Meet the instruments that carried this vision forward.</p>
              <CtaLink href="/satellite-missions">Discover Satellite Missions</CtaLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

function ScrollTrigger_create(trigger: HTMLElement, onActive: () => void) {
  gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top center',
      end: 'bottom center',
      onEnter: onActive,
      onEnterBack: onActive,
    },
  })
}
