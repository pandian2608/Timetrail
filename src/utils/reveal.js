// Scroll-reveal for TimeTrail. One shared IntersectionObserver, no React state and no scroll listeners.
// Elements opt in with `ref={reveal} data-reveal`; the observer adds `data-in` when they enter the viewport
// (once), and CSS animates them (see styles/polish.css). Nothing is hidden unless JS ran and
// IntersectionObserver exists (the `reveal-on` class), so content never depends on this working.
const supported = typeof window !== 'undefined' && 'IntersectionObserver' in window
if (supported) document.documentElement.classList.add('reveal-on')

// Reveals are held while the cinematic intro covers the page, then released together so the first view
// animates in after the portal opens instead of behind it.
let locked = true
const pending = new Set()
let observer

const show = (els) =>
  els.forEach((el, i) => {
    if (!el.hasAttribute('data-rd')) el.style.setProperty('--rd', `${Math.min(i, 5) * 70}ms`)
    el.setAttribute('data-in', '')
  })

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .map((e) => e.target)
        hit.forEach((el) => observer.unobserve(el))
        if (locked) hit.forEach((el) => pending.add(el))
        else show(hit)
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    )
  }
  return observer
}

export function reveal(el) {
  if (!el) return undefined
  if (!supported) { el.setAttribute('data-in', ''); return undefined }
  getObserver().observe(el)
  return () => { observer?.unobserve(el); pending.delete(el) }
}

export function setRevealLocked(value) {
  locked = value
  if (!value && pending.size) {
    const els = [...pending].filter((el) => el.isConnected)
    pending.clear()
    requestAnimationFrame(() => show(els))
  }
}
