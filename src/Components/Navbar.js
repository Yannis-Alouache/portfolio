import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Link as ScrollLink } from 'react-scroll'
import { X, List } from '@phosphor-icons/react'
import { useLanguage } from '../i18n/LanguageContext.js'
import mainLogo from '../Assets/Images/logo.png'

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
        fr
      </button>
      <button
        type='button'
        className={lang === 'en' ? 'active' : ''}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
      >
        en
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
    { label: t.nav.skills, to: 'skills' },
    { label: t.nav.ai, to: 'ia' },
    { label: t.nav.projects, to: 'projects' },
  ]

  const mobileNavItems = [...navItems, { label: t.nav.contactCta, to: 'contact' }]

  const scrollProps = { spy: true, smooth: true, offset: -80, duration: 600 }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className='masthead'>
        <nav className='container masthead-inner' aria-label={t.nav.menu}>
          <div className='masthead-side left'>
            <LangSwitch />
          </div>

          <a href='/' className='masthead-brand' aria-label='Yannis Alouache, accueil'>
            <img className='nav-logo' alt='' src={mainLogo} />
            Yannis Alouache
          </a>

          <div className='masthead-side right'>
            <a
              className='masthead-link'
              href='https://github.com/Yannis-Alouache'
              target='_blank'
              rel='noreferrer'
            >
              GitHub
            </a>
            <button
              type='button'
              className='masthead-burger'
              onClick={() => setOpen(true)}
              aria-label={t.nav.openMenu}
            >
              <List size={20} weight='bold' />
            </button>
          </div>
        </nav>

        {isHome && (
          <div className='container masthead-nav'>
            {navItems.map(item => (
              <ScrollLink key={item.to} className='masthead-link' to={item.to} activeClass='active' {...scrollProps}>
                {item.label}
              </ScrollLink>
            ))}
            <ScrollLink className='btn btn-ghost btn-sm' to='contact' {...scrollProps}>
              {t.nav.contactCta}
            </ScrollLink>
          </div>
        )}
        {!isHome && (
          <div className='container masthead-nav'>
            <a className='masthead-link' href='/'>{t.nav.home}</a>
          </div>
        )}
      </header>

      {open && (
        <>
          <div className='drawer-backdrop' onClick={() => setOpen(false)} />
          <div className='mobile-drawer' role='dialog' aria-label={t.nav.navDialog}>
            <div className='mobile-head'>
              <span className='nav-brand'>Yannis Alouache</span>
              <button className='mobile-close' onClick={() => setOpen(false)} aria-label={t.nav.closeMenu}>
                <X size={20} weight='bold' />
              </button>
            </div>
            {isHome && mobileNavItems.map(item => (
              <ScrollLink
                key={item.to}
                className='mobile-link'
                to={item.to}
                smooth
                offset={-80}
                duration={600}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </ScrollLink>
            ))}
            {!isHome && <a className='mobile-link' href='/'>{t.nav.home}</a>}
            <a className='mobile-link' href='https://github.com/Yannis-Alouache' target='_blank' rel='noreferrer'>
              GitHub
            </a>
            <a className='mobile-link' href='https://www.linkedin.com/in/yannis-alouache/' target='_blank' rel='noreferrer'>
              LinkedIn
            </a>
            <div className='mobile-lang'>
              <LangSwitch />
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Navbar
