'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/use-media'

export function HeroBook({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      gsap.to('.book-float', {
        y: -16,
        duration: 2.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    },
    { scope: ref },
  )

  const tilt = (x: number, y: number) => {
    if (!tiltRef.current) return
    gsap.to(tiltRef.current, {
      rotateY: x,
      rotateX: y,
      duration: 0.7,
      ease: 'power3.out',
      transformPerspective: 900,
    })
  }

  return (
    <div
      ref={ref}
      data-book
      className={cn('relative', className)}
      aria-hidden="true"
      onPointerMove={(e) => {
        if (reduced || !ref.current) return
        const box = ref.current.getBoundingClientRect()
        const x = (e.clientX - box.left) / box.width - 0.5
        const y = (e.clientY - box.top) / box.height - 0.5
        tilt(x * 12, -y * 8)
      }}
      onPointerLeave={() => tilt(0, 0)}
    >
      <div className="pointer-events-none absolute inset-[14%] rounded-full bg-primary/20 blur-3xl" />
      <div ref={tiltRef} className="book-tilt h-full w-full [transform-style:preserve-3d]">
        <img
          src="/images/book-mockup.png"
          alt=""
          draggable={false}
          className="book-float h-full w-full object-contain drop-shadow-[0_30px_36px_rgba(0,0,0,0.55)]"
        />
      </div>
    </div>
  )
}
