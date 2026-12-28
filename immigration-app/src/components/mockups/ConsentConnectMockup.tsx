import { SampleBadgeLight } from '../ui'

export default function ConsentConnectMockup() {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-border bg-card text-left">
      <figcaption className="sr-only">
        Sample client invite screen showing recording consent logged, a microphone check, and English selected as the
        session language. Fictional placeholder data.
      </figcaption>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <SampleBadgeLight />
          <span className="text-[12px] font-medium text-ink">Secure invite · browser session</span>
        </div>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start gap-3 rounded-xl border border-border bg-cream p-3">
          <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-tint text-[11px] font-semibold text-forest">
            ✓
          </span>
          <div>
            <p className="text-[14px] font-medium text-ink">Recording consent logged</p>
            <p className="text-[12px] leading-5 text-stone">28 Dec 2026 · 09:14 CT · SAMPLE-4481</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-xl border border-border bg-cream p-3">
          <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-tint text-[11px] font-semibold text-forest">
            ✓
          </span>
          <div>
            <p className="text-[14px] font-medium text-ink">Microphone check</p>
            <p className="text-[12px] leading-5 text-stone">Input level is clear. No app to install.</p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-cream p-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-stone">Session language</p>
          <p className="mt-1 text-[14px] font-medium text-ink">English</p>
        </div>
      </div>
    </figure>
  )
}
