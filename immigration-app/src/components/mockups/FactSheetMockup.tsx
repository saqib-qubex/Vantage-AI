import { SampleBadgeLight } from '../ui'

const ROWS = [
  { label: 'First meeting', value: 'Austin, March 2019', status: 'Confirmed' },
  { label: 'Current address', value: '14 Willow Court, Oak Park, IL', status: 'Confirmed' },
  { label: 'Ceremony date', value: '14 June 2022', status: 'Confirmed' },
  { label: 'Prior entries', value: 'None on the sheet', status: 'Confirmed' },
]

export default function FactSheetMockup() {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-border bg-card text-left">
      <figcaption className="sr-only">
        Sample matter fact sheet with staff-confirmed dates, address, and relationship timeline. Fictional placeholder
        data.
      </figcaption>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <SampleBadgeLight />
          <span className="text-[12px] font-medium text-ink">Matter SAMPLE-4481</span>
        </div>
        <span className="text-[12px] text-stone">Priya Nair · paralegal</span>
      </div>
      <div className="px-4 py-3">
        <p className="text-[13px] font-medium text-ink">Elena Voss · marriage-based adjustment</p>
        <p className="mt-1 text-[12px] text-stone">Questions are drawn from this sheet only.</p>
      </div>
      <table className="w-full text-left text-[13px]">
        <thead className="bg-cream text-[11px] uppercase tracking-[0.12em] text-stone">
          <tr>
            <th className="px-4 py-2 font-medium">Field</th>
            <th className="px-4 py-2 font-medium">Confirmed fact</th>
            <th className="px-4 py-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(row => (
            <tr key={row.label} className="border-t border-border">
              <td className="px-4 py-2.5 text-stone">{row.label}</td>
              <td className="px-4 py-2.5 text-ink">{row.value}</td>
              <td className="px-4 py-2.5">
                <span className="rounded-full bg-tint px-2 py-0.5 text-[11px] font-medium text-forest">
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
