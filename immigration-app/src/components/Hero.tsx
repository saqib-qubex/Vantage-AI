import { WALKTHROUGH_HREF } from '../lib/cta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import BlurText from './reactbits/BlurText'
import HeroBackground from './HeroBackground'
import ReviewWorkspace from './mockups/ReviewWorkspace'
import { PrimaryButton, TextLink } from './ui'

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-obsidian text-cream">
      <HeroBackground />
      <div className="relative mx-auto grid max-w-[1200px] gap-12 px-6 pb-20 pt-16 md:grid-cols-12 md:gap-10 md:pb-28 md:pt-24">
        <div className="md:col-span-6">
          <p className="eyebrow text-mint">VantageAI for Immigration Law</p>
          {reduce ? (
            <h1 className="display-h1 mt-5 text-cream">
              Interview-ready clients. <em>Supervised</em> by you.
            </h1>
          ) : (
            <BlurText
              as="h1"
              className="display-h1 mt-5 text-cream"
              text="Interview-ready clients. Supervised by you."
              italicWords={['Supervised']}
              animateBy="words"
              direction="top"
              delay={80}
              stepDuration={0.32}
            />
          )}
          <p className="mt-6 max-w-[540px] text-[17px] leading-7 text-cream/75">
            Spoken interview rehearsal grounded in each client&apos;s confirmed facts, plus voice intake, a
            consultation scribe and an in-CRM assistant, built for solo and boutique immigration firms.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PrimaryButton href={WALKTHROUGH_HREF} onDark>
              Book a walkthrough
            </PrimaryButton>
            <TextLink href="#rehearsal" onDark>
              See how rehearsal works →
            </TextLink>
          </div>
          <p className="mt-6 text-[13px] leading-5 text-cream/55">
            Firm-supervised · Recording consent logged · Your matter data is never used to train models
          </p>
        </div>
        <div className="md:col-span-6">
          <ReviewWorkspace />
        </div>
      </div>
    </section>
  )
}
