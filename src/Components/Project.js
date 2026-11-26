import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import ProjectVisual from './ProjectVisual'
import { useLanguage } from '../i18n/LanguageContext.js'

const BADGE_KEYS = {
  Freelance: 'freelance',
  'Projet perso': 'personal',
  'Projet étudiant': 'student',
}

function Project({ project, featured = false, index = 0 }) {
  const { t } = useLanguage()
  const { name, description, tags, badge, link } = project
  const badgeKey = BADGE_KEYS[badge]
  const badgeLabel = badgeKey ? t.projects.badges[badgeKey] : badge
  const summary = t.projects.descriptions[name] ?? description

  return (
    <Link to={link} className={`work-card ${featured ? 'is-featured' : ''}`}>
      <div className='work-media'>
        <ProjectVisual project={project} index={index} />
        <span className='work-open'>
          {t.work.hint} <ArrowUpRight size={14} weight='bold' />
        </span>
      </div>

      <div className='work-body'>
        <div className='work-topline'>
          {badgeLabel && <span className={`work-badge ${badgeKey || ''}`}>{badgeLabel}</span>}
          <span className='work-tagline'>
            {tags.map(tag => t.projects.tags[tag] ?? tag).join(' · ')}
          </span>
        </div>

        <h3 className='work-name'>{name}</h3>
        <p className='work-desc'>{summary}</p>

        <span className='work-cta'>
          {t.projects.cta} <ArrowUpRight size={15} weight='bold' />
        </span>
      </div>
    </Link>
  )
}

export default Project
