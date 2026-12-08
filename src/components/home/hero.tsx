'use client'

import { useRef } from 'react'
import { MousePointer2, ChevronDown } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'
import type { SceneRig } from '@/lib/scene-rig'
import { SplitWords } from '@/components/site/split-words'
import { CtaLink } from '@/components/site/cta-link'
import { HeroBook } from './hero-book'

export function Hero({ rig }: { rig: SceneRig }) {
  const ref = useRef<HTMLElement>(null)
  const drag = useRef<{ x: number; active: boolean }>({ x: 0, active: false })

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.4 })
      tl.from('.hero-book', { autoAlpha: 0, x: -48, duration: 1.15, ease: 'power3.out' })
        .from('.hero-rule', { scaleX: 0, transformOrigin: 'left center', duration: 0.9, ease: 'power3.out' }, '-=0.7')
        .from('.hero-eyebrow', { autoAlpha: 0, y: 16, duration: 0.8, ease: 'power3.out' }, '-=0.55')
        .from('.word-inner', { yPercent: 115, duration: 1.2, stagger: 0.08, ease: 'power4.out' }, '-=0.4')
        .from('.hero-fade', { autoAlpha: 0, y: 24, duration: 1, stagger: 0.12, ease: 'power3.out' }, '-=0.7')

      gsap.to('.hero-content', {
        yPercent: -25,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref },
  )

  const onPointerMove = (e: React.PointerEvent) => {
    rig.pointerX = e.clientX / window.innerWidth - 0.5
    rig.pointerY = -(e.clientY / window.innerHeight - 0.5)
    if (drag.current.active) {
      const dx = e.clientX - drag.current.x
      drag.current.x = e.clientX
      rig.dragVelocity = gsap.utils.clamp(-0.12, 0.12, rig.dragVelocity + dx * 0.0009)
    }
  }

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative flex h-svh min-h-[720px] cursor-grab touch-pan-y items-center pt-36 active:cursor-grabbing md:pt-40"
      onPointerMove={onPointerMove}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('a, [data-book]')) return
        drag.current = { x: e.clientX, active: true }
      }}
      onPointerUp={() => (drag.current.active = false)}
      onPointerLeave={() => (drag.current.active = false)}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_42%_55%,rgba(9,7,15,0.55),transparent_58%)] max-md:bg-[linear-gradient(to_top,rgba(9,7,15,0.95)_20%,transparent_70%)]" />
      <div className="hero-content relative flex w-full items-center gap-1 px-4 max-md:mt-auto max-md:pb-20 sm:px-6 lg:px-6 xl:gap-4 xl:px-8">
        <HeroBook className="hero-book pointer-events-auto hidden h-[min(68vh,560px)] w-[min(34vw,400px)] shrink-0 lg:block" />
        <div className="flex min-w-0 max-w-xl flex-col gap-6 xl:max-w-2xl">
          <span className="hero-eyebrow eyebrow flex items-center gap-3">
            <span className="hero-rule h-px w-10 origin-left bg-primary" />
            Satellites & the understanding of our planet
          </span>
          <h1 id="hero-title" className="font-display text-5xl font-semibold leading-[0.95] tracking-tight text-glow sm:text-6xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
            <SplitWords text="A BREAKTHROUGH HISTORICAL JOURNEY" />
          </h1>
          <p className="hero-fade max-w-xl text-pretty font-display text-xl text-foreground/90 md:text-2xl">
            Understanding Our Planet Through Earth Observing Satellites
          </p>
          <p className="hero-fade max-w-lg text-pretty leading-relaxed text-muted-foreground">
            Discover how decades of satellite observations transformed our understanding of Earth&apos;s oceans, atmosphere, land and
            changing climate.
          </p>
          <div className="hero-fade flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/historical-journey">Explore the Journey</CtaLink>
            <CtaLink href="/satellite-missions" variant="ghost">
              Discover Satellite Missions
            </CtaLink>
          </div>
        </div>
      </div>

      <div className="hero-fade pointer-events-none absolute bottom-8 right-8 hidden items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground md:flex">
        <MousePointer2 className="size-4 text-primary" aria-hidden="true" />
        Drag to rotate the globe
      </div>
      <div className="hero-fade pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex">
        Scroll
        <ChevronDown className="size-4 animate-bounce text-primary" aria-hidden="true" />
      </div>
    </section>
  )
}
