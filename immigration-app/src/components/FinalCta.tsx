import { CONTACT_EMAIL, WALKTHROUGH_HREF } from '../lib/cta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SplitText from './reactbits/SplitText'
import { PrimaryButton, TextLink } from './ui'

const HEADLINE = "Prepare every client the way you'd prepare them yourself."

export default function FinalCta() {
  const reduce = useReducedMotion()

  return (
    <section id="cta" className="relative overflow-hidden bg-obsidian text-cream">
      <div className="static-silk absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-obsidian/40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1200px] px-6 py-20 md:py-32">
        {reduce ? (
          <h2 className="display-h2 max-w-[16ch] text-cream">{HEADLINE}</h2>
        ) : (
          <SplitText
            tag="h2"
            className="display-h2 max-w-[16ch] text-cream"
            text={HEADLINE}
            splitType="words"
            delay={30}
            duration={0.45}
            textAlign="left"
            threshold={0.2}
          />
        )}
        <p className="mt-6 max-w-[560px] text-[17px] leading-7 text-cream/75">
          See a rehearsal round, the attorney review and the full platform in a 30-minute walkthrough.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <PrimaryButton href={WALKTHROUGH_HREF} onDark>
            Book a walkthrough
          </PrimaryButton>
          <TextLink href={`mailto:${CONTACT_EMAIL}`} onDark>
            Email us → {CONTACT_EMAIL}
          </TextLink>
        </div>
      </div>
    </section>
  )
}
