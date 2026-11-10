import React, { useState } from 'react'
import ImageViewer from 'react-simple-image-viewer'
import { useLanguage } from '../i18n/LanguageContext.js'

function Gallery({ gallery }) {
  const { t } = useLanguage()
  const [viewer, setViewer] = useState({ open: false, index: 0 })
  const images = gallery.map(item => require('../Assets/Images/' + item))

  return (
    <section className='container detail-section'>
      <h2 className='detail-h2'>{t.detail.gallery}</h2>
      <div className='gallery-grid'>
        {gallery.map((item, index) => (
          <img
            key={item}
            src={images[index]}
            alt={`${t.detail.preview} ${index + 1}`}
            data-kind='product'
            loading='lazy'
            onClick={() => setViewer({ open: true, index })}
          />
        ))}
      </div>

      {viewer.open && (
        <ImageViewer
          src={images}
          currentIndex={viewer.index}
          disableScroll={true}
          closeOnClickOutside={true}
          backgroundStyle={{ zIndex: 400 }}
          onClose={() => setViewer({ open: false, index: 0 })}
        />
      )}
    </section>
  )
}

export default Gallery
