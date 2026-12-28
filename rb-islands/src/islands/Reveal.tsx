import AnimatedContent from '../reactbits/AnimatedContent'
import { useReducedMotion } from '../hooks/useReducedMotion'

type RevealProps = {
  html: string
}

export default function Reveal({ html }: RevealProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div dangerouslySetInnerHTML={{ __html: html }} />
  }

  return (
    <div className="rb-island">
      <AnimatedContent
        distance={24}
        direction="vertical"
        duration={0.6}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        threshold={0.12}
        trigger="scroll"
        once
      >
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </AnimatedContent>
    </div>
  )
}
