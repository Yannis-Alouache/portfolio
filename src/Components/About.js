import React from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useLanguage } from '../i18n/LanguageContext.js'
import avatar from '../Assets/Images/avatar-pixel.png'

const STACK = ['NestJS', 'Spring Boot', 'TypeScript', 'React', 'Angular', 'PostgreSQL', 'Docker', 'TDD']

function About() {
  const { t } = useLanguage()
  const [statOne, statTwo, statThree, statFour] = t.about.facts

  return (
    <section className='about' id='about'>
      <div className='shell'>
        <header className='block-head'>
          <p className='eyebrow'>
            <span className='eyebrow-line' />
            {t.about.kicker}
          </p>
          <h2 className='block-title'>
            {t.about.title} <em>{t.about.titleEm}</em>
          </h2>
        </header>

        <div className='bento'>
          <article className='bento-card bento-intro'>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <a className='status-cta bento-cta' href='#contact'>
              {t.about.cta}
              <ArrowUpRight size={14} weight='bold' />
            </a>
          </article>

          <figure className='bento-card bento-photo'>
            <img src={avatar} alt={t.hero.avatarAlt} />
            <figcaption>
              <span>Lille, FR</span>
              <span>{new Date().getFullYear()}</span>
            </figcaption>
          </figure>

          <div className='bento-card bento-stat'>
            <span className='stat-num'>{statOne.value}</span>
            <span className='stat-label'>{statOne.label}</span>
          </div>

          <div className='bento-card bento-stat'>
            <span className='stat-num'>{statTwo.value}</span>
            <span className='stat-label'>{statTwo.label}</span>
          </div>

          <div className='bento-card bento-stack'>
            <p className='mini-kicker'>{t.about.stackTitle}</p>
            <div className='stack-list'>
              {STACK.map(item => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className='bento-card bento-stat'>
            <span className='stat-num'>{statThree.value}</span>
            <span className='stat-label'>{statThree.label}</span>
          </div>

          <div className='bento-card bento-stat'>
            <span className='stat-num small'>{statFour.value}</span>
            <span className='stat-label'>{statFour.label}</span>
          </div>

          <div className='bento-card bento-status'>
            <div className='status-body'>
              <p className='mini-kicker'>{t.about.statusTitle}</p>
              <p className='status-text'>{t.about.status}</p>
            </div>
            <a className='status-cta' href='#contact'>
              {t.nav.contactCta}
              <ArrowUpRight size={14} weight='bold' />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
