'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import type { DiagramKind } from '@/lib/content'

const P = 'var(--primary)'
const V = 'var(--violet)'
const F = 'var(--foreground)'

function Sat({ x, y, className }: { x: number; y: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <rect x={-34} y={-5} width={22} height={10} fill={P} fillOpacity={0.25} stroke={P} strokeWidth={1} />
        <rect x={12} y={-5} width={22} height={10} fill={P} fillOpacity={0.25} stroke={P} strokeWidth={1} />
        <line x1={-12} y1={0} x2={12} y2={0} stroke={P} />
        <rect x={-8} y={-9} width={16} height={18} rx={2} fill="var(--card)" stroke={F} strokeOpacity={0.7} />
        <circle cx={0} cy={12} r={3} fill={P} />
      </g>
    </g>
  )
}

const SEA = 'M0 210 Q 25 200 50 210 T 100 210 T 150 210 T 200 210 T 250 210 T 300 210 T 350 210 T 400 210 T 450 210 T 500 210 V 260 H 0 Z'

function Label({ x, y, children, anchor = 'start' }: { x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fill={F} fillOpacity={0.6} fontSize={10} letterSpacing={1.5} textAnchor={anchor} style={{ textTransform: 'uppercase' }}>
      {children}
    </text>
  )
}

function Body({ kind }: { kind: DiagramKind }) {
  switch (kind) {
    case 'altimetry':
      return (
        <>
          <path d={SEA} className="d-scroll" fill={P} fillOpacity={0.12} stroke={P} />
          <line x1={200} y1={50} x2={200} y2={205} stroke={P} strokeDasharray="4 6" className="d-dash" />
          <circle cx={200} cy={55} r={4} fill={P} className="d-pulse" data-dist={145} />
          <Sat x={200} y={36} />
          <line x1={330} y1={205} x2={330} y2={150} stroke={F} strokeOpacity={0.3} />
          <Label x={340} y={180}>Surface height</Label>
          <Label x={212} y={120}>Radar pulse</Label>
        </>
      )
    case 'imaging':
      return (
        <>
          <Sat x={200} y={36} />
          <path d="M200 50 L120 200 H280 Z" fill={P} fillOpacity={0.08} stroke={P} strokeOpacity={0.5} />
          <g className="d-scroll">
            {Array.from({ length: 14 }).map((_, i) => (
              <rect key={i} x={i * 40} y={200} width={40} height={40} fill={i % 3 === 0 ? P : i % 3 === 1 ? V : F} fillOpacity={0.12 + (i % 4) * 0.06} />
            ))}
          </g>
          <rect x={120} y={200} width={160} height={40} fill="none" stroke={P} />
          <Label x={290} y={196}>Multispectral swath</Label>
        </>
      )
    case 'scatterometry':
      return (
        <>
          <path d={SEA} className="d-scroll" fill={P} fillOpacity={0.12} stroke={P} />
          <Sat x={200} y={36} />
          {[90, 310].map((x) => (
            <line key={x} x1={200} y1={50} x2={x} y2={205} stroke={P} strokeDasharray="4 6" className="d-dash" />
          ))}
          {[60, 140, 220, 300].map((x, i) => (
            <path key={x} d={`M${x} 180 h40 l-8 -6 m8 6 l-8 6`} stroke={F} strokeOpacity={0.6} fill="none" className="d-drift" style={{ animationDelay: `${i}s` }} />
          ))}
          <Label x={20} y={170}>Wind over the ocean</Label>
          <Label x={260} y={110}>Backscatter</Label>
        </>
      )
    case 'color':
      return (
        <>
          <circle cx={50} cy={46} r={18} fill={F} fillOpacity={0.15} stroke={F} strokeOpacity={0.5} />
          <path d="M65 60 L190 200 L300 50" stroke={P} strokeDasharray="4 6" fill="none" className="d-dash" />
          <Sat x={310} y={40} />
          <path d={SEA} fill={P} fillOpacity={0.15} stroke={P} />
          {Array.from({ length: 22 }).map((_, i) => (
            <circle key={i} cx={20 + i * 17} cy={225 + ((i * 7) % 25)} r={2.2} fill={i % 2 ? P : V} className="d-blink" />
          ))}
          <Label x={20} y={250}>Phytoplankton</Label>
          <Label x={70} y={30}>Sunlight</Label>
        </>
      )
    case 'thermal':
    case 'salinity':
      return (
        <>
          <Sat x={200} y={36} />
          <rect x={0} y={205} width={400} height={55} fill={kind === 'thermal' ? V : P} fillOpacity={0.15} />
          {[80, 140, 200, 260, 320].map((x) => (
            <path key={x} d={`M${x} 200 q 6 -10 0 -20 q -6 -10 0 -20 q 6 -10 0 -20`} stroke={kind === 'thermal' ? V : P} fill="none" className="d-rise" />
          ))}
          {kind === 'salinity' &&
            Array.from({ length: 18 }).map((_, i) => (
              <rect key={i} x={15 + i * 21} y={225 + ((i * 11) % 22)} width={4} height={4} transform={`rotate(45 ${17 + i * 21} ${227 + ((i * 11) % 22)})`} fill={F} fillOpacity={0.5} className="d-blink" />
            ))}
          <Label x={20} y={196}>{kind === 'thermal' ? 'Emitted infrared & microwave' : 'L-band microwave emission'}</Label>
        </>
      )
    case 'sounding':
      return (
        <>
          <Sat x={330} y={36} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x={30} y={200 - i * 28} width={240} height={22} rx={4} fill={i % 2 ? V : P} fillOpacity={0.1} stroke={P} strokeOpacity={0.25} className="d-blink" />
            </g>
          ))}
          <path d="M330 52 L280 200" stroke={P} strokeDasharray="4 6" className="d-dash" />
          <Label x={30} y={240}>Surface</Label>
          <Label x={30} y={50}>Upper atmosphere</Label>
        </>
      )
    case 'gravity':
      return (
        <>
          <path d="M0 230 Q 200 150 400 230 V260 H0Z" fill={P} fillOpacity={0.1} stroke={P} strokeOpacity={0.5} />
          <ellipse cx={200} cy={225} rx={50} ry={14} fill={V} fillOpacity={0.3} className="d-blink" />
          <line x1={140} y1={70} x2={260} y2={70} stroke={P} strokeDasharray="3 5" className="d-dash" />
          <Sat x={140} y={70} />
          <Sat x={260} y={70} className="d-sway" />
          <Label x={200} y={100} anchor="middle">Separation changes</Label>
          <Label x={200} y={252} anchor="middle">Mass change below</Label>
        </>
      )
    case 'laser':
      return (
        <>
          <path d="M0 200 L80 190 L150 205 L230 180 L310 195 L400 185 V260 H0Z" fill={F} fillOpacity={0.12} stroke={F} strokeOpacity={0.5} />
          <Sat x={200} y={36} />
          {[150, 200, 250].map((x) => (
            <line key={x} x1={200} y1={50} x2={x} y2={192} stroke={P} strokeWidth={1.5} strokeDasharray="2 8" className="d-dash" />
          ))}
          <Label x={20} y={240}>Ice surface elevation</Label>
          <Label x={260} y={120}>Laser pulses</Label>
        </>
      )
    case 'sar':
      return (
        <>
          <Sat x={80} y={40} />
          <path d="M80 54 L220 205 H360 Z" fill={P} fillOpacity={0.08} stroke={P} strokeOpacity={0.5} />
          <g className="d-scroll">
            {Array.from({ length: 28 }).map((_, i) => (
              <rect key={i} x={i * 20} y={205} width={20} height={35} fill={F} fillOpacity={0.05 + ((i * 13) % 7) * 0.04} />
            ))}
          </g>
          <Label x={230} y={196}>Side-looking radar</Label>
          <Label x={20} y={254}>Day, night, through clouds</Label>
        </>
      )
    case 'swath':
      return (
        <>
          <Sat x={200} y={36} />
          <path d="M200 50 L60 205 H160 Z M200 50 L240 205 H340 Z" fill={P} fillOpacity={0.1} stroke={P} strokeOpacity={0.5} />
          <rect x={0} y={205} width={400} height={55} fill={F} fillOpacity={0.05} />
          <path d="M0 240 C 60 220, 120 255, 180 230 S 300 215, 400 235" stroke={P} strokeWidth={4} fill="none" strokeOpacity={0.7} className="d-dash" strokeDasharray="12 6" />
          <Label x={20} y={196}>Wide swath</Label>
          <Label x={270} y={255}>River & lake heights</Label>
        </>
      )
    case 'spectrum':
      return (
        <>
          <Sat x={200} y={36} />
          <path d={SEA} fill={P} fillOpacity={0.12} stroke={P} />
          {Array.from({ length: 40 }).map((_, i) => (
            <rect key={i} x={60 + i * 7} y={110} width={4} height={70} fill={i < 20 ? P : V} fillOpacity={0.2 + (i % 5) * 0.12} className="d-bar" style={{ transformOrigin: `${62 + i * 7}px 180px` }} />
          ))}
          <Label x={60} y={100}>Hyperspectral color</Label>
        </>
      )
  }
}

export function MissionDiagram({ kind, label }: { kind: DiagramKind; label: string }) {
  const ref = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ paused: true })
        const q = gsap.utils.selector(ref)
        q('.d-pulse').forEach((el) => tl.fromTo(el, { y: 0 }, { y: Number(el.getAttribute('data-dist')) || 140, duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut' }, 0))
        tl.to(q('.d-scroll'), { x: -100, duration: 6, repeat: -1, ease: 'none' }, 0)
        tl.to(q('.d-dash'), { strokeDashoffset: -40, duration: 1.2, repeat: -1, ease: 'none' }, 0)
        tl.fromTo(q('.d-rise'), { y: 10, opacity: 0 }, { y: -30, opacity: 1, duration: 2, repeat: -1, stagger: { each: 0.3, repeat: -1 }, ease: 'sine.out' }, 0)
        tl.to(q('.d-blink'), { opacity: 0.25, duration: 1, repeat: -1, yoyo: true, stagger: { each: 0.12, repeat: -1, yoyo: true } }, 0)
        tl.to(q('.d-sway'), { x: 22, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' }, 0)
        tl.fromTo(q('.d-drift'), { x: -20, opacity: 0 }, { x: 40, opacity: 1, duration: 2.5, repeat: -1, stagger: { each: 0.5, repeat: -1 }, ease: 'none' }, 0)
        tl.to(q('.d-bar'), { scaleY: () => gsap.utils.random(0.2, 1), duration: 0.9, repeat: -1, repeatRefresh: true, yoyo: true, stagger: 0.03, ease: 'sine.inOut' }, 0)
        gsap.to(tl, { scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) } })
      })
    },
    { scope: ref },
  )

  return (
    <svg ref={ref} viewBox="0 0 400 260" role="img" aria-label={label} className="h-auto w-full overflow-visible font-sans">
      <defs>
        <pattern id={`grid-${kind}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke={F} strokeOpacity={0.05} />
        </pattern>
      </defs>
      <rect width={400} height={260} fill={`url(#grid-${kind})`} />
      <Body kind={kind} />
    </svg>
  )
}
