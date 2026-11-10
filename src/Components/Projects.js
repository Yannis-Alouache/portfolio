import React from 'react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import Project from './Project'
import Case from './Case'
import projects from '../data/projects.json'
import { useLanguage } from '../i18n/LanguageContext.js'

function Projects() {
  const { t } = useLanguage()
  const [lead, ...rest] = projects

  return (
    <section className='section' id='projects'>
      <div className='container'>
        <SectionHeader
          title={t.projects.title}
          sub={t.projects.sub}
        />
        <Reveal>
          <Case {...lead} />
        </Reveal>
        <ul className='set project-index'>
          {rest.map((project, index) => (
            <li key={project.name}>
              <Reveal delay={(index % 2) * 60}>
                <Project {...project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Projects
