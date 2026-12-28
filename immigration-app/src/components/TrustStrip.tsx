const ITEMS = [
  {
    title: 'Attorney-supervised.',
    body: 'Your firm assigns every session and reviews every result.',
  },
  {
    title: 'Aligned with ABA Formal Opinion 512.',
    body: 'Built for competence, confidentiality, client communication and supervision.',
  },
  {
    title: 'Consent first.',
    body: 'Recording consent is captured and logged before any session starts.',
  },
  {
    title: 'No training on your matters.',
    body: 'Client and matter data are never used to train AI models.',
  },
]

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-action">
      <path d={d} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const PATHS = [
  'M12 3l7 3v6c0 5-3.2 7.8-7 9-3.8-1.2-7-4-7-9V6l7-3z',
  'M7 12l3 3 7-7',
  'M12 8v4l3 2 M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  'M12 3v3m0 12v3M3 12h3m12 0h3M6 6l2 2m8 8 2 2m0-12-2 2M8 16l-2 2',
]

export default function TrustStrip() {
  return (
    <section className="relative border-y border-border bg-cream text-ink">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-12 md:grid-cols-4 md:gap-6 md:py-16">
        {ITEMS.map((item, i) => (
          <div key={item.title} className="flex gap-3">
            <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-card">
              <Icon d={PATHS[i]} />
            </div>
            <div>
              <p className="text-[15px] font-semibold leading-6 text-ink">{item.title}</p>
              <p className="mt-1 text-[15px] leading-6 text-stone">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
