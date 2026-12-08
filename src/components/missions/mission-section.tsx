import { useId, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import type { Mission } from '@/lib/content'
import { MissionDiagram } from './mission-diagram'
import { cn } from '@/lib/utils'

export function MissionSection({ mission, index }: { mission: Mission; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const reversed = index % 2 === 1

  useGSAP(
    () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 78%' } })
      tl.from('.ms-visual', { autoAlpha: 0, x: reversed ? 80 : -80, duration: 1.2, ease: 'power3.out' })
        .from('.ms-fade', { autoAlpha: 0, y: 30, stagger: 0.08, duration: 0.9, ease: 'power3.out' }, 0.15)
      gsap.fromTo('.ms-number', { yPercent: 30 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    },
    { scope: ref },
  )

  useGSAP(
    () => {
      if (!panel.current) return
      gsap.to(panel.current, {
        height: open ? 'auto' : 0,
        autoAlpha: open ? 1 : 0,
        duration: 0.7,
        ease: 'power3.inOut',
        onComplete: () => ScrollTrigger.refresh(),
      })
    },
    { dependencies: [open] },
  )

  return (
    <article ref={ref} id={mission.id} aria-labelledby={`${mission.id}-title`} className="relative scroll-mt-24 border-t border-border py-20 md:py-28">
      <span
        aria-hidden="true"
        className={cn(
          'ms-number pointer-events-none absolute top-10 font-display text-[9rem] font-semibold leading-none text-foreground/[0.04] md:text-[16rem]',
          reversed ? 'left-0' : 'right-0',
        )}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className={cn('relative grid items-center gap-10 md:gap-16 lg:grid-cols-2', reversed && 'lg:[&>*:first-child]:order-2')}>
        <div className="ms-visual glass relative overflow-hidden rounded-3xl p-6 md:p-10">
          {mission.image && (
            <img src={mission.image} alt="" className="absolute inset-0 size-full object-cover opacity-20" />
          )}
          <div className="relative">
            <MissionDiagram kind={mission.diagram} label={`Schematic diagram: how ${mission.name} observes Earth`} />
          </div>
          <p className="relative mt-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Schematic · not to scale</p>
        </div>

        <div className="flex flex-col gap-6">
          <span className="ms-fade eyebrow">
            {String(index + 1).padStart(2, '0')} · {mission.era}
          </span>
          <h2 id={`${mission.id}-title`} className="ms-fade text-balance font-display text-3xl font-medium tracking-tight md:text-5xl">
            {mission.name}
          </h2>
          <p className="ms-fade font-display text-lg text-primary">{mission.short}</p>
          <div className="ms-fade flex flex-col gap-2">
            <h3 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">What it observes</h3>
            <p className="text-pretty leading-relaxed text-foreground/85">{mission.observes}</p>
          </div>

          <div ref={panel} id={panelId} className="h-0 overflow-hidden opacity-0" role="region" aria-label={`${mission.name} details`} hidden={false}>
            <div className="flex flex-col gap-6 pb-2">
              <div className="flex flex-col gap-2 border-l border-primary/50 pl-5">
                <h3 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Why it matters</h3>
                <p className="text-pretty leading-relaxed text-foreground/85">{mission.matters}</p>
              </div>
              <div className="flex flex-col gap-2 border-l border-violet/60 pl-5">
                <h3 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Contribution to understanding Earth</h3>
                <p className="text-pretty leading-relaxed text-foreground/85">{mission.contribution}</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="ms-fade group flex items-center gap-3 self-start rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-primary/60"
          >
            <Plus className={cn('size-4 text-primary transition-transform duration-500', open && 'rotate-45')} aria-hidden="true" />
            {open ? 'Show less' : 'Why it matters'}
          </button>
        </div>
      </div>
    </article>
  )
}
