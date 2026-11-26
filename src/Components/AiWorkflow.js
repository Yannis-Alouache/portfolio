import React from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'

function Diagram({ index }) {
  if (index === 0) {
    return (
      <div className='art art-spec'>
        <div className='doc'>
          <div className='doc-head'>
            <span>spec.md</span>
            <span className='doc-dot' />
          </div>
          <span className='doc-line w-80' />
          <span className='doc-line w-60' />
          <span className='doc-line w-72' />
          <span className='doc-line w-40' />
          <span className='doc-stamp'>périmètre validé</span>
        </div>
      </div>
    )
  }

  if (index === 1) {
    return (
      <div className='art art-plan'>
        {['Comprendre', 'Découper', 'Relire', 'Lancer'].map((label, step) => (
          <div className='plan-row' key={label}>
            <span className={`plan-box ${step < 3 ? 'done' : ''}`} />
            <span className='plan-label'>{label}</span>
            <span className='plan-bar' style={{ '--w': `${88 - step * 16}%` }} />
          </div>
        ))}
      </div>
    )
  }

  if (index === 2) {
    return (
      <div className='art art-term'>
        <div className='term-bar'>
          <i />
          <i />
          <i />
          <span>claude — zsh</span>
        </div>
        <pre>
          <span className='term-prompt'>$</span> npm run build{'\n'}
          <span className='term-ok'>✓ modules compilés en 1.8s</span>
          {'\n'}
          <span className='term-prompt'>$</span> git commit -m "feat"
        </pre>
      </div>
    )
  }

  return (
    <div className='art art-tests'>
      {['auth.spec.ts', 'orders.spec.ts', 'review du diff'].map(label => (
        <div className='test-row' key={label}>
          <span className='test-check'>✓</span>
          {label}
          <span className='test-time'>ok</span>
        </div>
      ))}
      <div className='test-summary'>3 suites · 0 échec</div>
    </div>
  )
}

function AiWorkflow() {
  const { t } = useLanguage()

  return (
    <section className='beliefs' id='ia'>
      <div className='shell'>
        <header className='beliefs-head'>
          <p className='eyebrow eyebrow-dark'>
            <span className='eyebrow-line' />
            {t.ai.kicker}
          </p>
          <h2 className='beliefs-title'>
            {t.ai.title}
          </h2>
          <p className='beliefs-sub'>{t.ai.sub}</p>
        </header>

        <ol className='beliefs-list'>
          {t.ai.steps.map((step, index) => (
            <li className={`belief ${index % 2 === 1 ? 'is-flipped' : ''}`} key={step.title}>
              <div className='belief-text'>
                <span className='belief-num'>{String(index + 1).padStart(2, '0')}</span>
                <h3 className='belief-heading'>{step.title}</h3>
                <p className='belief-desc'>{step.desc}</p>
              </div>
              <div className='belief-art'>
                <Diagram index={index} />
              </div>
            </li>
          ))}
        </ol>

        <div className='beliefs-outro'>
          <p className='beliefs-note'>{t.ai.note}</p>
          <p className='beliefs-punch'>{t.ai.notePunch}</p>
        </div>
      </div>
    </section>
  )
}

export default AiWorkflow
