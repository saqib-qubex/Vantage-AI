import type { CSSProperties } from 'react'
import './islands.css'
import { attachSpotlight } from './spotlight'

type HeadingPart = { text: string; className: string }

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const isMobile = () => window.matchMedia('(max-width: 768px)').matches
const fineHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

function alreadyMotion(el: Element): boolean {
  return el.hasAttribute('data-animate') || el.classList.contains('reveal')
}

function accessibleName(el: HTMLElement): string {
  return (el.textContent || '').replace(/\s+/g, ' ').trim()
}

function headingParts(el: HTMLElement): HeadingPart[] {
  const parts: HeadingPart[] = []
  el.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = (node.textContent || '').replace(/\s+/g, ' ').trim()
      if (text) parts.push({ text, className: '' })
      return
    }
    if (node instanceof HTMLElement) {
      const text = (node.textContent || '').replace(/\s+/g, ' ').trim()
      if (text) parts.push({ text, className: node.className })
    }
  })
  return parts.length ? parts : [{ text: accessibleName(el), className: '' }]
}

function wrapHeading(el: HTMLElement): HTMLElement {
  const source = document.createElement('span')
  source.className = 'rb-heading-source'
  source.setAttribute('aria-hidden', 'true')
  while (el.firstChild) source.appendChild(el.firstChild)
  const live = document.createElement('span')
  el.append(source, live)
  el.classList.add('rb-heading-host')
  return live
}

async function reactRoot() {
  const [{ createRoot }, { createElement }] = await Promise.all([import('react-dom/client'), import('react')])
  return { createRoot, createElement }
}

async function mountSilk(el: HTMLElement) {
  if (reduced() || isMobile()) return
  const [{ default: SilkHero }, { createRoot, createElement }] = await Promise.all([import('./SilkHero'), reactRoot()])
  const mount = document.createElement('div')
  el.appendChild(mount)
  createRoot(mount).render(createElement(SilkHero, { tone: el.dataset.rbTone || 'light' }))
  el.classList.add('rb-silk-ready')
}

async function mountBlur(el: HTMLElement) {
  if (reduced()) return
  const label = accessibleName(el)
  if (!label) return
  el.setAttribute('aria-label', label)
  const parts = headingParts(el)
  const live = wrapHeading(el)
  const [{ default: BlurHeading }, { createRoot, createElement }] = await Promise.all([
    import('./BlurHeading'),
    reactRoot(),
  ])
  createRoot(live).render(
    createElement(BlurHeading, {
      parts,
      onReady: () => el.classList.add('rb-heading-swapped'),
    }),
  )
}

async function mountSplit(el: HTMLElement) {
  if (reduced()) return
  const label = accessibleName(el)
  if (!label) return
  el.setAttribute('aria-label', label)
  const align = (getComputedStyle(el).textAlign || 'center') as CSSProperties['textAlign']
  const live = wrapHeading(el)
  const [{ default: SplitHeading }, { createRoot, createElement }] = await Promise.all([
    import('./SplitHeading'),
    reactRoot(),
  ])
  createRoot(live).render(
    createElement(SplitHeading, {
      text: label,
      textAlign: align,
      onReady: () => el.classList.add('rb-heading-swapped'),
    }),
  )
}

function mountSpotlight(el: HTMLElement) {
  if (reduced() || !fineHover()) return
  attachSpotlight(el, el.dataset.rbSpotlight || 'rgba(20,83,45,0.10)')
}

async function mountReveal(el: HTMLElement) {
  if (alreadyMotion(el) || el.closest('[data-animate], .reveal')) return
  if (reduced()) return
  const html = el.innerHTML
  el.replaceChildren()
  const mount = document.createElement('div')
  el.appendChild(mount)
  const [{ default: Reveal }, { createRoot, createElement }] = await Promise.all([import('./Reveal'), reactRoot()])
  createRoot(mount).render(createElement(Reveal, { html }))
}

function enhance() {
  document.querySelectorAll<HTMLElement>('[data-rb]').forEach((el) => {
    const kind = el.getAttribute('data-rb')
    if (kind === 'silk') void mountSilk(el)
    else if (kind === 'blur') void mountBlur(el)
    else if (kind === 'split') void mountSplit(el)
    else if (kind === 'spotlight') mountSpotlight(el)
    else if (kind === 'reveal') void mountReveal(el)
  })
}

declare global {
  interface Window {
    __rbIslands?: boolean
  }
}

if (!window.__rbIslands) {
  window.__rbIslands = true
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhance)
  } else {
    enhance()
  }
}
