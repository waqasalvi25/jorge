import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { UNDERSTANDING } from '@/lib/content'
import { SplitWords } from '@/components/site/split-words'
import { cn } from '@/lib/utils'

const WAVE_PATHS = [
  'M0 60 C 80 20, 160 100, 240 60 S 400 20, 480 60 S 640 100, 720 60',
  'M0 80 C 90 50, 150 120, 260 80 S 420 40, 500 85 S 640 120, 720 75',
  'M0 40 C 70 70, 170 10, 250 45 S 410 80, 490 40 S 650 10, 720 45',
]

function DataLines() {
  return (
    <svg viewBox="0 0 720 140" className="h-24 w-full md:h-32" fill="none" aria-hidden="true">
      {WAVE_PATHS.map((d, i) => (
        <path
          key={i}
          d={d}
          className="data-line"
          stroke={i === 1 ? 'var(--violet)' : 'var(--primary)'}
          strokeOpacity={i === 0 ? 0.9 : 0.45}
          strokeWidth={i === 0 ? 1.5 : 1}
        />
      ))}
      {[120, 300, 480, 640].map((x) => (
        <g key={x} className="data-node">
          <circle cx={x} cy={60} r={3} fill="var(--primary)" />
          <circle cx={x} cy={60} r={10} stroke="var(--primary)" strokeOpacity={0.35} />
        </g>
      ))}
    </svg>
  )
}

export function Understanding() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.u-intro .word-inner', { yPercent: 110, stagger: 0.06, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.u-intro', start: 'top 80%' } })

      gsap.utils.toArray<HTMLElement>('.u-chapter').forEach((chapter) => {
        const img = chapter.querySelector('.u-image')
        gsap.fromTo(img, { yPercent: -12, scale: 1.2 }, { yPercent: 12, scale: 1.05, ease: 'none', scrollTrigger: { trigger: chapter, start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.fromTo(
          chapter.querySelector('.u-frame'),
          { clipPath: 'inset(12% 8% 12% 8% round 32px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: chapter, start: 'top bottom', end: 'top top', scrub: true } },
        )

        const tl = gsap.timeline({ scrollTrigger: { trigger: chapter, start: 'top 55%' } })
        tl.from(chapter.querySelectorAll('.word-inner'), { yPercent: 110, stagger: 0.06, duration: 1.1, ease: 'power4.out' })
          .from(chapter.querySelectorAll('.u-fade'), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.9, ease: 'power3.out' }, 0.2)
          .from(chapter.querySelectorAll('.u-chip'), { autoAlpha: 0, scale: 0.8, stagger: 0.07, duration: 0.6, ease: 'back.out(2)' }, 0.5)

        chapter.querySelectorAll<SVGPathElement>('.data-line').forEach((path) => {
          const len = path.getTotalLength()
          gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: chapter, start: 'top 70%', end: 'center center', scrub: 1 } })
        })
        gsap.from(chapter.querySelectorAll('.data-node'), { autoAlpha: 0, scale: 0, transformOrigin: 'center', stagger: 0.12, scrollTrigger: { trigger: chapter, start: 'top 40%' } })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} aria-labelledby="understanding-title" className="relative">
      <div className="u-intro mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-center gap-6 px-5 py-24 md:px-8">
        <span className="eyebrow">Understanding Our Planet</span>
        <h2 id="understanding-title" className="max-w-4xl text-balance font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
          <SplitWords text="Three spheres. One connected system." />
        </h2>
      </div>

      {UNDERSTANDING.map((chapter, i) => (
        <article key={chapter.id} id={chapter.id} className="u-chapter relative h-[140svh]" aria-labelledby={`${chapter.id}-title`}>
          <div className="sticky top-0 h-svh overflow-hidden">
            <div className="u-frame absolute inset-0 overflow-hidden">
              <img src={chapter.image} alt={chapter.alt} className="u-image absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,7,15,0.92)_10%,rgba(9,7,15,0.4)_55%,rgba(9,7,15,0.1))] max-md:bg-[linear-gradient(to_top,rgba(9,7,15,0.95)_35%,rgba(9,7,15,0.2))]" />
            </div>
            <div className={cn('relative mx-auto flex h-full max-w-7xl flex-col justify-end gap-6 px-5 pb-16 md:justify-center md:px-8 md:pb-0')}>
              <span className="u-fade eyebrow">
                {chapter.eyebrow} · 0{i + 1}/03
              </span>
              <h3 id={`${chapter.id}-title`} className="font-display text-6xl font-semibold leading-none tracking-tight md:text-9xl">
                <SplitWords text={chapter.title} />
              </h3>
              <p className="u-fade max-w-xl text-pretty leading-relaxed text-foreground/80 md:text-lg">{chapter.body}</p>
              <ul className="flex max-w-xl flex-wrap gap-2" aria-label="What satellites observe">
                {chapter.signals.map((s) => (
                  <li key={s} className="u-chip glass rounded-full px-3.5 py-1.5 text-xs uppercase tracking-widest text-foreground/90">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="u-fade max-w-xl">
                <DataLines />
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Illustrative visualization · not measured data</p>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
