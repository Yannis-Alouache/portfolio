import React, { useEffect, useMemo, useRef, useState } from 'react'
import { CaretLeft, CaretRight, CaretDown } from '@phosphor-icons/react'
import { useLanguage } from '../i18n/LanguageContext.js'
import useScrollDirection from '../hooks/useScrollDirection.js'
import animateScrollTo from '../utils/scrollTo.js'

const SPARKS = [
  { x: -66, y: -12 },
  { x: -36, y: -30 },
  { x: -6, y: -34 },
  { x: 28, y: -28 },
  { x: 58, y: -8 },
  { x: 26, y: 18 },
  { x: -24, y: 20 },
]

function Island() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const [sparking, setSparking] = useState(false)
  const sparkTimer = useRef(null)
  const look = useScrollDirection()
  const rootRef = useRef(null)

  const sections = useMemo(
    () => [
      { id: 'top', label: t.nav.home },
      { id: 'about', label: t.nav.about },
      { id: 'skills', label: t.nav.skills },
      { id: 'projects', label: t.nav.projects },
      { id: 'ia', label: t.nav.ai },
      { id: 'contact', label: t.nav.contactCta },
    ],
    [t]
  )

  /**
   * Positions des sections mémorisées à part : le scroll ne lit plus le layout
   * (offsetTop/getBoundingClientRect) à chaque frame, ce qui évitait un recalcul
   * de mise en page forcé par frame. On ne remesure que lorsque la page bouge
   * vraiment (redimensionnement, chargement d'images, changement de langue).
   */
  const offsets = useRef(null)

  useEffect(() => {
    const node = id => (id === 'top' ? null : document.getElementById(id))

    const measureOffsets = () => {
      const positions = {}
      for (const section of sections) {
        const el = node(section.id)
        positions[section.id] = el ? el.getBoundingClientRect().top + window.scrollY : 0
      }
      offsets.current = positions
    }

    measureOffsets()

    let resizeTimer = 0
    const scheduleMeasure = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(measureOffsets, 120)
    }

    window.addEventListener('resize', scheduleMeasure)
    window.addEventListener('load', measureOffsets)

    // Le corps grandit quand une image ou une police arrive : on remesure
    // une fois le calme revenu, sans jamais toucher au layout pendant le scroll.
    let observer
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(scheduleMeasure)
      observer.observe(document.body)
    }
    if (document.fonts?.ready) document.fonts.ready.then(measureOffsets)

    let frame = 0

    const measure = () => {
      frame = 0
      const middle = window.scrollY + window.innerHeight * 0.42
      const positions = offsets.current || {}
      let index = 0
      sections.forEach((section, position) => {
        if ((positions[section.id] ?? 0) <= middle) index = position
      })
      setActive(previous => (previous === index ? previous : index))
    }

    // Une mesure par frame au maximum, même sur un scroll rapide.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(resizeTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', scheduleMeasure)
      window.removeEventListener('load', measureOffsets)
      observer?.disconnect()
    }
  }, [sections])

  // Fermeture du menu : clic à l'extérieur ou Échap.
  useEffect(() => {
    if (!open) return undefined

    const onPointerDown = event => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false)
    }
    const onKeyDown = event => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const goTo = index => {
    const target = sections[(index + sections.length) % sections.length]
    const node = target.id === 'top' ? null : document.getElementById(target.id)
    const top = node ? node.getBoundingClientRect().top + window.scrollY : 0

    // Étincelles + regard qui suit le saut
    setSparking(true)
    window.clearTimeout(sparkTimer.current)
    sparkTimer.current = window.setTimeout(() => setSparking(false), 1250)

    animateScrollTo(top)
  }

  useEffect(() => () => window.clearTimeout(sparkTimer.current), [])

  const current = sections[active]

  return (
    <div
      className={`island ${open ? 'is-open' : ''} ${sparking ? 'is-jumping' : ''}`}
      ref={rootRef}
      role='navigation'
      aria-label={t.island.hint}
    >
      <button
        type='button'
        className='island-trigger'
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
      >
        <span className='island-eyes' data-look={look} aria-hidden='true'>
          <span className='island-eye'>
            <i className='island-pupil' />
          </span>
          <span className='island-eye'>
            <i className='island-pupil' />
          </span>
        </span>

        <span className='island-hint'>{t.island.cta}</span>

        <CaretDown size={11} weight='bold' className='island-caret' />
      </button>

      <div className='island-clip'>
        <span className='island-current' key={current.id}>
          <span className='island-index'>{String(active + 1).padStart(2, '0')}</span>
          <span className='island-label'>{current.label}</span>
        </span>

        <span className='island-dashes' aria-hidden='true'>
          {sections.map((section, index) => (
            <i key={section.id} className={index <= active ? 'is-on' : ''} />
          ))}
        </span>

        <button
          type='button'
          className='island-arrow'
          onClick={() => goTo(active - 1)}
          aria-label={t.island.prev}
        >
          <CaretLeft size={13} weight='bold' />
        </button>

        <button
          type='button'
          className='island-arrow'
          onClick={() => goTo(active + 1)}
          aria-label={t.island.next}
        >
          <CaretRight size={13} weight='bold' />
        </button>
      </div>

      {sparking && (
        <span className='island-sparks' aria-hidden='true'>
          {SPARKS.map((spark, index) => (
            <i
              key={index}
              className='island-spark'
              style={{ '--dx': `${spark.x}px`, '--dy': `${spark.y}px`, '--i': index }}
            >
              ✦
            </i>
          ))}
        </span>
      )}
    </div>
  )
}

export default Island
