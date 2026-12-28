import { CONTACT_EMAIL, HOME_HREF } from '../lib/cta'

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-obsidian text-cream">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-16 md:grid-cols-5">
        <div>
          <a href={HOME_HREF} className="focus-dark inline-block">
            <img src="/assets/logowhite.png" alt="VantageAI" height={24} className="h-6 w-auto" />
          </a>
          <p className="mt-4 text-[14px] leading-6 text-cream/65">
            Firm-supervised AI for immigration practices. A product of QubeX, Inc.
          </p>
        </div>
        <div>
          <p className="text-[13px] font-medium text-cream">Product</p>
          <ul className="mt-3 space-y-2 text-[14px]">
            <li>
              <a href="#platform" className="focus-dark text-cream/70 no-underline hover:text-cream visited:text-cream/70">
                Platform
              </a>
            </li>
            <li>
              <a href="#rehearsal" className="focus-dark text-cream/70 no-underline hover:text-cream visited:text-cream/70">
                Interview rehearsal
              </a>
            </li>
            <li>
              <a href="#ethics" className="focus-dark text-cream/70 no-underline hover:text-cream visited:text-cream/70">
                Security
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-[13px] font-medium text-cream">Industries</p>
          <ul className="mt-3 space-y-2 text-[14px]">
            <li>
              <a href="/" className="focus-dark text-cream/70 no-underline hover:text-cream visited:text-cream/70">
                Medical &amp; Dental
              </a>
            </li>
            <li>
              <a
                href="/immigration/"
                aria-current="page"
                className="focus-dark text-cream no-underline hover:text-cream visited:text-cream"
              >
                Immigration Law
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-[13px] font-medium text-cream">Company</p>
          <ul className="mt-3 space-y-2 text-[14px]">
            <li>
              <a href={HOME_HREF} className="focus-dark text-cream/70 no-underline hover:text-cream visited:text-cream/70">
                VantageAI home
              </a>
            </li>
            <li>
              <a href="/privacy.html" className="focus-dark text-cream/70 no-underline hover:text-cream visited:text-cream/70">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms.html" className="focus-dark text-cream/70 no-underline hover:text-cream visited:text-cream/70">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-[13px] font-medium text-cream">Contact</p>
          <ul className="mt-3 space-y-2 text-[14px]">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="focus-dark text-cream/70 no-underline hover:text-cream visited:text-cream/70">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href="mailto:support@getvantage.tech" className="focus-dark text-cream/70 no-underline hover:text-cream visited:text-cream/70">
                support@getvantage.tech
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] border-t border-cream/10 px-6 py-8">
        <p className="text-[13px] leading-6 text-cream/55">
          VantageAI is a practice tool for law firms. It does not provide legal advice and does not replace attorney
          judgment.
        </p>
        <p className="mt-3 text-[13px] text-cream/45">&copy; 2026 QubeX, Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}
