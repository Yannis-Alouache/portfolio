import { useEffect, useRef, useState } from 'react'

/**
 * Suit la présence d'un élément dans le viewport.
 * Sert à mettre en pause les animations décoratives hors écran
 * (anneau du hero) : elles ne coûtent rien quand on lit le reste
 * de la page.
 */
export default function useInView({ rootMargin = '120px 0px', threshold = 0 } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      entries => {
        const entry = entries[0]
        if (entry) setInView(entry.isIntersecting)
      },
      { rootMargin, threshold }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin, threshold])

  return [ref, inView]
}
