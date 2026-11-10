import React from 'react'
import Skill from './Skill'
import { useLanguage } from '../i18n/LanguageContext.js'

function Technologies({ technologies }) {
  const { t } = useLanguage()

  return (
    <section className='container detail-section'>
      <h2 className='detail-h2'>{t.detail.tech}</h2>
      <div className='skill-chips'>
        {technologies.map(technologie => (
          <Skill
            key={technologie.id}
            name={technologie.name}
            icon={technologie.image}
          />
        ))}
      </div>
    </section>
  )
}

export default Technologies
