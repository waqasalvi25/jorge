'use client'

import { useMemo } from 'react'
import * as THREE from 'three'
import type { ThreeElements } from '@react-three/fiber'

function usePanelTexture() {
  return useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#0b1f4d'
    ctx.fillRect(0, 0, size, size)
    const cells = 8
    const step = size / cells
    for (let x = 0; x < cells; x++) {
      for (let y = 0; y < cells; y++) {
        const g = ctx.createLinearGradient(x * step, y * step, (x + 1) * step, (y + 1) * step)
        g.addColorStop(0, '#1d4fa8')
        g.addColorStop(1, '#0d2a63')
        ctx.fillStyle = g
        ctx.fillRect(x * step + 2, y * step + 2, step - 4, step - 4)
      }
    }
    ctx.strokeStyle = '#9fb8e6'
    ctx.lineWidth = 1
    ctx.strokeRect(1, 1, size - 2, size - 2)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [])
}

type SatelliteProps = ThreeElements['group'] & { variant?: 'classic' | 'compact' }

export function Satellite({ variant = 'classic', ...props }: SatelliteProps) {
  const panelTex = usePanelTexture()
  const gold = (
    <meshStandardMaterial color="#c99a3a" metalness={0.9} roughness={0.35} emissive="#3a2a08" emissiveIntensity={0.2} />
  )
  const steel = <meshStandardMaterial color="#c7ccd6" metalness={0.8} roughness={0.3} />
  const panelMat = (
    <meshStandardMaterial map={panelTex} metalness={0.6} roughness={0.28} emissive="#0a2a6b" emissiveIntensity={0.25} />
  )

  const panelLength = variant === 'compact' ? 0.9 : 1.3

  return (
    <group {...props}>
      {/* Bus */}
      <mesh castShadow>
        <boxGeometry args={[0.32, 0.36, 0.5]} />
        {gold}
      </mesh>
      <mesh position={[0, 0, 0.27]}>
        <boxGeometry args={[0.26, 0.3, 0.04]} />
        {steel}
      </mesh>
      {/* Instrument module */}
      <mesh position={[0, -0.24, 0.05]}>
        <cylinderGeometry args={[0.09, 0.11, 0.14, 16]} />
        {steel}
      </mesh>
      <mesh position={[0, -0.32, 0.05]}>
        <cylinderGeometry args={[0.05, 0.05, 0.03, 16]} />
        <meshStandardMaterial color="#0d1a2e" metalness={0.2} roughness={0.1} emissive="#1a4c7a" emissiveIntensity={0.6} />
      </mesh>

      {/* High-gain antenna dish */}
      <group position={[0, 0.3, -0.12]} rotation={[-0.6, 0, 0]}>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.14, 8]} />
          {steel}
        </mesh>
        <mesh position={[0, 0.16, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[0.16, 24, 12, 0, Math.PI * 2, 0, Math.PI / 4]} />
          <meshStandardMaterial color="#e9edf3" metalness={0.5} roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Solar arrays */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.16, 0, 0]}>
          <mesh position={[side * 0.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.015, 0.015, 0.24, 8]} />
            {steel}
          </mesh>
          <mesh position={[side * (0.24 + panelLength / 2), 0, 0]}>
            <boxGeometry args={[panelLength, 0.012, 0.42]} />
            {panelMat}
          </mesh>
          <mesh position={[side * (0.24 + panelLength / 2), -0.008, 0]}>
            <boxGeometry args={[panelLength + 0.02, 0.004, 0.44]} />
            {steel}
          </mesh>
        </group>
      ))}

      {/* Whip antenna */}
      <mesh position={[0.1, 0.1, -0.35]} rotation={[0.4, 0, 0]}>
        <cylinderGeometry args={[0.006, 0.006, 0.3, 6]} />
        {steel}
      </mesh>
    </group>
  )
}
