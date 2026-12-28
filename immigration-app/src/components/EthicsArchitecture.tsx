import { Eyebrow, Reveal, Section } from './ui'

const COLUMNS = [
  {
    title: 'Supervision.',
    body: 'Only represented clients the firm invites can rehearse. Attorneys control assignments, visibility and readiness.',
  },
  {
    title: 'Confidentiality.',
    body: "Matter data stays in your firm's workspace. We never use client or matter data to train models. Access is role-based.",
  },
  {
    title: 'Consent & records.',
    body: 'Recording consent is logged for every session. Transcripts and reviews are kept with the matter.',
  },
]

const GUARDRAILS = [
  'Never invents facts or coaches a client toward a smoother story.',
  'Never predicts USCIS outcomes or approval odds.',
  'Pauses and flags the attorney when a client asks a legal-advice question.',
  'Pauses and flags the attorney when a new adverse fact surfaces, such as an undisclosed arrest or trip.',
]

export default function EthicsArchitecture() {
  return (
    <Section id="ethics" tone="cream" className="isolate">
      <Reveal>
        <Eyebrow>Ethics by design</Eyebrow>
        <h2 className="display-h2 mt-4 max-w-[16ch] text-ink">Guardrails a bar counsel would recognize.</h2>
      </Reveal>
      <div className="relative z-10 mt-12 grid min-w-0 gap-8 md:grid-cols-3">
        {COLUMNS.map(col => (
          <article key={col.title} className="rounded-[18px] border border-border bg-card p-6">
            <h3 className="font-display text-[28px] leading-tight text-ink">{col.title}</h3>
            <p className="mt-3 text-[16px] leading-7 text-stone">{col.body}</p>
          </article>
        ))}
      </div>
      <ul className="mt-10 space-y-3">
        {GUARDRAILS.map(item => (
          <li key={item} className="flex gap-3 rounded-[14px] border border-border bg-card px-4 py-3">
            <span
              className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-tint text-[11px] font-semibold text-forest"
              aria-hidden="true"
            >
              ✓
            </span>
            <span className="text-[16px] leading-7 text-ink">{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[14px] leading-6 text-stone">
        VantageAI is a practice tool for law firms. It does not provide legal advice and does not replace attorney
        judgment.
      </p>
    </Section>
  )
}
