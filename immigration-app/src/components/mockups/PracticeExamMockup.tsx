import { SampleBadgeLight } from '../ui'

export default function PracticeExamMockup() {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-border bg-card text-left">
      <figcaption className="sr-only">
        Sample session view contrasting Practice mode, which pauses to coach delivery, with Exam mode, which stays in
        character. Fictional placeholder data.
      </figcaption>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <SampleBadgeLight />
          <span className="text-[12px] font-medium text-ink">Live session · SAMPLE-4481</span>
        </div>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        <div className="rounded-xl border border-action/30 bg-tint p-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-action">Practice mode</p>
          <p className="mt-2 font-display text-[22px] leading-tight text-ink">Pause to coach</p>
          <p className="mt-2 text-[13px] leading-5 text-stone">
            After an answer, the session pauses with process notes: pacing, concise answers, filler words.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-cream p-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-stone">Exam mode</p>
          <p className="mt-2 font-display text-[22px] leading-tight text-ink">Stays in character</p>
          <p className="mt-2 text-[13px] leading-5 text-stone">
            The officer voice continues from start to finish, like a real interview. No mid-session coaching.
          </p>
        </div>
      </div>
    </figure>
  )
}
