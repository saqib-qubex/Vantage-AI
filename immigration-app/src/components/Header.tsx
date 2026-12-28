import { useState } from 'react'
import { HOME_HREF, WALKTHROUGH_HREF } from '../lib/cta'
import { PrimaryButton } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-obsidian/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-3">
        <a href={HOME_HREF} className="focus-dark shrink-0">
          <img src="/assets/logowhite.png" alt="VantageAI" height={32} className="h-8 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <a href="#platform" className="focus-dark text-[14px] font-medium text-cream/80 no-underline hover:text-cream visited:text-cream/80">
            Product
          </a>
          <a
            href="/immigration/"
            aria-current="page"
            className="focus-dark text-[14px] font-medium text-cream no-underline visited:text-cream"
          >
            Immigration Law
          </a>
          <a href="#ethics" className="focus-dark text-[14px] font-medium text-cream/80 no-underline hover:text-cream visited:text-cream/80">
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
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(v => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" className="text-lg leading-none">
            {open ? '×' : '☰'}
          </span>
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="border-t border-cream/10 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            <a href="#platform" className="focus-dark text-cream no-underline" onClick={() => setOpen(false)}>
              Product
            </a>
            <a href="/immigration/" aria-current="page" className="focus-dark text-cream no-underline">
              Immigration Law
            </a>
            <a href="#ethics" className="focus-dark text-cream no-underline" onClick={() => setOpen(false)}>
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
