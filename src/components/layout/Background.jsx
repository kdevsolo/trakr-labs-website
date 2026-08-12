import { lazy, Suspense, useState } from 'react'

const AmbientField = lazy(() => import('../three/AmbientField'))

function supportsWebGl() {
  if (typeof window === 'undefined') return false
  if (window.navigator.webdriver) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const canvas = document.createElement('canvas')
  return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
}

export default function Background() {
  const [canRender3d] = useState(() => supportsWebGl())

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05060b]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 18%, rgba(99,102,241,0.22), transparent 36%), radial-gradient(circle at 82% 24%, rgba(168,85,247,0.18), transparent 34%), radial-gradient(circle at 55% 76%, rgba(20,184,166,0.13), transparent 38%)',
        }}
      />
      <div className="dot-grid absolute inset-0 opacity-15" />
      <div className="dot-grid absolute inset-0 animate-pulse-grid opacity-30 [mask-image:radial-gradient(ellipse_90%_70%_at_50%_5%,black,transparent_72%)]" />
      {canRender3d && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-70">
            <AmbientField />
          </div>
        </Suspense>
      )}
    </div>
  )
}
