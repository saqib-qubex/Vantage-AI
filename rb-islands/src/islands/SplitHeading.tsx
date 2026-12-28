import SplitText from '../reactbits/SplitText'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useLayoutEffect, type CSSProperties } from 'react'

type SplitHeadingProps = {
  text: string
  textAlign?: CSSProperties['textAlign']
  onReady?: () => void
}

export default function SplitHeading({ text, textAlign = 'center', onReady }: SplitHeadingProps) {
  const reduce = useReducedMotion()

  useLayoutEffect(() => {
    if (!reduce) onReady?.()
  }, [reduce, onReady])

  if (reduce) return null

  return (
    <span className="rb-island rb-heading-live" aria-hidden="true">
      <SplitText
        tag="span"
        className="rb-split-live"
        text={text}
        splitType="words"
        delay={40}
        duration={0.45}
        textAlign={textAlign}
        trigger="view"
        loop={false}
        hoverEffect="none"
        from={{ y: 12, opacity: 1 }}
        to={{ y: 0, opacity: 1 }}
      />
    </span>
  )
}
