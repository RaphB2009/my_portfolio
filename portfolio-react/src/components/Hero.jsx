import { useState, useEffect } from 'react'
import profileImg from '../assets/formal_portrait.jpg'
import cvFile from '../assets/Raphael_Bamijuwa_Ejuetueyin_CV.pdf'

const roles = ['Software Engineer', 'UI Designer', 'Full-Stack Developer', 'Problem Solver']

function smoothScroll(id) {
  const el = document.getElementById(id)
  if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' })
}

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [deleting, setDeleting]   = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const word = roles[roleIndex]
    let timeout

    if (!deleting) {
      if (charIndex <= word.length) {
        timeout = setTimeout(() => {
          setDisplayed(word.slice(0, charIndex))
          setCharIndex(c => c + 1)
        }, 110)
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800)
      }
    } else {
      if (charIndex >= 0) {
        timeout = setTimeout(() => {
          setDisplayed(word.slice(0, charIndex))
          setCharIndex(c => c - 1)
        }, 60)
      } else {
        setDeleting(false)
        setRoleIndex(i => (i + 1) % roles.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, roleIndex])

  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-text">
          <span className="hero-greeting">👋 Hello, I'm</span>
          <h1 className="hero-name">Raphael Bamijuwa</h1>
          <h2 className="hero-role">
            <span className="typed-text">{displayed}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-desc">
            Building scalable applications and creating user-centered digital experiences.
          </p>
          <div className="hero-actions">
            <a
              href={cvFile}
              download="Raphael_Bamijuwa_Ejuetueyin_CV.pdf"
              className="btn btn-primary"
            >
              ⬇ Download CV
            </a>
            <a
              href="#contact"
              className="btn btn-outline"
              onClick={e => { e.preventDefault(); smoothScroll('contact') }}
            >
              Hire Me
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>3+</strong><span>Years Exp.</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>30+</strong><span>Projects</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>20+</strong><span>Clients</span></div>
          </div>
        </div>

        <div className="hero-photo">
          <div className="photo-wrapper">
            <img
              src={profileImg}
              alt="Raphael Bamijuwa-Ejuetueyin"
            />
            <div className="photo-badge photo-badge-1">⚡ Open to Work</div>
            <div className="photo-badge photo-badge-2">📍 Ogun State, Nigeria</div>
          </div>
        </div>
      </div>

      <div className="hero-scroll" onClick={() => smoothScroll('about')}>
        <div className="scroll-indicator" />
        <span>Scroll Down</span>
      </div>
    </section>
  )
}
