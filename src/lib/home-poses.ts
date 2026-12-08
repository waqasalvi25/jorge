import type { SceneRig } from './scene-rig'

export type Pose = Omit<SceneRig, 'dragVelocity' | 'pointerX' | 'pointerY'>

const BASE: Pose = {
  camX: 0,
  camY: 0.4,
  camZ: 8.5,
  lookX: 0,
  lookY: 0,
  roll: 0,
  earthX: 0,
  earthY: 0,
  earthScale: 1,
  earthRotY: 0,
  satScale: 1,
  atmosphere: 1,
  warp: 0,
  data: 0,
  dataHue: 0,
}

const p = (overrides: Partial<Pose>): Pose => ({ ...BASE, ...overrides })

/** Camera + globe keyframes for each scene of the home film. Every tween uses fromTo between these. */
export function homePoses(desktop: boolean) {
  const deep = p({ camY: 0, camZ: 70, earthRotY: -1.4, satScale: 0.5, atmosphere: 1.5, warp: 0.35 })
  const arrival = p({ camZ: desktop ? 8.5 : 12.5, earthX: desktop ? 2.1 : 0, earthY: desktop ? 0 : 1.5, earthRotY: 0.2 })

  const horizonA = p({
    camZ: desktop ? 9 : 11,
    camY: 0.1,
    lookY: -0.3,
    earthY: desktop ? -5.1 : -4.6,
    earthScale: desktop ? 2.2 : 1.8,
    earthRotY: 0.9,
    satScale: 0.85,
    atmosphere: 1.7,
    roll: -0.06,
  })
  const horizonB = { ...horizonA, earthRotY: 4.2, roll: 0.06 }

  const chapter = (i: number) =>
    p({
      camX: desktop ? 0.4 : 0,
      camY: 0.6 - i * 0.5,
      camZ: desktop ? 5.9 - i * 0.25 : 10.5,
      lookX: desktop ? 0.9 : 0,
      earthX: desktop ? 2.15 : 0,
      earthY: desktop ? 0 : 1.9,
      earthRotY: 5.4 + i * 1.5,
      satScale: 1.15,
      atmosphere: [1.1, 2.4, 0.9][i],
      data: 1,
      dataHue: i,
    })

  const kineticA = p({
    camY: -1.6,
    camZ: desktop ? 11 : 13,
    lookY: 0.4,
    earthScale: 0.72,
    earthRotY: 10,
    satScale: 0.8,
    atmosphere: 1.4,
    data: 0.45,
    dataHue: 0,
    roll: 0.1,
  })
  const kineticB = { ...kineticA, earthRotY: 13, roll: -0.08, camY: -0.8 }

  const orbitA = p({
    camY: desktop ? 3.6 : 4,
    camZ: desktop ? 10.5 : 13,
    earthY: -0.4,
    earthScale: 0.85,
    earthRotY: 14,
    satScale: 2.4,
    atmosphere: 1.2,
    data: 0.25,
  })
  const orbitB = { ...orbitA, earthRotY: 17.5, camX: desktop ? -1.2 : 0 }

  const finale = p({ camY: 0.6, camZ: desktop ? 30 : 36, earthY: 0.55, earthRotY: 19, satScale: 1, atmosphere: 2 })

  return { deep, arrival, horizonA, horizonB, chapter, kineticA, kineticB, orbitA, orbitB, finale }
}

export function without<T extends object, K extends keyof T>(obj: T, ...keys: K[]): Omit<T, K> {
  const copy = { ...obj }
  keys.forEach((k) => delete copy[k])
  return copy
}
