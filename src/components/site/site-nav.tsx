import { Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '@/lib/navigation'
import { Logo } from '@/components/site/Logo'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const PRIMARY = NAV_ITEMS.filter((item) => item.ready)

export function SiteNav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const [lastPath, setLastPath] = useState(pathname)

  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) return
      gsap.from('.nav-link', { y: -14, autoAlpha: 0, stagger: 0.08, duration: 0.7, delay: 0.35, ease: 'power3.out' })
    },
    { scope: headerRef },
  )

  useGSAP(
    () => {
      if (!open) return
      gsap.fromTo(overlayRef.current, { clipPath: 'circle(0% at 95% 4%)' }, { clipPath: 'circle(150% at 95% 4%)', duration: 0.9, ease: 'power3.inOut' })
      gsap.fromTo('.menu-item', { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.04, duration: 0.7, delay: 0.25, ease: 'power3.out' })
    },
    { dependencies: [open], scope: overlayRef },
  )

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'border-b border-border bg-background/70 backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 pt-6 pb-3 md:px-8 md:pt-7 md:pb-4">
          <Logo
            className={cn(
              'w-auto transition-[height] duration-500 ease-out',
              scrolled ? 'h-20 sm:h-24' : 'h-28 sm:h-32',
            )}
          />

          <div className="flex items-center gap-1 md:gap-2">
            <ul className="hidden items-center gap-1 lg:flex">
              {PRIMARY.map((item) => {
                const active = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'nav-link relative rounded-full px-4 py-2 text-sm transition-colors hover:text-foreground',
                        active ? 'text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      {item.label}
                      {active && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-primary" />}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="chapters-menu"
              className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors hover:border-primary/50"
            >
              <Menu className="size-4" aria-hidden="true" />
              <span>Chapters</span>
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          ref={overlayRef}
          id="chapters-menu"
          role="dialog"
          aria-modal="true"
          aria-label="All chapters"
          className="fixed inset-0 z-[60] overflow-y-auto bg-background"
        >
          <div className="mx-auto flex min-h-full max-w-7xl flex-col px-5 py-6 md:px-8">
            <div className="flex items-center justify-between">
              <span className="eyebrow">All chapters</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm hover:border-primary/50"
              >
                <X className="size-4" aria-hidden="true" />
                Close
              </button>
            </div>
            <ol className="mt-10 grid gap-x-10 md:mt-16 md:grid-cols-2">
              {NAV_ITEMS.map((item, i) => {
                const active = pathname === item.href
                return (
                  <li key={item.href} className="menu-item border-b border-border">
                    <Link
                      to={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className="group flex items-baseline gap-5 py-4 md:py-5"
                    >
                      <span className="w-8 font-display text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                      <span
                        className={cn(
                          'font-display text-2xl font-medium tracking-tight transition-all duration-500 group-hover:translate-x-2 group-hover:text-primary md:text-4xl',
                          active && 'text-primary',
                        )}
                      >
                        {item.label}
                      </span>
                      {!item.ready && (
                        <span className="ml-auto rounded-full border border-border px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
                          Soon
                        </span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      )}
    </>
  )
}
