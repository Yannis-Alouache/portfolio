import React from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'
import { useResume } from '../i18n/resume.js'

function Footer() {
  const { t } = useLanguage()
  const resume = useResume()
  const year = new Date().getFullYear()

  return (
    <footer className='site-footer'>
      <div className='shell footer-top'>
        <div className='footer-brand'>
          <span className='brand-mark'>Y</span>
          <p className='footer-name'>Yannis Alouache</p>
          <p className='footer-note'>{t.footer.note}</p>
        </div>

        <nav className='footer-col' aria-label={t.footer.plan}>
          <p className='mini-kicker'>{t.footer.plan}</p>
          <a href='/#about'>{t.nav.about}</a>
          <a href='/#projects'>{t.nav.projects}</a>
          <a href='/#skills'>{t.nav.skills}</a>
          <a href='/#ia'>{t.nav.ai}</a>
        </nav>

        <div className='footer-col'>
          <p className='mini-kicker'>{t.footer.elsewhere}</p>
          <a href='https://github.com/Yannis-Alouache' target='_blank' rel='noreferrer'>
            GitHub
          </a>
          <a href='https://www.linkedin.com/in/yannis-alouache/' target='_blank' rel='noreferrer'>
            LinkedIn
          </a>
          <a href={resume} target='_blank' rel='noreferrer'>
            CV
          </a>
        </div>

        <div className='footer-col'>
          <p className='mini-kicker'>{t.footer.write}</p>
          <a href='mailto:yannisalouache@gmail.com'>yannisalouache@gmail.com</a>
          <a href='/#contact'>{t.nav.contactCta}</a>
        </div>
      </div>

      <div className='footer-wordmark' aria-hidden='true'>
        Yannis
      </div>

      <div className='shell footer-bottom'>
        <span>
          © {year} Yannis Alouache · {t.footer.rights}
        </span>
        <a href='#top'>{t.footer.top} ↑</a>
      </div>
    </footer>
  )
}

export default Footer
