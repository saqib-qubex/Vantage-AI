import { SampleBadge } from '../ui'

const LINES = [
  { t: '00:12', who: 'Officer', text: 'When and where did you first meet?' },
  { t: '00:18', who: 'Elena Voss', text: 'We met at a conference in Austin, in March 2019.' },
  { t: '00:41', who: 'Officer', text: 'Who proposed, and where were you?' },
  { t: '00:47', who: 'Elena Voss', text: 'Daniel proposed in our kitchen in Oak Park, June 2021.' },
  { t: '01:08', who: 'Officer', text: 'What color is the bedspread in your bedroom?' },
  { t: '01:16', who: 'Elena Voss', text: 'Navy. We bought it last winter.' },
]

export default function ReviewWorkspace({ compact = false }: { compact?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-cream/12 bg-[#121a16] text-left shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)]">
      <figcaption className="sr-only">
        Sample attorney review workspace with a timestamped transcript on the left and a fact-sheet rubric on the
        right. All names and facts are fictional.
      </figcaption>
      <div className="flex items-center justify-between gap-3 border-b border-cream/10 px-4 py-3">
        <div className="flex items-center gap-3">
          <SampleBadge />
          <span className="text-[12px] font-medium tracking-wide text-cream/70">Attorney review · SAMPLE-4481</span>
        </div>
        <span className="hidden text-[12px] text-cream/45 sm:inline">Elena Voss · I-485 rehearsal</span>
      </div>
      <div className={`grid ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        <div className="border-cream/10 md:border-r">
          <p className="eyebrow px-4 pt-4 text-[10px] text-mint">Transcript</p>
          <ol className={`space-y-3 px-4 py-3 ${compact ? 'max-h-56 overflow-hidden' : 'max-h-[340px] overflow-auto'}`}>
            {LINES.map(line => (
              <li key={line.t} className="grid grid-cols-[44px_1fr] gap-3 text-[13px] leading-5">
                <span className="font-medium tabular-nums text-cream/40">{line.t}</span>
                <span>
                  <span className="font-medium text-cream/90">{line.who}</span>
                  <span className="mt-0.5 block text-cream/70">{line.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="bg-forest/25">
          <p className="eyebrow px-4 pt-4 text-[10px] text-mint">Rubric</p>
          <ul className="space-y-3 px-4 py-3">
            <li className="rounded-xl border border-cream/10 bg-obsidian/40 p-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-mint">Fact-sheet mismatch</p>
              <p className="mt-1 text-[13px] font-medium text-cream">First meeting city</p>
              <p className="mt-1 text-[12px] leading-5 text-cream/65">
                Sheet: Austin · This round: Dallas (flagged for attorney)
              </p>
            </li>
            <li className="rounded-xl border border-cream/10 bg-obsidian/40 p-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-cream/50">Unanswered</p>
              <p className="mt-1 text-[13px] font-medium text-cream">Shared residence end date</p>
              <p className="mt-1 text-[12px] leading-5 text-cream/65">No answer in this round.</p>
            </li>
            <li className="rounded-xl border border-cream/10 bg-obsidian/40 p-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-cream/50">Adverse-fact flag</p>
              <p className="mt-1 text-[13px] font-medium text-cream">None in this round</p>
              <p className="mt-1 text-[12px] leading-5 text-cream/65">Attorney is notified if a new fact surfaces.</p>
            </li>
          </ul>
        </div>
      </div>
    </figure>
  )
}
