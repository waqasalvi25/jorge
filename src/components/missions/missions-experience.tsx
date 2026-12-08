'use client'

import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { createRig } from '@/lib/scene-rig'
import { MISSIONS } from '@/lib/content'
import { SceneCanvas } from '@/components/three/scene-canvas'
import { SplitWords } from '@/components/site/split-words'
import { CtaLink } from '@/components/site/cta-link'
import { MissionSection } from './mission-section'

export function MissionsExperience() {
  const root = useRef<HTMLDivElement>(null)
  const [rig] = useState(() => createRig({ camZ: 11, camY: 2.2 }))

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.3 })
      tl.from('.mh-eyebrow', { autoAlpha: 0, y: 16, duration: 0.8 })
        .from('.mh-title .word-inner', { yPercent: 115, stagger: 0.07, duration: 1.2, ease: 'power4.out' }, '-=0.4')
        .from('.mh-fade', { autoAlpha: 0, y: 20, stagger: 0.1, duration: 0.9 }, '-=0.6')
        .from('.mh-chip', { autoAlpha: 0, y: 12, stagger: 0.03, duration: 0.5 }, '-=0.6')

      gsap.to(rig, { camZ: 8, camY: 0.5, earthY: -1, scrollTrigger: { trigger: '.mh-hero', start: 'top top', end: 'bottom top', scrub: 1.5 } })
      gsap.to('.mh-canvas', { autoAlpha: 0.25, scrollTrigger: { trigger: '.mh-hero', start: 'center top', end: 'bottom top', scrub: true } })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative">
      <SceneCanvas rig={rig} variant="missions" className="mh-canvas !fixed inset-0 z-0 h-svh w-full" />
      <div className="relative z-10">
        <section aria-labelledby="mh-title" className="mh-hero relative flex min-h-svh flex-col justify-end pb-16 pt-28">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(9,7,15,0.95)_15%,transparent_60%)]" />
          <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 md:px-8">
            <span className="mh-eyebrow eyebrow">Satellite Missions</span>
            <h1 id="mh-title" className="mh-title max-w-5xl text-balance font-display text-4xl font-semibold leading-[1] tracking-tight text-glow sm:text-6xl lg:text-7xl">
              <SplitWords text="Satellites That Changed How We Understand Earth" />
            </h1>
            <p className="mh-fade max-w-2xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
              Twelve exemplary measurement techniques and missions. Each explains what it observes, why it matters and how it
              contributed to our understanding of the planet.
            </p>
            <nav aria-label="Missions on this page" className="mh-fade">
              <ul className="flex flex-wrap gap-2">
                {MISSIONS.map((m, i) => (
                  <li key={m.id} className="mh-chip">
                    <a href={`#${m.id}`} className="glass block rounded-full px-3.5 py-1.5 text-xs transition-colors hover:border-primary/60 hover:text-primary">
                      <span className="mr-1.5 text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                      {m.name.replace(/\s*\(.*\)/, '').replace('Gravity Recovery and Climate Experiment', 'GRACE').replace('Surface Water and Ocean Topography', 'SWOT').replace('Plankton, Aerosol, Cloud, ocean Ecosystem', 'PACE').replace('Atmospheric Infrared Sounder', 'AIRS').replace('Synthetic Aperture Radar', 'SAR')}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        <div className="relative bg-background/85 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            {MISSIONS.map((m, i) => (
              <MissionSection key={m.id} mission={m} index={i} />
            ))}
          </div>
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 border-t border-border px-5 py-24 md:px-8">
            <p className="max-w-2xl font-display text-3xl leading-snug tracking-tight md:text-4xl">
              Each mission builds on the ones before it. See how the story unfolded.
            </p>
            <CtaLink href="/historical-journey">Explore the Journey</CtaLink>
          </div>
        </div>
      </div>
    </div>
  )
}
