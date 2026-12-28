import { useState, useEffect } from 'react'

const links = ['home', 'about', 'skills', 'projects', 'contact']

function smoothScroll(id) {
  const el = document.getElementById(id)
  if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive]     = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)

      let current = 'home'
      links.forEach(id => {
        const sec = document.getElementById(id)
        if (sec && window.scrollY >= sec.offsetTop - 130) current = id
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleNav(id) {
    smoothScroll(id)
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <div className="logo">RB.</div>

        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span /><span />
        </button>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          {links.map(id => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`nav-link${active === id ? ' active' : ''}`}
                onClick={e => { e.preventDefault(); handleNav(id) }}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="btn btn-nav"
          onClick={e => { e.preventDefault(); handleNav('contact') }}
        >
          Hire Me
        </a>
      </div>
    </nav>
  )
}
