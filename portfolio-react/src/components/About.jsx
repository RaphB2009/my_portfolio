import useReveal from './useReveal'
import profileImg from '../assets/formal_portrait.jpg'

export default function About() {
  const ref = useReveal()

  return (
    <section className="about" id="about" ref={ref}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Who I Am</p>
        <div className="about-grid">
          <div className="about-photo reveal">
            <img
              src={profileImg}
              alt="Raphael Bamijuwa-Ejuetueyin"
            />
            <div className="about-exp-badge">
              <strong>5+</strong>
              <span>Years of Experience</span>
            </div>
          </div>

          <div className="about-content reveal">
            <h3>I craft clean, efficient &amp; scalable digital solutions</h3>
            <p>
              I am a passionate software engineer with over 5 years of experience developing
              web and mobile applications. I enjoy solving complex problems and building
              products that improve people's lives.
            </p>
            <p>
              My approach blends technical rigor with clean design. Whether it's a startup
              MVP or an enterprise platform, I bring the same care and craft to every project.
            </p>
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Name</span>
                <span>Raphael Bamijuwa</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span>raphaelagbanjuoritse@gmail.com</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Location</span>
                <span>Ogun State, Nigeria</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Availability</span>
                <span className="available">✅ Available</span>
              </div>
            </div>
            <a
              href="#contact"
              className="btn btn-primary"
              onClick={e => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
