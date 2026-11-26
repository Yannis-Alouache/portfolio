import React from 'react'

/* Compositions de présentation : chaque capture est posée dans une fenêtre
   flottante, sur un plateau teinté aux couleurs du projet. */

const FALLBACK = { accent: '#d9b676', accent2: '#8c1c24' }

function rgba(hex, alpha) {
  const value = String(hex).replace('#', '')
  const full = value.length === 3 ? value.split('').map(char => char + char).join('') : value
  const int = parseInt(full, 16)
  if (Number.isNaN(int)) return `rgba(217, 182, 118, ${alpha})`
  const r = (int >> 16) & 255
  const g = (int >> 8) & 255
  const b = int & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function ProjectVisual({ project, index = 0 }) {
  const { name, image, visual = {} } = project
  const {
    url,
    label,
    frame = 'browser',
    accent = FALLBACK.accent,
    accent2 = FALLBACK.accent2,
    aura,
  } = visual
  const src = require('../Assets/Images/' + image)
  const auraSrc = aura ? require('../Assets/Images/' + aura) : null
  const tilt = index % 2 === 0 ? '-1.25deg' : '1.05deg'

  return (
    <div
      className='pv'
      aria-hidden='true'
      style={{
        '--pv-a': accent,
        '--pv-b': accent2,
        '--pv-a-soft': rgba(accent, 0.36),
        '--pv-b-soft': rgba(accent2, 0.24),
        '--pv-tilt': tilt,
        '--pv-aura': auraSrc ? `url(${auraSrc})` : 'none',
      }}
    >
      <span className='pv-wash' />
      <span className='pv-grid' />

      <div className='pv-window'>
        <div className='pv-chrome'>
          <span className='pv-dots'>
            <i />
            <i />
            <i />
          </span>
          {frame === 'screen' ? (
            <span className='pv-title'>{label || name}</span>
          ) : (
            <span className='pv-address'>{url || name}</span>
          )}
          <span className='pv-chrome-end' />
        </div>

        <div className='pv-screen'>
          <img alt='' src={src} loading='lazy' decoding='async' />
        </div>
      </div>
    </div>
  )
}

export default ProjectVisual
