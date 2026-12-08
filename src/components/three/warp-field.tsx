'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { SceneRig } from '@/lib/scene-rig'

const DEPTH = 90

const vertex = /* glsl */ `
  attribute float aTail;
  uniform float uTravel;
  uniform float uLen;
  varying float vFade;
  varying float vTail;
  void main() {
    vec3 p = position;
    float z = mod(p.z + uTravel, ${DEPTH.toFixed(1)}) - ${DEPTH.toFixed(1)};
    z -= aTail * uLen;
    vFade = smoothstep(${(-DEPTH).toFixed(1)}, ${(-DEPTH * 0.55).toFixed(1)}, z) * (1.0 - smoothstep(-5.0, -0.5, z));
    vTail = aTail;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, p.y, z, 1.0);
  }
`

const fragment = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uColor;
  varying float vFade;
  varying float vTail;
  void main() {
    float a = vFade * uOpacity * mix(1.0, 0.0, vTail);
    gl_FragColor = vec4(uColor, a);
  }
`

/** Hyperspace streaks locked to the camera. Speed and length follow `rig.warp`. */
export function WarpField({ rig, count = 1400 }: { rig: SceneRig; count?: number }) {
  const group = useRef<THREE.Group>(null)
  const travel = useRef(0)
  const warp = useRef(rig.warp)

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 6)
    const tail = new Float32Array(count * 2)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const r = 1.6 + Math.pow(Math.random(), 0.7) * 16
      const x = Math.cos(angle) * r
      const y = Math.sin(angle) * r
      const z = Math.random() * DEPTH
      pos.set([x, y, z, x, y, z], i * 6)
      tail.set([0, 1], i * 2)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aTail', new THREE.BufferAttribute(tail, 1))
    return g
  }, [count])

  const uniforms = useMemo(
    () => ({
      uTravel: { value: 0 },
      uLen: { value: 0.1 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color('#f0d48a') },
    }),
    [],
  )

  useFrame(({ camera }, delta) => {
    warp.current = THREE.MathUtils.lerp(warp.current, rig.warp, 1 - Math.exp(-delta * 3))
    const w = warp.current
    travel.current += delta * (1.5 + w * w * 110)
    uniforms.uTravel.value = travel.current
    uniforms.uLen.value = 0.15 + w * w * 9
    uniforms.uOpacity.value = Math.min(1, w * 1.6)
    if (group.current) {
      group.current.position.copy(camera.position)
      group.current.quaternion.copy(camera.quaternion)
      group.current.visible = w > 0.005
    }
  })

  return (
    <group ref={group}>
      <lineSegments geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  )
}
