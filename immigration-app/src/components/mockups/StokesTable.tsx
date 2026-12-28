import { SampleBadge } from '../ui'

const ROWS = [
  { q: 'Who woke up first on 14 June 2022?', a: 'Elena', b: 'Elena', mismatch: false },
  { q: 'Color of the bedroom bedspread?', a: 'Navy', b: 'Gray', mismatch: true },
  { q: 'Who usually makes coffee?', a: 'Daniel', b: 'Daniel', mismatch: false },
  { q: 'What time did guests leave the reception?', a: 'Around 10 p.m.', b: 'Around 10 p.m.', mismatch: false },
]

export default function StokesTable() {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-cream/12 bg-[#121a16] text-left">
      <figcaption className="sr-only">
        Sample Stokes comparison of Spouse A and Spouse B answers. One row, bedroom bedspread color, is marked as a
        mismatch. All names and answers are fictional.
      </figcaption>
      <div className="flex items-center justify-between gap-3 border-b border-cream/10 px-4 py-3">
        <div className="flex items-center gap-3">
          <SampleBadge />
          <span className="text-[12px] font-medium text-cream/80">Stokes · SAMPLE-4481</span>
        </div>
        <span className="text-[12px] text-cream/45">Solo rounds aligned</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-[13px]">
          <thead className="text-[11px] uppercase tracking-[0.12em] text-cream/50">
            <tr>
              <th className="px-4 py-2 font-medium">Question</th>
              <th className="px-4 py-2 font-medium">Spouse A · Elena</th>
              <th className="px-4 py-2 font-medium">Spouse B · Daniel</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(row => (
              <tr
                key={row.q}
                className={`border-t border-cream/10 ${row.mismatch ? 'bg-mint/10' : ''}`}
              >
                <td className="px-4 py-3 text-cream/80">{row.q}</td>
                <td className="px-4 py-3 text-cream">{row.a}</td>
                <td className="px-4 py-3">
                  <span className="text-cream">{row.b}</span>
                  {row.mismatch && (
                    <span className="ml-2 inline-flex items-center rounded-full border border-mint/40 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-mint">
                      Mismatch
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}
