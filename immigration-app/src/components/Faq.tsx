import { Eyebrow, Section } from './ui'

const FAQS = [
  {
    q: 'What does the firm get?',
    a: 'Interview-ready clients. Consults on the calendar. The consult already written. You keep professional judgment. Never legal advice.',
  },
  {
    q: 'Is this legal advice?',
    a: 'No. VantageAI never gives legal advice or predicts outcomes. When a client asks a legal question, the session pauses and flags it for the attorney.',
  },
  {
    q: 'Does the agent coach clients on what to say?',
    a: 'No. It asks questions based only on your confirmed fact sheet and coaches delivery and process. It never suggests substantive answers.',
  },
  {
    q: 'How does this fit ABA Formal Opinion 512?',
    a: 'Your attorneys supervise every session, consent is logged, client data is never used for training, and clients only see process feedback. Your firm keeps its own professional judgment and obligations.',
  },
  {
    q: 'Which interviews are supported?',
    a: 'Marriage-based adjustment (I-130 / I-485) and Stokes interviews today. Naturalization (N-400) and I-751 are next.',
  },
  {
    q: 'What languages are supported?',
    a: 'English is supported today. Additional languages are available depending on firm configuration — contact us for current language support.',
  },
  {
    q: 'Do clients need to install anything?',
    a: 'No. Sessions run in the browser from a secure invite.',
  },
  {
    q: 'Is our data used to train AI?',
    a: 'No. Client and matter data are never used to train models.',
  },
  {
    q: 'Can we use Mira, Aria or Healix without rehearsal?',
    a: 'Yes. Each part of the platform works on its own, and they work best together.',
  },
]

export default function Faq() {
  return (
    <Section id="faq" tone="cream">
      <Eyebrow>Questions</Eyebrow>
      <h2 className="display-h2 mt-4 text-ink">FAQ</h2>
      <div className="mt-10 divide-y divide-border border-y border-border">
        {FAQS.map(item => (
          <details key={item.q} className="faq-item group py-5">
            <summary className="focus-light flex items-center justify-between gap-4 text-[18px] font-medium text-ink">
              {item.q}
            </summary>
            <p className="mt-3 max-w-[720px] pr-10 text-[16px] leading-7 text-stone">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
