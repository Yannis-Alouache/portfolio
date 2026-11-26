const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

let running = 0

/**
 * Scroll animé maison : plus ample et plus « cinématique » que le smooth natif,
 * avec une durée proportionnelle à la distance. Annulé dès que l'utilisateur
 * reprend la main (molette, tactile, clavier).
 */
export default function animateScrollTo(top, { duration } = {}) {
  const start = window.scrollY
  const distance = top - start

  if (Math.abs(distance) < 6) {
    window.scrollTo(0, top)
    return
  }

  const time = duration ?? Math.min(1200, Math.max(560, Math.abs(distance) * 0.55))
  const root = document.documentElement
  const previousBehavior = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'

  const token = ++running
  let frame = 0
  let done = false

  const finish = () => {
    if (done) return
    done = true
    cancelAnimationFrame(frame)
    root.style.scrollBehavior = previousBehavior
    window.removeEventListener('wheel', finish)
    window.removeEventListener('touchstart', finish)
    window.removeEventListener('keydown', onKeyDown)
  }

  const onKeyDown = event => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
      finish()
    }
  }

  window.addEventListener('wheel', finish, { passive: true })
  window.addEventListener('touchstart', finish, { passive: true })
  window.addEventListener('keydown', onKeyDown)

  const startTime = performance.now()

  const step = now => {
    if (token !== running) return finish()

    const progress = Math.min(1, (now - startTime) / time)
    window.scrollTo(0, Math.round(start + distance * easeInOutCubic(progress)))

    if (progress < 1) {
      frame = requestAnimationFrame(step)
    } else {
      finish()
    }
  }

  frame = requestAnimationFrame(step)
}
