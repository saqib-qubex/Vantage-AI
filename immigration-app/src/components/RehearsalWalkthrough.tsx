import { useState, type CSSProperties } from 'react'
import AssignRoundsMockup from './mockups/AssignRoundsMockup'
import ConsentConnectMockup from './mockups/ConsentConnectMockup'
import FactSheetMockup from './mockups/FactSheetMockup'
import PracticeExamMockup from './mockups/PracticeExamMockup'
import ReviewWorkspace from './mockups/ReviewWorkspace'
import Stepper, { Step } from './reactbits/Stepper'
import { Eyebrow, Reveal, Section } from './ui'

const STEPS = [
  {
    title: 'Confirm the facts.',
    body: 'Staff build the matter and confirm the fact sheet: dates, addresses, relationship timeline and eligibility answers. The agent asks questions from that sheet only.',
    mock: <FactSheetMockup />,
  },
  {
    title: 'Assign the rounds.',
    body: 'Choose the playbook and a sequence, such as Practice → Exam → Stokes. Set the officer style to standard or probing.',
    mock: <AssignRoundsMockup />,
  },
  {
    title: 'Client consents and connects.',
    body: 'Your client opens a secure invite, gives recording consent (which is logged), checks their mic, picks a language and starts a browser voice session.',
    mock: <ConsentConnectMockup />,
  },
  {
    title: 'Practice or Exam.',
    body: (
      <>
        <em>Practice mode</em> pauses to coach the client on the process. <em>Exam mode</em> stays in character from
        start to finish, like a real interview.
      </>
    ),
    mock: <PracticeExamMockup />,
  },
  {
    title: 'Attorney review.',
    body: 'Open the two-panel workspace: a searchable, timestamped transcript on one side and an expandable rubric of fact-sheet mismatches, unanswered questions and adverse-fact flags on the other. Then assign another round, mark the client ready or schedule live prep.',
    mock: <ReviewWorkspace compact />,
  },
]

export default function RehearsalWalkthrough() {
  const [step, setStep] = useState(1)

  return (
    <Section id="rehearsal" tone="cream">
      <Reveal>
        <Eyebrow>Interview rehearsal</Eyebrow>
        <h2 className="display-h2 mt-4 max-w-[18ch] text-ink">Rehearsal your firm designs, runs and reviews.</h2>
      </Reveal>
      <div
        className="mt-12"
        role="region"
        aria-label="Rehearsal walkthrough"
        onKeyDown={event => {
          if (event.key === 'ArrowRight') setStep(s => Math.min(5, s + 1))
          if (event.key === 'ArrowLeft') setStep(s => Math.max(1, s - 1))
        }}
      >
        <Stepper
          step={step}
          onStepChange={setStep}
          onFinalStepCompleted={() => setStep(1)}
          orientation="vertical"
          theme="light"
          accentColor="#15803D"
          width="100%"
          frame
          radius={18}
          backButtonText="Back"
          nextButtonText="Next"
          completeButtonText="Start over"
          className="rehearsal-stepper !w-full max-w-full"
          style={
            {
              '--stepper-frame': '#F4EFE4',
              '--stepper-frame-edge': '#E7E1D4',
              '--stepper-frame-highlight': '#FAF7F0',
              '--stepper-frame-shadow': 'none',
              '--stepper-tile': '#FAF7F0',
              '--stepper-tile-edge': '#E7E1D4',
              '--stepper-tile-highlight': '#FAF7F0',
              '--stepper-tile-shadow': 'none',
              '--stepper-well': '#FAF7F0',
              '--stepper-track': '#E7E1D4',
              '--stepper-ink': '#1C1917',
              '--stepper-muted': '#57534E',
              '--stepper-faint': '#E7E1D4',
              '--stepper-solid': '#15803D',
              '--stepper-solid-ink': '#ffffff',
              '--stepper-hover-fill': 'rgba(20, 83, 45, 0.06)',
            } as CSSProperties
          }
        >
          {STEPS.map(item => (
            <Step key={item.title} title={item.title}>
              <div className="max-w-3xl">
                <h3 className="font-display text-[28px] leading-tight text-ink">{item.title}</h3>
                <p className="mt-3 text-[16px] leading-7 text-stone">{item.body}</p>
                <div className="mt-5">{item.mock}</div>
              </div>
            </Step>
          ))}
        </Stepper>
      </div>
      <div className="mt-10 rounded-[18px] border border-border bg-card p-5 md:p-6">
        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-stone">Playbooks</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-tint px-3 py-1.5 text-[13px] font-medium text-forest">
            Available now: Marriage-based adjustment (I-130 / I-485)
          </span>
          <span className="rounded-full bg-tint px-3 py-1.5 text-[13px] font-medium text-forest">
            Available now: Stokes interview mode
          </span>
          <span className="rounded-full border border-border bg-cream px-3 py-1.5 text-[13px] text-stone">
            Next on the roadmap: Naturalization (N-400)
          </span>
          <span className="rounded-full border border-border bg-cream px-3 py-1.5 text-[13px] text-stone">
            Next on the roadmap: Removal of conditions (I-751)
          </span>
        </div>
      </div>
    </Section>
  )
}
