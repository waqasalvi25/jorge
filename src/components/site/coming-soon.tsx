'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { SceneCanvas } from '@/components/three/scene-canvas'
import { SplitWords } from './split-words'
import { CtaLink } from './cta-link'

export function ComingSoon({ title }: { title: string }) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap
        .timeline({ delay: 0.3 })
        .from('.cs-eyebrow', { autoAlpha: 0, y: 16, duration: 0.8 })
        .from('.word-inner', { yPercent: 115, stagger: 0.07, duration: 1.2, ease: 'power4.out' }, '-=0.4')
        .from('.cs-fade', { autoAlpha: 0, y: 20, stagger: 0.1, duration: 0.9 }, '-=0.6')
    },
    { scope: ref },
  )

  return (
    <section ref={ref} aria-labelledby="cs-title" className="relative flex min-h-svh items-center overflow-hidden pt-24">
      <SceneCanvas variant="mini" className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(9,7,15,0.92)_25%,transparent_80%)]" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 md:px-8">
        <span className="cs-eyebrow eyebrow">Chapter in preparation</span>
        <h1 id="cs-title" className="max-w-3xl text-balance font-display text-5xl font-semibold leading-none tracking-tight text-glow md:text-7xl">
          <SplitWords text={title} />
        </h1>
        <p className="cs-fade max-w-lg text-pretty leading-relaxed text-muted-foreground">
          This chapter is being prepared from the source material. In the meantime, continue exploring the journey and the missions.
        </p>
        <div className="cs-fade flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/historical-journey">Explore the Journey</CtaLink>
          <CtaLink href="/satellite-missions" variant="ghost">
            Satellite Missions
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
