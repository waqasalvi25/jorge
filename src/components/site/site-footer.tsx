import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { NAV_ITEMS } from '@/lib/navigation'
import { Logo } from '@/components/site/Logo'
import { gsap, useGSAP } from '@/lib/gsap'

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null)
  const half = Math.ceil(NAV_ITEMS.length / 2)

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) return
      gsap.from('.footer-col', {
        y: 36,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 88%' },
      })
    },
    { scope: ref },
  )
  return (
    <footer ref={ref} className="footer-reveal relative z-10 border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-20">
        <div className="footer-col flex flex-col gap-5 md:col-span-5">
          <Logo className="h-28 w-auto sm:h-32" />
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Satellites and the Understanding of our Planet. A scientific storytelling experience tracing how Earth observing
            satellites changed the way we see our oceans, atmosphere and land.
          </p>
        </div>

        <nav aria-label="Footer" className="footer-col grid grid-cols-2 gap-8 md:col-span-4">
          {[NAV_ITEMS.slice(0, half), NAV_ITEMS.slice(half)].map((group, i) => (
            <ul key={i} className="flex flex-col gap-3">
              {group.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>

        <div className="footer-col flex flex-col gap-4 md:col-span-3">
          <h2 className="eyebrow">About the journey</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Content is adapted from the document &ldquo;A Breakthrough Historical Journey: Satellites and the Understanding of our
            Planet.&rdquo; 3D scenes are illustrative visualizations, not live mission data.
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <p>&copy; {new Date().getFullYear()} A Breakthrough Historical Journey. All rights reserved.</p>
          <p className="uppercase tracking-[0.25em]">Exploring Earth from orbit</p>
        </div>
      </div>
    </footer>
  )
}
