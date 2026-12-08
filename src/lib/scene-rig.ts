/**
 * Mutable rig shared between GSAP (which tweens these numbers on scroll)
 * and the R3F render loop (which eases the camera/earth toward them every frame).
 * Kept outside React state so scroll never triggers re-renders.
 */
export type SceneRig = {
  camX: number
  camY: number
  camZ: number
  lookX: number
  lookY: number
  roll: number
  earthX: number
  earthY: number
  earthScale: number
  earthRotY: number
  satScale: number
  /** Atmosphere glow multiplier. 1 = default. */
  atmosphere: number
  /** 0..1 hyperspace star streaks. */
  warp: number
  /** 0..1 opacity of the satellite measurement point shell. */
  data: number
  /** 0 = ocean cyan, 1 = atmosphere white, 2 = land amber. */
  dataHue: number
  dragVelocity: number
  pointerX: number
  pointerY: number
}

export type RigPose = Partial<Omit<SceneRig, 'dragVelocity' | 'pointerX' | 'pointerY'>>

export function createRig(overrides: Partial<SceneRig> = {}): SceneRig {
  return {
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
    dragVelocity: 0,
    pointerX: 0,
    pointerY: 0,
    ...overrides,
  }
}
