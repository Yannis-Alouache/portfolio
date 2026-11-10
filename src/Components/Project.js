import React from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'

const BADGE_KEYS = {
  Freelance: 'freelance',
  'Projet perso': 'personal',
  'Projet étudiant': 'student',
}

/* Une rangée de l'index : vignette, nom, une ligne, étiquettes, appel. */
function Project({ name, description, tags, badge, image, link }) {
  const { t } = useLanguage()
  const badgeKey = BADGE_KEYS[badge]
  const badgeLabel = badgeKey ? t.projects.badges[badgeKey] : badge

  return (
    <a className='project-row' href={link}>
      <div className='project-row-media'>
        <img alt={name} src={require('../Assets/Images/' + image)} data-kind='product' loading='lazy' />
      </div>
      <div className='project-row-name'>
        <h3 className='project-row-title'>{name}</h3>
        {badgeLabel && (
          <span className={`project-badge ${badgeKey === 'freelance' ? 'freelance' : ''}`}>
            {badgeLabel}
          </span>
        )}
      </div>
      <p className='project-row-desc'>{t.projects.descriptions[name] ?? description}</p>
      <div className='project-row-meta'>
        {tags.map(tag => (
          <span className='tag' key={tag}>{t.projects.tags[tag] ?? tag}</span>
        ))}
        <span className='project-cta'>{t.projects.cta}</span>
      </div>
    </a>
  )
}

export default Project
