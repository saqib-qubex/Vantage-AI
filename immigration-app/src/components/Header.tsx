import { useEffect, useId, useRef, useState } from 'react'
import { HOME_HREF, WALKTHROUGH_HREF } from '../lib/cta'
import { PrimaryButton } from './ui'

const MEDICAL_COPY =
  'Automated patient operations for 1–5 provider practices: Mira, Healix, Aria & eligibility.'
const LAW_COPY =
  'Firm-supervised interview rehearsal, voice intake & consultation scribe for solo and boutique firms.'

function StethoscopeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <path
        d="M6.5 3.5v7a5.5 5.5 0 0 0 11 0V9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path d="M6.5 3.5H4.75M6.5 3.5h1.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="17.5" cy="9" r="2.25" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 16.5v1a4 4 0 0 0 4 4h.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="18.5" cy="21.5" r="1.75" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}

function ScaleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <path d="M12 3v17M8 20h8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M4 8h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M7 8 4 14h6L7 8ZM17 8l-3 6h6l-3-6Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)
  const industriesRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!industriesRef.current?.contains(event.target as Node)) {
        setIndustriesOpen(false)
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setIndustriesOpen(false)
      const toggle = industriesRef.current?.querySelector<HTMLButtonElement>('[aria-haspopup="true"]')
      toggle?.focus()
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  function openAndFocusFirst() {
    setIndustriesOpen(true)
    requestAnimationFrame(() => {
      industriesRef.current?.querySelector<HTMLAnchorElement>('[role="menuitem"]')?.focus()
    })
  }

  const panelOpen = industriesOpen

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-obsidian/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-3">
        <a href={HOME_HREF} className="focus-dark shrink-0">
          <img src="/assets/logowhite.png" alt="VantageAI" height={32} className="h-8 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <a
            href="#platform"
            className="focus-dark text-[14px] font-medium text-cream/80 no-underline hover:text-cream visited:text-cream/80"
          >
            Product
          </a>
          <div ref={industriesRef} className="group relative">
            <button
              type="button"
              className="focus-dark inline-flex items-center gap-1.5 text-[14px] font-medium text-cream/80 no-underline hover:text-cream"
              aria-expanded={panelOpen}
              aria-haspopup="true"
              aria-controls={menuId}
              onClick={() => setIndustriesOpen(open => !open)}
              onKeyDown={event => {
                if (event.key === 'ArrowDown' || event.key === 'Enter') {
                  event.preventDefault()
                  openAndFocusFirst()
                }
              }}
            >
              Industries
              <svg
                viewBox="0 0 12 12"
                className={`h-2.5 w-2.5 transition-transform group-hover:rotate-180 ${panelOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <div
              id={menuId}
              role="menu"
              className={`absolute left-0 top-[calc(100%+10px)] z-50 grid w-[min(540px,calc(100vw-3rem))] grid-cols-2 gap-2 rounded-[18px] border border-cream/12 bg-[#121a16] p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-[opacity,transform,visibility] motion-reduce:transition-none group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto ${
                panelOpen
                  ? 'visible translate-y-0 opacity-100'
                  : 'pointer-events-none invisible -translate-y-2 opacity-0'
              }`}
            >
              <a
                href="/"
                role="menuitem"
                className="focus-dark flex flex-col items-start gap-2 rounded-[14px] border border-cream/10 bg-obsidian p-4 text-cream no-underline transition-colors hover:border-mint/40 hover:bg-obsidian/80 visited:text-cream"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest/40 text-mint">
                  <StethoscopeIcon />
                </span>
                <strong className="text-[15px] font-semibold">Medical &amp; Dental</strong>
                <span className="text-[13px] leading-5 text-cream/65">{MEDICAL_COPY}</span>
              </a>
              <a
                href="/immigration/"
                role="menuitem"
                aria-current="page"
                className="focus-dark flex flex-col items-start gap-2 rounded-[14px] border border-mint/35 bg-forest/25 p-4 text-cream no-underline shadow-[inset_3px_0_0_#86efac] visited:text-cream"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest/50 text-mint">
                  <ScaleIcon />
                </span>
                <strong className="text-[15px] font-semibold">Law · Immigration</strong>
                <span className="text-[13px] leading-5 text-cream/65">{LAW_COPY}</span>
              </a>
            </div>
          </div>
          <a
            href="#ethics"
            className="focus-dark text-[14px] font-medium text-cream/80 no-underline hover:text-cream visited:text-cream/80"
          >
            Security
          </a>
        </nav>
        <div className="hidden md:block">
          <PrimaryButton href={WALKTHROUGH_HREF} onDark>
            Book a walkthrough
          </PrimaryButton>
        </div>
        <button
          type="button"
          className="focus-dark grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen(v => !v)}
        >
          <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" className="text-lg leading-none">
            {mobileOpen ? '×' : '☰'}
          </span>
        </button>
      </div>
      {mobileOpen && (
        <div id="mobile-nav" className="border-t border-cream/10 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            <a href="#platform" className="focus-dark text-cream no-underline" onClick={() => setMobileOpen(false)}>
              Product
            </a>
            <p className="m-0 text-[12px] font-medium uppercase tracking-[0.12em] text-cream/55">Industries</p>
            <a href="/" className="focus-dark pl-1 text-cream/80 no-underline visited:text-cream/80">
              Medical &amp; Dental
            </a>
            <a
              href="/immigration/"
              aria-current="page"
              className="focus-dark pl-1 text-cream no-underline visited:text-cream"
            >
              Law · Immigration
            </a>
            <a href="#ethics" className="focus-dark text-cream no-underline" onClick={() => setMobileOpen(false)}>
              Security
            </a>
            <PrimaryButton href={WALKTHROUGH_HREF} onDark>
              Book a walkthrough
            </PrimaryButton>
          </nav>
        </div>
      )}
    </header>
  )
}
