import StokesTable from './mockups/StokesTable'
import { Reveal, Section } from './ui'

export default function StokesShowcase() {
  return (
    <Section id="stokes" tone="obsidian">
      <Reveal>
        <h2 className="display-h2 max-w-[18ch] text-cream">See where the stories diverge before the officer does.</h2>
      </Reveal>
      <div className="mt-12 flex min-w-0 flex-col gap-10 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="min-w-0 w-full max-w-full lg:col-span-7">
          <p className="eyebrow text-mint">Stokes mode</p>
          <p className="mt-3 max-w-[520px] text-[16px] leading-7 text-cream/75">
            Each spouse completes a solo round. Their answers line up question by question, so you can see the
            differences at a glance.
          </p>
          <div className="mt-6 min-w-0 w-full max-w-full">
            <StokesTable />
          </div>
        </div>
        <div className="flex min-w-0 w-full max-w-full flex-col gap-4 lg:col-span-5">
          <p className="eyebrow text-mint">Split visibility</p>
          <article className="rounded-[18px] border border-cream/12 bg-forest p-6">
            <h3 className="font-display text-[26px] leading-tight text-cream">What your client sees</h3>
            <p className="mt-3 text-[16px] leading-7 text-cream/75">
              Process and delivery coaching: pacing, concise answers, filler words and topics to review. Never legal
              advice or approval odds.
            </p>
          </article>
          <article className="rounded-[18px] border border-cream/12 bg-[#121a16] p-6">
            <h3 className="font-display text-[26px] leading-tight text-cream">What your attorneys see</h3>
            <p className="mt-3 text-[16px] leading-7 text-cream/75">
              The full report: fact-sheet mismatches, adverse-fact flags, unanswered questions and the transcript.
            </p>
          </article>
        </div>
      </div>
    </Section>
  )
}
