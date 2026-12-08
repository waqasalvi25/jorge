'use client'

import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { SceneRig } from '@/lib/scene-rig'
import { EARTH_RADIUS } from './earth'

const SHELL = EARTH_RADIUS * 1.045

const vertex = /* glsl */ `
  attribute float aRand;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float lat = position.y / ${SHELL.toFixed(3)};
    float band = sin(lat * 7.0 - uTime * 1.4 + aRand * 0.8);
    float pulse = 0.25 + 0.75 * smoothstep(0.55, 1.0, band);
    vec3 n = normalize(normalMatrix * position);
    float facing = smoothstep(-0.05, 0.45, dot(n, normalize(-mv.xyz)));
    vAlpha = pulse * facing * uOpacity;
    gl_PointSize = uSize * uPixelRatio * (0.55 + aRand * 0.9) * (9.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

const fragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d) * vAlpha;
    gl_FragColor = vec4(uColor, a);
  }
`

const HUES = [new THREE.Color('#e4b340'), new THREE.Color('#f6f1e6'), new THREE.Color('#7a45d6')]

/** Fibonacci-distributed "measurement" points hugging the globe, with a sweeping scan band. */
export function DataShell({ rig, count = 2800 }: { rig: SceneRig; count?: number }) {
  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const rand = new Float32Array(count)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = golden * i
      pos.set([Math.cos(t) * r * SHELL, y * SHELL, Math.sin(t) * r * SHELL], i * 3)
      rand[i] = Math.random()
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))
    return g
  }, [count])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 2.6 },
      uPixelRatio: { value: 1 },
      uOpacity: { value: 0 },
      uColor: { value: HUES[0].clone() },
    }),
    [],
  )
  const target = useMemo(() => new THREE.Color(), [])

  useFrame((state, delta) => {
    const k = 1 - Math.exp(-delta * 2.5)
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uPixelRatio.value = state.gl.getPixelRatio()
    uniforms.uOpacity.value = THREE.MathUtils.lerp(uniforms.uOpacity.value, rig.data, k)
    const h = THREE.MathUtils.clamp(rig.dataHue, 0, 2)
    const i = Math.min(1, Math.floor(h))
    target.copy(HUES[i]).lerp(HUES[i + 1], h - i)
    uniforms.uColor.value.lerp(target, k)
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
