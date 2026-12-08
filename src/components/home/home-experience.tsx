'use client'

import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { createRig } from '@/lib/scene-rig'
import { SceneCanvas } from '@/components/three/scene-canvas'
import { Hero } from './hero'
import { JourneyTimeline } from './journey-timeline'
import { Understanding } from './understanding'
import { Breakthroughs } from './breakthroughs'
import { FeaturedMissions } from './featured-missions'
import { FinalCta } from './final-cta'

export function HomeExperience() {
  const root = useRef<HTMLDivElement>(null)
  const [rig] = useState(() => createRig())

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        { desktop: '(min-width: 768px)', mobile: '(max-width: 767px)', reduce: '(prefers-reduced-motion: reduce)' },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }
          Object.assign(rig, {
            camX: 0,
            camY: 0.4,
            camZ: desktop ? 8.5 : 11.5,
            earthX: desktop ? 1.9 : 0,
            earthY: desktop ? 0 : 1.1,
            earthRotY: 0,
            satScale: 1,
          })
          if (reduce) return

          const tl = gsap.timeline({
            defaults: { ease: 'power1.inOut', duration: 1 },
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1.5 },
          })
          tl.to(rig, { camZ: desktop ? 5.8 : 8.5, camX: desktop ? 1.4 : 0.5, camY: 0.9, earthX: desktop ? 0.4 : 0, earthY: 0, satScale: 1.9 })
            .to(rig, { camX: -4.6, camY: 1.8, camZ: 4.4, earthRotY: 1.8, satScale: 1.5 })
            .to(rig, { camX: 0.5, camY: 3.2, camZ: 7, earthX: desktop ? 2.2 : 0, earthRotY: 3.2, satScale: 1.2 })
            .to(rig, { camX: 2.6, camY: -0.6, camZ: 6.2, earthX: desktop ? -2.1 : 0, earthRotY: 4.4 })
            .to(rig, { camX: 0, camY: 0.3, camZ: 9.5, earthX: 0, earthRotY: 5.2, satScale: 1 })
        },
      )
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative">
      <SceneCanvas rig={rig} variant="hero" className="!fixed inset-0 z-0 h-svh w-full" />
      <div className="relative z-10">
        <Hero rig={rig} />
        <JourneyTimeline />
        <Understanding />
        <Breakthroughs />
        <FeaturedMissions />
        <FinalCta />
      </div>
    </div>
  )
}
