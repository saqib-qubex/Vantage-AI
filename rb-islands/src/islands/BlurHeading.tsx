import BlurText from '../reactbits/BlurText'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useLayoutEffect } from 'react'

type Part = { text: string; className: string }

type BlurHeadingProps = {
  parts: Part[]
  onReady?: () => void
}

const FROM = { filter: 'blur(6px)', opacity: 1, y: 8 }
const TO = [{ filter: 'blur(0px)', opacity: 1, y: 0 }]

export default function BlurHeading({ parts, onReady }: BlurHeadingProps) {
  const reduce = useReducedMotion()

  useLayoutEffect(() => {
    if (!reduce) onReady?.()
  }, [reduce, onReady])

  if (reduce) return null

  const wordCount = parts.reduce((n, part) => n + part.text.split(/\s+/).filter(Boolean).length, 0)
  const delay = wordCount > 1 ? Math.min(90, Math.floor(320 / Math.max(1, wordCount - 1))) : 0

  return (
    <span className="rb-island rb-heading-live" aria-hidden="true">
      {parts.map((part) => (
        <BlurText
          key={`${part.className}:${part.text}`}
          as="span"
          className={part.className}
          text={part.text}
          animateBy="words"
          direction="top"
          trigger="load"
          loop={false}
          delay={delay}
          stepDuration={0.28}
          blur={6}
          distance={8}
          animationFrom={FROM}
          animationTo={TO}
        />
      ))}
    </span>
  )
}
