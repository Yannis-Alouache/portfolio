import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Link as ScrollLink } from 'react-scroll'
import { ArrowUpRight, X } from '@phosphor-icons/react'
import { useLanguage } from '../i18n/LanguageContext.js'

function LangSwitch() {
  const { lang, setLang, t } = useLanguage()

  return (
    <div className='lang-switch' role='group' aria-label={t.nav.switchAria}>
      <button
        type='button'
        className={lang === 'fr' ? 'active' : ''}
        onClick={() => setLang('fr')}
        aria-pressed={lang === 'fr'}
      >
        FR
      </button>
      <button
        type='button'
        className={lang === 'en' ? 'active' : ''}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const { t } = useLanguage()

  const navItems = [
    { label: t.nav.about, to: 'about' },
    { label: t.nav.skills, to: 'skills' },
    { label: t.nav.projects, to: 'projects' },
    { label: t.nav.ai, to: 'ia' },
  ]

  const mobileNavItems = [...navItems, { label: t.nav.contactCta, to: 'contact' }]

  const scrollProps = { spy: true, smooth: true, offset: -96, duration: 640 }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className='nav-shell'>
        <nav className='nav-pill'>
          <div className='nav-left'>
            <LangSwitch />
          </div>

          <div className='nav-links'>
            {!isHome && (
              <a className='nav-link' href='/'>
                {t.nav.home}
              </a>
            )}
          </div>

          <div className='nav-tail'>
            {isHome && (
              <ScrollLink className='nav-cta' to='contact' {...scrollProps}>
                {t.nav.contactCta}
                <ArrowUpRight size={14} weight='bold' />
              </ScrollLink>
            )}
          </div>

          <button className='nav-burger' onClick={() => setOpen(true)} aria-label={t.nav.openMenu}>
            <span />
            <span />
          </button>
        </nav>
      </header>

      {open && (
        <>
          <div className='drawer-backdrop' onClick={() => setOpen(false)} />
          <div className='mobile-drawer' role='dialog' aria-label={t.nav.navDialog}>
            <div className='mobile-head'>
              <button className='mobile-close' onClick={() => setOpen(false)} aria-label={t.nav.closeMenu}>
                <X size={18} weight='bold' />
              </button>
            </div>

            <div className='mobile-links'>
              {isHome &&
                mobileNavItems.map((item, index) => (
                  <ScrollLink
                    key={item.to}
                    className='mobile-link'
                    to={item.to}
                    smooth
                    offset={-96}
                    duration={640}
                    onClick={() => setOpen(false)}
                  >
                    <span className='mobile-index'>{String(index + 1).padStart(2, '0')}</span>
                    {item.label}
                  </ScrollLink>
                ))}
              {!isHome && (
                <a className='mobile-link' href='/'>
                  <span className='mobile-index'>01</span>
                  {t.nav.home}
                </a>
              )}
            </div>

            <div className='mobile-foot'>
              <a href='https://www.linkedin.com/in/yannis-alouache/' target='_blank' rel='noreferrer'>
                LinkedIn
              </a>
              <a href='https://github.com/Yannis-Alouache' target='_blank' rel='noreferrer'>
                GitHub
              </a>
              <LangSwitch />
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Navbar
