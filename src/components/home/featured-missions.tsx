import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'
import { FEATURED_MISSION_IDS, MISSIONS } from '@/lib/content'
import { SectionHeading } from '@/components/site/section-heading'
import { revealHeadings } from '@/hooks/use-heading-reveal'
import { CtaLink } from '@/components/site/cta-link'

const SHORT_NAMES: Record<string, string> = {
  grace: 'GRACE',
  swot: 'SWOT',
  pace: 'PACE',
  airs: 'AIRS',
}

export function FeaturedMissions() {
  const ref = useRef<HTMLElement>(null)
  const featured = FEATURED_MISSION_IDS.map((id) => MISSIONS.find((m) => m.id === id)!)

  useGSAP(
    () => {
      revealHeadings(ref.current)
      gsap.utils.toArray<HTMLElement>('.fm-card').forEach((card, i) => {
        gsap.from(card, {
          y: 100 + (i % 3) * 40,
          autoAlpha: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 92%' },
        })
        gsap.fromTo(card.querySelector('.fm-img'), { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} aria-labelledby="fm-title" className="relative py-28 md:py-40">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(9,7,15,0.7),rgba(9,7,15,0.3)_40%,rgba(9,7,15,0.85))]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Featured Satellite Missions" title="The instruments behind the picture" />
          <CtaLink href="/satellite-missions" variant="ghost" className="self-start md:self-auto">
            All missions
          </CtaLink>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((m, i) => (
            <li key={m.id} className={i % 3 === 1 ? 'fm-card lg:translate-y-16' : 'fm-card'}>
              <Link
                to={`/satellite-missions#${m.id}`}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border border-border focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <div className="absolute inset-[-10%]">
                  <img
                    src={m.image!}
                    alt={`Illustration of the ${m.name} mission`}
                    className="fm-img absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,7,15,0.95)_15%,rgba(9,7,15,0.1)_65%)]" />
                <ArrowUpRight
                  className="absolute right-5 top-5 size-10 rounded-full border border-border bg-background/40 p-2.5 text-foreground backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  aria-hidden="true"
                />
                <div className="relative flex flex-col gap-2 p-6">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-primary">{m.era}</span>
                  <h3 className="font-display text-3xl font-semibold tracking-tight">{SHORT_NAMES[m.id] ?? m.name}</h3>
                  <p className="text-sm text-muted-foreground">{m.short}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
