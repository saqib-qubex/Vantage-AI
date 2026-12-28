import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const Silk = lazy(() => import('./reactbits/Silk'))

function StaticGradient({ className = '' }: { className?: string }) {
  return <div className={`static-silk absolute inset-0 ${className}`} aria-hidden="true" />
}

export default function HeroBackground() {
  const reduce = useReducedMotion()
  const hostRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (reduce) {
    return <StaticGradient />
  }

  return (
    <div ref={hostRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <StaticGradient />
      <div className="absolute inset-0 opacity-[0.35]">
        <Suspense fallback={null}>
          <Silk
            color="#14532D"
            speed={2}
            noiseIntensity={0.45}
            scale={1.1}
            rotation={0}
            sheen={0.25}
            depth={0.4}
            glow={0.15}
            mouseInteraction={false}
            clickRipple={false}
            paused={!visible}
          />
        </Suspense>
      </div>
      <div className="absolute inset-0 bg-obsidian/55" />
    </div>
  )
}
