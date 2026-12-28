export function attachSpotlight(el: HTMLElement, color: string): void {
  const hoverOk = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  if (!hoverOk) return

  const overlay = document.createElement('span')
  overlay.className = 'rb-island rb-spotlight-root'
  overlay.setAttribute('aria-hidden', 'true')
  const glow = document.createElement('span')
  glow.className = 'rb-spotlight-glow'
  overlay.appendChild(glow)
  el.insertBefore(overlay, el.firstChild)

  let raf = 0
  let x = 0
  let y = 0
  let px = 0
  let py = 0
  let presence = 0
  let goal = 0
  let inside = false

  const paint = () => {
    glow.style.background = `radial-gradient(240px circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, ${color}, transparent 70%)`
    glow.style.opacity = String(presence)
  }

  const tick = () => {
    raf = 0
    x += (px - x) * 0.22
    y += (py - y) * 0.22
    presence += (goal - presence) * 0.16
    if (Math.abs(goal - presence) < 0.01) presence = goal
    paint()
    const moving = Math.abs(px - x) > 0.4 || Math.abs(py - y) > 0.4 || Math.abs(goal - presence) > 0.01
    if (moving || (inside && presence > 0)) raf = requestAnimationFrame(tick)
  }

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(tick)
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    px = event.clientX - rect.left
    py = event.clientY - rect.top
    inside = px >= 0 && py >= 0 && px <= rect.width && py <= rect.height
    goal = inside ? 1 : 0
    wake()
  }

  const onLeave = () => {
    inside = false
    goal = 0
    wake()
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  el.addEventListener('pointerleave', onLeave)
}

export {}
