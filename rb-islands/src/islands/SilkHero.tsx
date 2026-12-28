import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const Silk = lazy(() => import('../reactbits/Silk'))

type SilkHeroProps = {
  tone?: string
}

export default function SilkHero({ tone = 'light' }: SilkHeroProps) {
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

  if (reduce) return null

  const light = tone !== 'dark'

  return (
    <div ref={hostRef} className="rb-island" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: light ? 0.18 : 0.35,
        }}
      >
        <Suspense fallback={null}>
          <Silk
            color="#14532D"
            speed={2}
            noiseIntensity={0.4}
            scale={1.05}
            rotation={0}
            sheen={0.18}
            depth={0.35}
            glow={0.12}
            lightMode={light}
            mouseInteraction={false}
            clickRipple={false}
            paused={!visible}
          />
        </Suspense>
      </div>
    </div>
  )
}
