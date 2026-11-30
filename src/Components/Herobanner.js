import React, { useCallback, useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { Link } from 'react-router-dom'
import { ArrowRight, DownloadSimple } from '@phosphor-icons/react'
import { useLanguage } from '../i18n/LanguageContext.js'
import { useResume } from '../i18n/resume.js'
import useInView from '../hooks/useInView.js'
import projects from '../data/projects.json'

/*
 * Anneau du hero : les cartes sont réparties sur un grand cercle dont le centre
 * est loin sous la section. On n'en voit que l'arc supérieur, et la rotation
 * du rotor les fait défiler vers la gauche en boucle.
 * Chaque projet du portfolio y figure une fois, puis la série est répétée.
 */
const ORBIT_CARDS = projects.map(project => ({
  id: project.name,
  title: project.name,
  meta: project.tags[0],
  // Vignette 640 px : les cartes de l'anneau font au plus 290 px de large.
  // L'image d'origine (1400 px) reste réservée aux cartes projets.
  image: require('../Assets/Images/' + (project.thumb || project.image)),
  href: project.link,
}))

// Série répétée 6 fois : anneau assez dense, et total pair pour que le
// défilement mobile (translateX(-50%)) reboucle sans saut visible.
const ORBIT_COUNT = ORBIT_CARDS.length * 6

const ORBIT = Array.from(
  { length: ORBIT_COUNT },
  (_, index) => ORBIT_CARDS[index % ORBIT_CARDS.length]
)

/*
 * Les cartes sont mémoïsées : survoler l'anneau ne rejoue plus le rendu des
 * 54 cartes, seule la classe de pause du rotor change.
 */
const OrbitCard = React.memo(function OrbitCard({ card, meta, onEnter, onLeave }) {
  const hoverProps = { onMouseEnter: onEnter, onMouseLeave: onLeave }

  return (
    <Link
      to={card.href}
      className='board-card orbit-card orbit-bite'
      tabIndex={-1}
      draggable={false}
      {...hoverProps}
    >
      <div className='bite-media'>
        <img src={card.image} alt='' draggable='false' decoding='async' />
      </div>
      <div className='bite-foot'>
        <span className='bite-title'>{card.title}</span>
        <span className='bite-meta'>{meta}</span>
      </div>
    </Link>
  )
})

function Herobanner() {
  const { t } = useLanguage()
  const resume = useResume()
  const [paused, setPaused] = useState(false)
  const [orbitRef, orbitInView] = useInView({ rootMargin: '160px 0px' })

  // Callbacks stables : la mémoïsation des 54 cartes tient sur le survol.
  const pauseOrbit = useCallback(() => setPaused(true), [])
  const resumeOrbit = useCallback(() => setPaused(false), [])

  return (
    <section className='canvas' id='top'>
      <div className='canvas-grid' aria-hidden='true' />
      <div className='canvas-glow' aria-hidden='true' />

      <div className='canvas-ruler' aria-hidden='true'>
        {Array.from({ length: 13 }, (_, index) => (
          <span key={index}>{index * 10}</span>
        ))}
      </div>

      <div className='canvas-core'>
        <h1 className='canvas-name'>
          Yannis
          <em>Alouache</em>
        </h1>

        <p className='canvas-role'>{t.hero.role}</p>

        <p className='canvas-sub'>{t.hero.sub}</p>

        <div className='canvas-actions'>
          <ScrollLink className='pill pill-solid' to='projects' smooth offset={-90} duration={700}>
            {t.hero.ctaProjects}
            <ArrowRight size={15} weight='bold' />
          </ScrollLink>
          <a className='pill' href={resume} target='_blank' rel='noreferrer'>
            <DownloadSimple size={15} weight='bold' />
            {t.hero.ctaResume}
          </a>
        </div>
      </div>

      <div className='canvas-orbit' aria-hidden='true' ref={orbitRef}>
        <div className='orbit-ring' />
        <div className={`orbit-rotor ${paused || !orbitInView ? 'is-paused' : ''}`}>
          {ORBIT.map((card, index) => (
            <div
              className='orbit-slot'
              key={`${card.id}-${index}`}
              style={{ '--a': `${(360 / ORBIT_COUNT) * index}deg` }}
            >
              <OrbitCard
                card={card}
                meta={t.projects.tags[card.meta] ?? card.meta}
                onEnter={pauseOrbit}
                onLeave={resumeOrbit}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Herobanner
