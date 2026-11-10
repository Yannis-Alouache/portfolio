import React from 'react'
import avatar from '../Assets/Images/avatar.png'

function Footer() {
  return (
    <footer className='footer'>
      <div className='container footer-inner'>
        <div className='footer-sign'>
          <img className='footer-avatar' alt='Yannis Alouache' src={avatar} />
          <div>
            <div className='footer-name'>Yannis Alouache</div>
            <div className='footer-place'>Lille, France</div>
          </div>
        </div>
        <span className='footer-note'>© {new Date().getFullYear()} Yannis Alouache</span>
        <div className='footer-links'>
          <a href='https://github.com/Yannis-Alouache' target='_blank' rel='noreferrer'>
            GitHub
          </a>
          <a href='https://www.linkedin.com/in/yannis-alouache/' target='_blank' rel='noreferrer'>
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
