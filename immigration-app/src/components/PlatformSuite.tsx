import type { ReactNode } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SpotlightCard from './reactbits/SpotlightCard'
import { Eyebrow, Reveal, Section } from './ui'

const CARDS = [
  {
    title: 'Interview Rehearsal Agent',
    flagship: true,
    body: 'Clients practice their USCIS interview out loud, with an AI officer that asks questions from your staff-confirmed fact sheet. You assign the rounds and review the results.',
    href: '#rehearsal',
    link: 'Explore rehearsal',
  },
  {
    title: 'Mira — Voice Intake & Consultation Booking',
    flagship: false,
    body: "Mira answers inbound calls from prospective clients, identifies the inquiry type and preferred language, and books consultations straight onto your firm's calendar, so new matters don't stall in voicemail.",
  },
  {
    title: 'Aria — Consultation & Meeting Scribe',
    flagship: false,
    body: 'Aria turns consultations, prep sessions and internal strategy meetings into structured summaries and action items for attorney review. Stay present with your client instead of taking notes.',
  },
  {
    title: 'Healix — In-CRM Practice Assistant',
    flagship: false,
    body: 'Ask Healix about matters, call logs and client histories in your workspace, and prep for a consultation or interview in seconds.',
  },
]

function CardShell({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const className =
    'h-full rounded-[18px] border border-cream/12 bg-forest p-8 text-cream [--spotlight-card-surface:#14532D] [--spotlight-card-shadow:none]'

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <SpotlightCard className={className} spotlightColor="rgba(134,239,172,0.10)" theme="dark">
      {children}
    </SpotlightCard>
  )
}

export default function PlatformSuite() {
  return (
    <Section id="platform" tone="obsidian">
      <Reveal>
        <Eyebrow onDark>The platform</Eyebrow>
        <h2 className="display-h2 mt-4 max-w-[18ch] text-cream">One workspace for the whole client journey.</h2>
        <p className="mt-5 max-w-[640px] text-[17px] leading-7 text-cream/70">
          From the first phone call to the interview room, VantageAI handles the repetitive work so your attorneys can
          spend their time on judgment.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {CARDS.map(card => (
          <CardShell key={card.title}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-[28px] leading-tight text-cream">{card.title}</h3>
              {card.flagship && (
                <span className="shrink-0 rounded-full border border-mint/40 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-mint">
                  Flagship
                </span>
              )}
            </div>
            <p className="mt-4 text-[16px] leading-7 text-cream/75">{card.body}</p>
            {card.href && card.link && (
              <a href={card.href} className="focus-dark mt-6 inline-flex text-[14px] font-medium text-mint no-underline visited:text-mint">
                {card.link} →
              </a>
            )}
          </CardShell>
        ))}
      </div>
    </Section>
  )
}
