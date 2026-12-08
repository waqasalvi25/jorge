import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { SplitWords } from '@/components/site/split-words'
import { CtaLink } from '@/components/site/cta-link'

export function FinalCta() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.fromTo('.final-img', { scale: 1.35, yPercent: 10 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: true } })
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 45%' } })
      tl.from('.word-inner', { yPercent: 110, stagger: 0.07, duration: 1.2, ease: 'power4.out' }).from('.final-fade', { autoAlpha: 0, y: 20, stagger: 0.1, duration: 0.9 }, 0.4)
    },
    { scope: ref },
  )

  return (
    <section ref={ref} aria-labelledby="final-title" className="relative flex h-svh min-h-[600px] items-center overflow-hidden bg-background">
      <img src="/images/earthrise.png" alt="Earth rising as a crescent against black space" className="final-img absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,7,15,0.85),rgba(9,7,15,0.2)_70%)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,var(--background),transparent)]" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 md:px-8">
        <span className="final-fade eyebrow">The journey continues</span>
        <h2 id="final-title" className="max-w-3xl text-balance font-display text-5xl font-semibold leading-[0.98] tracking-tight text-glow md:text-8xl">
          <SplitWords text="Understanding Earth. Protecting Our Future." />
        </h2>
        <div className="final-fade">
          <CtaLink href="/historical-journey">Explore the Journey</CtaLink>
        </div>
      </div>
    </section>
  )
}
