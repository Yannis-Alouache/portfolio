import React from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'

const BADGE_KEYS = {
  Freelance: 'freelance',
  'Projet perso': 'personal',
  'Projet étudiant': 'student',
}

/* Le projet phare, ouvert comme un cas : texte à gauche, capture à droite. */
function Case({ name, description, tags, badge, image, link }) {
  const { t } = useLanguage()
  const badgeKey = BADGE_KEYS[badge]
  const badgeLabel = badgeKey ? t.projects.badges[badgeKey] : badge

  return (
    <article className='project-case'>
      <a className='case-media' href={link} aria-label={`${name} : ${t.projects.cta}`}>
        <img
          alt={name}
          src={require('../Assets/Images/' + image)}
          data-kind='product'
          loading='lazy'
        />
      </a>
      <div className='case-body'>
        <div className='case-head'>
          <h3 className='case-name'>{name}</h3>
          {badgeLabel && (
            <span className={`project-badge ${badgeKey === 'freelance' ? 'freelance' : ''}`}>
              {badgeLabel}
            </span>
          )}
        </div>
        <p className='case-desc'>{t.projects.descriptions[name] ?? description}</p>
        <div className='project-tags'>
          {tags.map(tag => (
            <span className='tag' key={tag}>{t.projects.tags[tag] ?? tag}</span>
          ))}
        </div>
        <a className='project-cta' href={link}>
          {t.projects.cta}
        </a>
      </div>
    </article>
  )
}

export default Case
