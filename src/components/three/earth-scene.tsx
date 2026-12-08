'use client'

import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line, Stars } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, Noise, ToneMapping } from '@react-three/postprocessing'
import { BlendFunction, ToneMappingMode } from 'postprocessing'
import * as THREE from 'three'
import { Earth } from './earth'
import { Satellite } from './satellite'
import { WarpField } from './warp-field'
import { DataShell } from './data-shell'
import type { SceneRig } from '@/lib/scene-rig'

export type SceneVariant = 'hero' | 'missions' | 'mini'

type OrbitConfig = {
  radius: number
  tilt: [number, number, number]
  speed: number
  phase: number
  scale: number
  path?: boolean
  pair?: boolean
  compact?: boolean
}

const ORBITS: Record<SceneVariant, OrbitConfig[]> = {
  hero: [
    { radius: 2.95, tilt: [0.45, 0, 0.25], speed: 0.16, phase: 0.6, scale: 0.34, path: true },
    { radius: 3.6, tilt: [1.3, 0.2, -0.3], speed: 0.1, phase: 3.4, scale: 0.24, path: true, compact: true },
  ],
  mini: [{ radius: 2.8, tilt: [0.5, 0, 0.2], speed: 0.3, phase: 0, scale: 0.28 }],
  missions: [
    { radius: 2.7, tilt: [1.45, 0, 0.1], speed: 0.22, phase: 0.2, scale: 0.22, path: true, compact: true },
    { radius: 3.05, tilt: [0.35, 0, -0.4], speed: 0.15, phase: 2.1, scale: 0.26, path: true },
    { radius: 3.45, tilt: [0.95, 0.4, 0.6], speed: 0.12, phase: 4.2, scale: 0.24, path: true, pair: true, compact: true },
    { radius: 3.9, tilt: [-0.25, 0, 0.9], speed: 0.09, phase: 1.1, scale: 0.28, path: true },
  ],
}

function OrbitPath({ radius }: { radius: number }) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = []
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius))
    }
    return pts
  }, [radius])
  return <Line points={points} color="#e4b340" lineWidth={1} transparent opacity={0.38} dashed dashSize={0.12} gapSize={0.08} />
}

function OrbitingSatellite({ config, rig, reduced }: { config: OrbitConfig; rig?: SceneRig; reduced: boolean }) {
  const spinRef = useRef<THREE.Group>(null)
  const scaleRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (spinRef.current) spinRef.current.rotation.y -= delta * config.speed * (reduced ? 0.3 : 1)
    if (scaleRef.current && rig) {
      const s = THREE.MathUtils.lerp(scaleRef.current.scale.x, rig.satScale, 1 - Math.exp(-delta * 3))
      scaleRef.current.scale.setScalar(s)
    }
  })

  const sat = (offset: number) => (
    <group rotation={[0, offset, 0]}>
      <group position={[config.radius, 0, 0]}>
        <Satellite scale={config.scale} rotation={[0, 0, -Math.PI / 2]} variant={config.compact ? 'compact' : 'classic'} />
      </group>
    </group>
  )

  return (
    <group rotation={config.tilt}>
      <group ref={scaleRef}>
        {config.path && <OrbitPath radius={config.radius} />}
        <group ref={spinRef} rotation={[0, config.phase, 0]}>
          {sat(0)}
          {config.pair && sat(-0.28)}
        </group>
      </group>
    </group>
  )
}

function Rigged({ rig, variant, reduced, lowPower }: { rig?: SceneRig; variant: SceneVariant; reduced: boolean; lowPower: boolean }) {
  const earthGroup = useRef<THREE.Group>(null)
  const spinGroup = useRef<THREE.Group>(null)
  const lookTarget = useMemo(() => new THREE.Vector3(), [])
  const camTarget = useMemo(() => new THREE.Vector3(), [])
  const smooth = useRef({ roll: 0, lookX: 0, lookY: 0, pX: 0, pY: 0 })

  useFrame((state, delta) => {
    const k = 1 - Math.exp(-delta * 2.2)
    const s = smooth.current
    if (rig) {
      s.pX = THREE.MathUtils.lerp(s.pX, rig.pointerX, 1 - Math.exp(-delta * 4))
      s.pY = THREE.MathUtils.lerp(s.pY, rig.pointerY, 1 - Math.exp(-delta * 4))
      camTarget.set(rig.camX + s.pX * 0.45, rig.camY + s.pY * 0.3, rig.camZ)
      state.camera.position.lerp(camTarget, k)
      s.lookX = THREE.MathUtils.lerp(s.lookX, rig.lookX, k)
      s.lookY = THREE.MathUtils.lerp(s.lookY, rig.lookY, k)
      s.roll = THREE.MathUtils.lerp(s.roll, rig.roll, k)
      lookTarget.set(s.lookX, s.lookY, 0)
      state.camera.lookAt(lookTarget)
      state.camera.rotateZ(s.roll)

      if (earthGroup.current) {
        const g = earthGroup.current
        g.position.x = THREE.MathUtils.lerp(g.position.x, rig.earthX, k)
        g.position.y = THREE.MathUtils.lerp(g.position.y, rig.earthY, k)
        g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, rig.earthScale, k))
        g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, rig.earthRotY, k)
      }
      rig.dragVelocity *= Math.pow(0.04, delta)
    }
    if (spinGroup.current) {
      spinGroup.current.rotation.y += delta * (reduced ? 0.015 : 0.045) + (rig?.dragVelocity ?? 0)
    }
  })

  return (
    <>
      <group ref={earthGroup}>
        <group ref={spinGroup}>
          <Earth rig={rig} />
          {rig && <DataShell rig={rig} count={lowPower ? 1400 : 2800} />}
        </group>
        {ORBITS[variant].map((config, i) => (
          <OrbitingSatellite key={i} config={config} rig={variant === 'hero' ? rig : undefined} reduced={reduced} />
        ))}
      </group>
      {rig && !reduced && <WarpField rig={rig} count={lowPower ? 600 : 1400} />}
    </>
  )
}

export type EarthSceneProps = {
  rig?: SceneRig
  variant?: SceneVariant
  reduced?: boolean
  lowPower?: boolean
  onReady?: () => void
}

export default function EarthScene({ rig, variant = 'hero', reduced = false, lowPower = false, onReady }: EarthSceneProps) {
  const initial: [number, number, number] = rig ? [rig.camX, rig.camY, rig.camZ] : [0, 0.6, variant === 'mini' ? 9.5 : 10]

  return (
    <Canvas
      dpr={lowPower ? [1, 1.25] : [1, 1.6]}
      camera={{ position: initial, fov: 40, near: 0.1, far: 300 }}
      gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.15
      }}
    >
      <color attach="background" args={['#09070f']} />
      <ambientLight intensity={0.07} color="#9fb8ff" />
      <directionalLight position={[7, 2.5, 5]} intensity={2.8} color="#fff6e8" />
      <directionalLight position={[-6, -2, -4]} intensity={0.25} color="#6b5cff" />
      <Stars radius={90} depth={60} count={lowPower ? 1500 : 4500} factor={3.2} saturation={0} fade speed={reduced ? 0 : 0.6} />
      <Suspense fallback={null}>
        <Rigged rig={rig} variant={variant} reduced={reduced} lowPower={lowPower} />
        <ReadySignal onReady={onReady} />
      </Suspense>
      {!lowPower && (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.32} luminanceSmoothing={0.25} radius={0.7} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          <Vignette offset={0.28} darkness={0.75} />
          <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.35} />
        </EffectComposer>
      )}
    </Canvas>
  )
}

function ReadySignal({ onReady }: { onReady?: () => void }) {
  const fired = useRef(false)
  useFrame(() => {
    if (!fired.current) {
      fired.current = true
      onReady?.()
    }
  })
  return null
}
