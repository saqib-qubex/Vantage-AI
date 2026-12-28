import type { ReactNode } from 'react'
import AnimatedContent from './reactbits/AnimatedContent'

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <AnimatedContent distance={24} duration={0.6} threshold={0.2} once className={className}>
      {children}
    </AnimatedContent>
  )
}

export function Section({
  id,
  tone,
  children,
  className = '',
}: {
  id?: string
  tone: 'cream' | 'obsidian'
  children: ReactNode
  className?: string
}) {
  const dark = tone === 'obsidian'
  return (
    <section
      id={id}
      className={
        dark
          ? 'relative z-0 min-w-0 overflow-x-clip bg-obsidian text-cream'
          : 'relative z-0 min-w-0 overflow-x-clip bg-cream text-ink'
      }
    >
      {!dark && <div className="hairline-grid" aria-hidden="true" />}
      <div className={`relative mx-auto min-w-0 max-w-[1200px] px-6 py-20 md:py-32 ${className}`}>{children}</div>
    </section>
  )
}

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return <p className={`eyebrow ${onDark ? 'text-mint' : 'text-action'}`}>{children}</p>
}

export function PrimaryButton({
  href,
  children,
  onDark = false,
  onClick,
  className = '',
}: {
  href: string
  children: ReactNode
  onDark?: boolean
  onClick?: () => void
  className?: string
}) {
  const cls = onDark
    ? 'bg-cream text-ink hover:bg-white visited:text-ink focus-dark'
    : 'bg-action text-white hover:bg-forest visited:text-white focus-light'
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-[15px] font-medium no-underline transition-colors ${cls} ${className}`}
    >
      {children}
    </a>
  )
}

export function TextLink({
  href,
  children,
  onDark = false,
}: {
  href: string
  children: ReactNode
  onDark?: boolean
}) {
  const cls = onDark
    ? 'text-cream hover:text-mint visited:text-cream focus-dark'
    : 'text-action hover:text-forest visited:text-action focus-light'
  return (
    <a href={href} className={`inline-flex items-center gap-1 text-[15px] font-medium no-underline ${cls}`}>
      {children}
    </a>
  )
}

export function SampleBadge() {
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-mint/30 bg-black/20 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-mint">
      Sample data
    </span>
  )
}

export function SampleBadgeLight() {
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-border bg-cream px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-stone">
      Sample data
    </span>
  )
}
