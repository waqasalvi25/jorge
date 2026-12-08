'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { HOME_TIMELINE } from '@/lib/content'
import { SectionHeading } from '@/components/site/section-heading'
import { revealHeadings } from '@/hooks/use-heading-reveal'
import { CtaLink } from '@/components/site/cta-link'

export function JourneyTimeline() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      revealHeadings(ref.current)
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const el = track.current!
        const distance = () => el.scrollWidth - window.innerWidth + 64
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        gsap.fromTo('.timeline-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.timeline-pin', start: 'top top', end: () => `+=${distance()}`, scrub: true } })
        gsap.utils.toArray<HTMLElement>('.timeline-card').forEach((card) => {
          gsap.from(card.querySelectorAll('.tc-anim'), {
            y: 60,
            autoAlpha: 0,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 85%', end: 'left 45%', scrub: 1 },
          })
        })
      })
      mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
        gsap.utils.toArray<HTMLElement>('.timeline-card').forEach((card) => {
          gsap.from(card, { y: 50, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 88%' } })
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} aria-labelledby="timeline-title" className="relative">
      <div className="timeline-pin relative flex min-h-svh flex-col justify-center gap-12 overflow-hidden py-24 lg:h-svh lg:py-0">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="A Journey Through Time"
            title="Six decades of looking back at Earth"
            body="From the first photographs taken by astronauts to coordinated fleets of satellites, each era added a new way of seeing our planet."
          />
        </div>

        <div className="relative">
          <div className="absolute inset-x-0 top-[30px] hidden h-px bg-border lg:block" />
          <div className="timeline-progress absolute inset-x-0 top-[30px] hidden h-px origin-left bg-primary shadow-[0_0_12px_var(--glow)] lg:block" />
          <div ref={track} className="flex flex-col gap-6 px-5 md:px-8 lg:w-max lg:flex-row lg:gap-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {HOME_TIMELINE.map((item) => (
              <article key={item.title} className="timeline-card relative flex flex-col gap-6 lg:w-[400px]">
                <div className="tc-anim flex items-center gap-4">
                  <span className="relative flex size-[60px] shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background">
                    <span className="size-2.5 rounded-full bg-primary shadow-[0_0_16px_var(--glow)]" />
                  </span>
                  <span className="font-display text-sm uppercase tracking-[0.3em] text-primary">{item.year}</span>
                </div>
                <div className="tc-anim glass flex flex-col gap-4 rounded-2xl p-7">
                  <span className="font-display text-6xl font-semibold tracking-tight text-foreground/10">{item.year}</span>
                  <h3 className="font-display text-2xl font-medium tracking-tight">{item.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </article>
            ))}
            <div className="timeline-card flex items-center lg:w-[340px] lg:pr-16">
              <div className="tc-anim flex flex-col gap-5">
                <p className="font-display text-2xl leading-snug">The full story continues in the historical journey.</p>
                <CtaLink href="/historical-journey" variant="ghost">
                  Follow the timeline
                </CtaLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
