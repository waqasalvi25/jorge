'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { SceneRig } from '@/lib/scene-rig'

export const EARTH_RADIUS = 2

const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vPosition = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`

const atmosphereFragment = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform vec3 uColor;
  uniform float uPower;
  uniform float uIntensity;
  void main() {
    vec3 viewDir = normalize(-vPosition);
    float fresnel = pow(1.0 - abs(dot(viewDir, vNormal)), uPower);
    gl_FragColor = vec4(uColor, 1.0) * fresnel * uIntensity;
  }
`

const haloFragment = /* glsl */ `
  varying vec3 vNormal;
  uniform vec3 uColor;
  uniform float uIntensity;
  void main() {
    float intensity = pow(max(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 3.0);
    gl_FragColor = vec4(uColor, 1.0) * intensity * uIntensity;
  }
`

export function Earth({ spin = 0.04, rig }: { spin?: number; rig?: SceneRig }) {
  const cloudsRef = useRef<THREE.Mesh>(null)
  const [map, normal, specular, clouds] = useTexture([
    '/textures/earth_atmos_2048.jpg',
    '/textures/earth_normal_2048.jpg',
    '/textures/earth_specular_2048.jpg',
    '/textures/earth_clouds_1024.png',
  ])
  map.colorSpace = THREE.SRGBColorSpace
  clouds.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 8

  const rimUniforms = useMemo(
    () => ({ uColor: { value: new THREE.Color('#3f86e0') }, uPower: { value: 3.2 }, uIntensity: { value: 0.85 } }),
    [],
  )
  const haloUniforms = useMemo(() => ({ uColor: { value: new THREE.Color('#e4b340') }, uIntensity: { value: 0.85 } }), [])
  const normalScale = useMemo(() => new THREE.Vector2(0.85, 0.85), [])
  const specularColor = useMemo(() => new THREE.Color('#3b6ea8'), [])

  useFrame((_, delta) => {
    if (cloudsRef.current) cloudsRef.current.rotation.y += delta * spin * 0.35
    if (rig) {
      const k = 1 - Math.exp(-delta * 2.5)
      rimUniforms.uIntensity.value = THREE.MathUtils.lerp(rimUniforms.uIntensity.value, 0.9 * rig.atmosphere, k)
      haloUniforms.uIntensity.value = THREE.MathUtils.lerp(haloUniforms.uIntensity.value, 1.1 * rig.atmosphere, k)
    }
  })

  return (
    <group rotation={[0, 0, THREE.MathUtils.degToRad(23.4)]}>
      <mesh>
        <sphereGeometry args={[EARTH_RADIUS, 96, 96]} />
        <meshPhongMaterial map={map} normalMap={normal} normalScale={normalScale} specularMap={specular} specular={specularColor} shininess={18} />
      </mesh>
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[EARTH_RADIUS * 1.012, 72, 72]} />
        <meshPhongMaterial map={clouds} transparent opacity={0.55} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[EARTH_RADIUS * 1.02, 64, 64]} />
        <shaderMaterial
          vertexShader={atmosphereVertex}
          fragmentShader={atmosphereFragment}
          uniforms={rimUniforms}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[EARTH_RADIUS * 1.16, 64, 64]} />
        <shaderMaterial
          vertexShader={atmosphereVertex}
          fragmentShader={haloFragment}
          uniforms={haloUniforms}
          side={THREE.BackSide}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
