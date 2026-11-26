import React, { useMemo, useState } from 'react'
import Project from './Project'
import projects from '../data/projects.json'
import { useLanguage } from '../i18n/LanguageContext.js'

const BADGE_KEYS = {
  Freelance: 'freelance',
  'Projet perso': 'personal',
  'Projet étudiant': 'student',
}

function Projects() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState('all')

  const counts = useMemo(() => {
    const base = { all: projects.length, freelance: 0, personal: 0, student: 0 }
    for (const project of projects) {
      const key = BADGE_KEYS[project.badge]
      if (key) base[key] += 1
    }
    return base
  }, [])

  const filters = [
    { key: 'all', label: t.work.all },
    { key: 'freelance', label: t.projects.badges.freelance },
    { key: 'personal', label: t.projects.badges.personal },
    { key: 'student', label: t.projects.badges.student },
  ]

  const visible = filter === 'all' ? projects : projects.filter(project => BADGE_KEYS[project.badge] === filter)

  return (
    <section className='work' id='projects'>
      <div className='shell'>
        <header className='work-head'>
          <div>
            <p className='eyebrow'>
              <span className='eyebrow-line' />
              {t.work.kicker}
              <span className='eyebrow-count'>
                {String(projects.length).padStart(2, '0')} {t.work.count}
              </span>
            </p>
            <h2 className='block-title'>
              {t.work.titleMain}
              <em>{t.work.titleEm}</em>
            </h2>
          </div>

          <div className='work-filters' role='group' aria-label={t.work.title}>
            {filters.map(item => (
              <button
                key={item.key}
                type='button'
                className={`filter ${filter === item.key ? 'is-active' : ''}`}
                onClick={() => setFilter(item.key)}
                aria-pressed={filter === item.key}
              >
                {item.label}
                <span className='filter-count'>{counts[item.key]}</span>
              </button>
            ))}
          </div>
        </header>

        <div className='work-grid'>
          {visible.map((project, index) => (
            <Project
              key={project.name}
              project={project}
              index={index}
              featured={index === 0 && filter === 'all'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
