import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowRight, ArrowUpRight, Check, CopySimple, FilePdf, GithubLogo, LinkedinLogo } from '@phosphor-icons/react'
import { useLanguage } from '../i18n/LanguageContext.js'
import { useResume } from '../i18n/resume.js'

const FIELDS = [
  { name: 'lastName' },
  { name: 'firstName' },
  { name: 'mail', type: 'email' },
  { name: 'phone', type: 'tel' },
]

const EMAIL = 'yannisalouache@gmail.com'

function ContactMe() {
  const { t } = useLanguage()
  const resume = useResume()
  const form = useRef(null)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState(null)
  const [errorField, setErrorField] = useState('')
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const sendEmail = e => {
    e.preventDefault()
    const values = Object.fromEntries(new FormData(form.current).entries())

    //eslint-disable-next-line
    const mailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    const phoneRegex = /^(?:(?:\+|00)33[\s.-]{0,3}(?:\(0\)[\s.-]{0,3})?|0)[1-9](?:(?:[\s.-]?\d{2}){4}|\d{2}(?:[\s.-]?\d{3}){2})$/

    if (!values.lastName) {
      setErrorField('lastName')
      setStatus({ type: 'error', text: t.contact.errors.lastName })
      return
    }
    if (!values.firstName) {
      setErrorField('firstName')
      setStatus({ type: 'error', text: t.contact.errors.firstName })
      return
    }
    if (!mailRegex.test(values.mail)) {
      setErrorField('mail')
      setStatus({ type: 'error', text: t.contact.errors.mail })
      return
    }
    if (!phoneRegex.test(values.phone)) {
      setErrorField('phone')
      setStatus({ type: 'error', text: t.contact.errors.phone })
      return
    }
    if (!values.message) {
      setErrorField('message')
      setStatus({ type: 'error', text: t.contact.errors.message })
      return
    }

    setErrorField('')
    setStatus(null)
    setSending(true)

    emailjs
      .sendForm(
        process.env.REACT_APP_SERVICE_ID,
        process.env.REACT_APP_TEMPLATE_ID,
        form.current,
        process.env.REACT_APP_PUBLIC_KEY
      )
      .then(() => {
        setSending(false)
        setStatus({ type: 'success', text: t.contact.success })
        form.current.reset()
      })
      .catch(error => {
        console.error(error)
        setSending(false)
        setStatus({ type: 'error', text: t.contact.errors.send })
      })
  }

  return (
    <section className='contact' id='contact'>
      <div className='shell'>
        <header className='contact-head'>
          <p className='eyebrow'>
            <span className='eyebrow-line' />
            Contact
          </p>
          <h2 className='contact-title'>
            {t.contact.title.replace(/\.$/, '')}
            <em>.</em>
          </h2>
          <p className='contact-text'>{t.contact.text}</p>

          <div className='contact-direct'>
            <p className='mini-kicker'>{t.contact.direct}</p>
            <div className='mail-row'>
              <a className='mail-link' href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <button type='button' className='copy-btn' onClick={copyEmail}>
                {copied ? <Check size={13} weight='bold' /> : <CopySimple size={13} weight='bold' />}
                {copied ? t.contact.copied : t.contact.copy}
              </button>
            </div>
          </div>

          <div className='socials'>
            <a
              className='social-tile'
              href='https://www.linkedin.com/in/yannis-alouache/'
              target='_blank'
              rel='noreferrer'
            >
              <LinkedinLogo size={18} weight='regular' />
              LinkedIn
              <ArrowUpRight size={13} weight='bold' />
            </a>
            <a className='social-tile' href='https://github.com/Yannis-Alouache' target='_blank' rel='noreferrer'>
              <GithubLogo size={18} weight='regular' />
              GitHub
              <ArrowUpRight size={13} weight='bold' />
            </a>
            <a className='social-tile' href={resume} target='_blank' rel='noreferrer' aria-label={t.contact.cvAria}>
              <FilePdf size={18} weight='regular' />
              CV
              <ArrowUpRight size={13} weight='bold' />
            </a>
          </div>
        </header>

        <form ref={form} className='contact-form' onSubmit={sendEmail} noValidate>
          <div className='form-grid'>
            {FIELDS.map(field => (
              <div key={field.name} className={`field ${errorField === field.name ? 'has-error' : ''}`}>
                <label htmlFor={`contact-${field.name}`}>{t.contact.fields[field.name]}</label>
                <input id={`contact-${field.name}`} name={field.name} type={field.type || 'text'} autoComplete='off' />
                {errorField === field.name && status && <span className='field-error'>{status.text}</span>}
              </div>
            ))}

            <div className={`field is-full ${errorField === 'message' ? 'has-error' : ''}`}>
              <label htmlFor='contact-message'>{t.contact.fields.message}</label>
              <textarea id='contact-message' name='message' rows={4} />
              {errorField === 'message' && status && <span className='field-error'>{status.text}</span>}
            </div>
          </div>

          <div className='form-footer'>
            <button type='submit' className='pill pill-solid' disabled={sending}>
              {sending ? (
                <span className='spinner' />
              ) : (
                <>
                  {t.contact.submit}
                  <ArrowRight size={15} weight='bold' />
                </>
              )}
            </button>
            {status && !errorField && <span className={`form-status ${status.type}`}>{status.text}</span>}
          </div>
        </form>
      </div>
    </section>
  )
}

export default ContactMe
