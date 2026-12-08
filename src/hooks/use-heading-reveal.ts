'use client'

import { gsap } from '@/lib/gsap'

/** Animates every `.reveal-heading` inside `scope` when it scrolls into view. Call inside useGSAP. */
export function revealHeadings(scope: Element | null) {
  if (!scope) return
  scope.querySelectorAll('.reveal-heading').forEach((heading) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: heading, start: 'top 82%' } })
    tl.from(heading.querySelectorAll('.word-inner'), { yPercent: 110, duration: 1, stagger: 0.06, ease: 'power4.out' }).from(
      heading.querySelectorAll('.reveal-fade'),
      { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.1, ease: 'power3.out' },
      0.15,
    )
  })
}
