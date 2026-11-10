import React, { useEffect, useRef, useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { DownloadSimple, MapPin } from '@phosphor-icons/react'
import { useLanguage } from '../i18n/LanguageContext.js'
import resume from '../Assets/Pdf/CV.pdf'

/* Cible de repérage : la croix de registre d'une planche d'imprimerie. */
function RegistrationMark() {
  return (
    <svg className='hero-registration' width='28' height='28' viewBox='0 0 28 28' fill='none' aria-hidden='true'>
      <circle cx='14' cy='14' r='8' stroke='currentColor' strokeWidth='1' />
      <line x1='14' y1='0' x2='14' y2='28' stroke='currentColor' strokeWidth='1' />
      <line x1='0' y1='14' x2='28' y2='14' stroke='currentColor' strokeWidth='1' />
    </svg>
  )
}

function Herobanner() {
  const { t } = useLanguage()
  const yearsOfXp = Math.max(1, new Date().getFullYear() - 2023)

  const sheetRef = useRef(null)
  const strutRef = useRef(null)
  const [guides, setGuides] = useState(null)

  /* La page mesure sa propre composition : corps réel, position exacte de
     la ligne de base et hauteur de capitale, toutes lues dans le navigateur
     (strut aligné sur la baseline, TextMetrics pour la capitale). */
  useEffect(() => {
    const sheet = sheetRef.current
    const strut = strutRef.current
    if (!sheet || !strut) return undefined

    const measure = () => {
      const title = sheet.querySelector('.hero-title')
      if (!title) return
      const style = window.getComputedStyle(title)
      const size = Number.parseFloat(style.fontSize)
      if (!Number.isFinite(size) || size <= 0) return

      const sheetBox = sheet.getBoundingClientRect()
      const strutBox = strut.getBoundingClientRect()
      const baseline = Math.round(strutBox.top - sheetBox.top)

      let cap = null
      if (document.fonts && document.fonts.check(`400 ${size}px "Hedvig Letters Serif"`)) {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        ctx.font = `400 ${size}px "Hedvig Letters Serif"`
        cap = Math.round(ctx.measureText('H').actualBoundingBoxAscent)
      }

      setGuides({ size: Math.round(size), baseline, cap })
    }

    /* La mesure suit la fenêtre : chargement des fontes, resize et
       changement de boîte du titre (viewport de capture compris). */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure)
    }
    measure()
    window.addEventListener('resize', measure)
    const observer = new ResizeObserver(measure)
    observer.observe(sheet)
    if (sheet.querySelector('.hero-title')) observer.observe(sheet.querySelector('.hero-title'))
    return () => {
      window.removeEventListener('resize', measure)
      observer.disconnect()
    }
  }, [])

  return (
    <section className='hero proof'>
      <RegistrationMark />
      <div className='container hero-inner'>
        <div className='hero-sheet crop' ref={sheetRef}>
          <h1 className='hero-title'>
            Yannis Alouache
            <span className='hero-strut' ref={strutRef} aria-hidden='true' />
          </h1>
          {guides && (
            <>
              {guides.cap !== null && (
                <span
                  className='hero-guide hero-capline'
                  style={{ top: `${guides.baseline - guides.cap}px` }}
                  aria-hidden='true'
                />
              )}
              <span className='hero-guide hero-baseline' style={{ top: `${guides.baseline}px` }} aria-hidden='true' />
            </>
          )}
          <p className='hero-readout'>
            <span>Hedvig Letters Serif, 400</span>
            {guides && <span className='num'>corps {guides.size}&nbsp;px</span>}
            {guides && guides.cap !== null && <span className='num'>capitale {guides.cap}&nbsp;px</span>}
          </p>
        </div>

        <p className='hero-sub lead'>{t.hero.sub}</p>

        <div className='hero-actions'>
          <ScrollLink to='projects' smooth offset={-80} duration={600} className='btn btn-primary'>
            {t.hero.ctaProjects}
          </ScrollLink>
          <a href={resume} target='_blank' rel='noreferrer' className='btn btn-ghost'>
            <DownloadSimple size={16} weight='bold' /> {t.hero.ctaResume}
          </a>
        </div>

        <p className='hero-figure num'>
          8 {t.hero.statProjects.toLowerCase()}, 3 {t.hero.statFreelance.toLowerCase()}, {yearsOfXp}+ {t.hero.statYears.toLowerCase()}.
        </p>

        <div className='hero-meta'>
          <div>
            <span className='dot' aria-hidden='true' /> {t.hero.badge}
          </div>
          <div>{t.hero.role}</div>
          <div>Spring Boot, Angular, NestJS</div>
          <div className='hero-place'>
            <MapPin size={12} weight='bold' /> Lille, France
          </div>
        </div>
      </div>
    </section>
  )
}

export default Herobanner
