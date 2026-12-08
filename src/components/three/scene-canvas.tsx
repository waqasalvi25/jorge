import { lazy, Suspense, useState, useSyncExternalStore } from 'react'
import { cn } from '@/lib/utils'
import type { EarthSceneProps } from './earth-scene'
import { useReducedMotion, useIsMobile } from '@/hooks/use-media'

const EarthScene = lazy(() => import('./earth-scene'))

let webglCache: boolean | null = null
function detectWebGL() {
  if (webglCache !== null) return webglCache
  try {
    const canvas = document.createElement('canvas')
    webglCache = !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    webglCache = false
  }
  return webglCache
}

const noop = () => () => {}

type SceneCanvasProps = Omit<EarthSceneProps, 'reduced' | 'lowPower' | 'onReady'> & { className?: string }

export function SceneCanvas({ className, ...props }: SceneCanvasProps) {
  const webgl = useSyncExternalStore(noop, detectWebGL, () => null)
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const [ready, setReady] = useState(false)

  return (
    <div className={cn('relative overflow-hidden bg-background', className)} aria-hidden="true">
      {webgl === false ? (
        <img src="/images/earthrise.png" alt="" className="absolute inset-0 size-full object-cover opacity-80" />
      ) : webgl ? (
        <div className={cn('absolute inset-0 transition-opacity duration-[1600ms]', ready ? 'opacity-100' : 'opacity-0')}>
          <Suspense fallback={null}>
            <EarthScene {...props} reduced={reduced} lowPower={mobile} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      ) : null}
      {!ready && webgl !== false && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-24 rounded-full border border-primary/30">
            <div className="size-full animate-[pulse-ring_1.8s_ease-out_infinite] rounded-full border border-primary/60" />
          </div>
        </div>
      )}
    </div>
  )
}
