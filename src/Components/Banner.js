import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.js'

function Banner({ name, description, link, github, image }) {
  const { t } = useLanguage()

  return (
    <section className='detail-hero proof'>
      <div className='container detail-grid'>
        <div className='detail-intro'>
          <Link to='/' className='back-link'>
            {t.detail.back}
          </Link>
          <h1 className='detail-title'>{name}</h1>
          <p className='detail-desc'>{t.details[name] ?? description}</p>
          <div className='detail-actions'>
            {link ? (
              <a className='btn btn-primary' href={link} target='_blank' rel='noreferrer'>
                {t.detail.visit}
              </a>
            ) : (
              <span className='project-badge'>{t.detail.notHosted}</span>
            )}
            {github && (
              <a className='btn btn-ghost' href={github} target='_blank' rel='noreferrer'>
                {t.detail.viewGithub}
              </a>
            )}
          </div>
        </div>
        {image && (
          <div className='detail-media'>
            <img alt={name} src={require('../Assets/Images/' + image)} data-kind='product' fetchpriority='high' />
          </div>
        )}
      </div>
    </section>
  )
}

export default Banner
