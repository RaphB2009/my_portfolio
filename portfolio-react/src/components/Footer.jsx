export default function Footer() {
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">RB.</div>
          <p>© 2026 Raphael Bamijuwa. Designed &amp; built with ❤</p>
          <div className="footer-links">
            {['home','about','projects','contact'].map(id => (
              <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id) }}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
