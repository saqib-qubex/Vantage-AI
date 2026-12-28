import { SampleBadgeLight } from '../ui'

export default function AssignRoundsMockup() {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-border bg-card text-left">
      <figcaption className="sr-only">
        Sample round assignment screen with a marriage-based playbook, Practice then Exam then Stokes sequence, and
        officer style set to probing. Fictional placeholder data.
      </figcaption>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <SampleBadgeLight />
          <span className="text-[12px] font-medium text-ink">Assign rounds</span>
        </div>
        <span className="text-[12px] text-stone">Elena Voss</span>
      </div>
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-stone">Playbook</span>
          <span className="mt-2 flex items-center justify-between rounded-xl border border-border bg-cream px-3 py-2.5 text-[14px] text-ink">
            Marriage-based adjustment (I-130 / I-485)
          </span>
        </label>
        <label className="block">
          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-stone">Officer style</span>
          <span className="mt-2 flex gap-2">
            <span className="rounded-full border border-border bg-cream px-3 py-1.5 text-[13px] text-stone">
              Standard
            </span>
            <span className="rounded-full bg-action px-3 py-1.5 text-[13px] font-medium text-white">Probing</span>
          </span>
        </label>
      </div>
      <div className="px-4 pb-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-stone">Sequence</p>
        <ol className="mt-2 flex flex-wrap gap-2">
          {['1. Practice', '2. Exam', '3. Stokes'].map((step, i) => (
            <li
              key={step}
              className={`rounded-full px-3 py-1.5 text-[13px] ${
                i === 0 ? 'bg-tint font-medium text-forest' : 'border border-border bg-cream text-ink'
              }`}
            >
              {step}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  )
}
