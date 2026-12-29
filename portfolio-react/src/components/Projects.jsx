import { useState } from 'react'
import useReveal from './useReveal'
import calculatorImg from '../assets/project-calculator.jpg'
import cltvreImg from '../assets/project-cltvre.jpg'
import maisonImg from '../assets/project-maison.jpg'
import fineDiningImg from '../assets/project-fine-dining.jpg'
import fastBiteImg from '../assets/project-fast-bite.jpg'
import emilyImg from '../assets/project-emily.jpg'

const projectData = [
  {
    id: 0, cat: 'mobile',
    title: 'Dart Calculator Application',
    short: 'Functional calculator demonstrating programming logic, user input handling, mathematical operations, conditionals, and debugging.',
    desc:  'Functional calculator application built with Dart demonstrating programming logic, user input handling, mathematical operations, conditionals, OOP fundamentals, and debugging.',
    tags:  ['Dart', 'Mobile', 'OOP'],
    img:   calculatorImg,
    github: 'https://github.com/RaphB2009/unicalc_app',
    demo:   null,
  },
  {
    id: 1, cat: 'web',
    title: 'CLTVRE — Where the Culture',
    short: 'Fashion website focused on cultural wear and fashion presentation with a limited-drop streetwear aesthetic.',
    desc:  'Cultural streetwear and fashion website built around a limited-drop model featuring bold visual presentation, numbered drop highlights, responsive styling, and interactive front-end behavior.',
    tags:  ['HTML', 'CSS', 'JavaScript'],
    img:   cltvreImg,
    github: 'https://github.com/RaphB2009/CLTVRE',
    demo:   `${import.meta.env.BASE_URL}demos/cltvre/index.html`,
  },
  {
    id: 2, cat: 'web',
    title: 'Maison Timeless Luxury',
    short: 'Luxury fashion website designed around a premium brand presentation and curated shopping experience.',
    desc:  'Luxury fashion web project showcasing a high-end clothing and accessories brand with timeless elegance, curated product presentation, responsive layouts, and interactive UI elements.',
    tags:  ['HTML', 'CSS', 'JavaScript'],
    img:   maisonImg,
    github: 'https://github.com/RaphB2009/maison',
    demo:   `${import.meta.env.BASE_URL}demos/maison/index.html`,
  },
  {
    id: 3, cat: 'web',
    title: 'Fine Dining Restaurant',
    short: 'Responsive restaurant website designed to present a fine-dining brand, atmosphere, and menu offerings.',
    desc:  'Single-page fine-dining restaurant website highlighting curated dishes, brand ambiance, responsive design, and interactive front-end features built with HTML, CSS, and JavaScript.',
    tags:  ['HTML', 'CSS', 'JavaScript'],
    img:   fineDiningImg,
    github: 'https://github.com/RaphB2009/fine-dining-restaurant',
    demo:   `${import.meta.env.BASE_URL}demos/fine-dining-restaurant/index.html`,
  },
  {
    id: 4, cat: 'web',
    title: 'Fast Bite — Food Delivered Fast',
    short: 'Food and restaurant website built around fast-food offerings, deals, and delivery ordering.',
    desc:  'Fast-food delivery web application simulating a modern food ordering experience with menu browsing, a sliding cart sidebar with live totals, daily deals, and responsive styling.',
    tags:  ['HTML', 'CSS', 'JavaScript'],
    img:   fastBiteImg,
    github: 'https://github.com/RaphB2009/fast_bite',
    demo:   `${import.meta.env.BASE_URL}demos/fast-bite/index.html`,
  },
  {
    id: 5, cat: 'web',
    title: 'Emily Carter — Creative Design',
    short: 'Creative portfolio website presenting a designer\'s work, services, and professional profile.',
    desc:  'Personal portfolio website for a freelance creative designer, illustrator, and brand artist showcasing featured work, creative services, and contact information.',
    tags:  ['HTML', 'CSS', 'JavaScript'],
    img:   emilyImg,
    github: 'https://github.com/RaphB2009/emily-s_profile',
    demo:   `${import.meta.env.BASE_URL}demos/emily-carter/index.html`,
  },
]

const filters = ['all', 'web', 'mobile']

function Modal({ project, onClose }) {
  if (!project) return null
  return (
    <div className="modal active" id="projectModal">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>&times;</button>
        <img className="modal-img" src={project.img} alt={project.title} />
        <div className="modal-body">
          <h3>{project.title}</h3>
          <p>{project.desc}</p>
          <div className="modal-tags">
            {project.tags.map(t => <span key={t} className="ptag">{t}</span>)}
          </div>
          <div className="project-links" style={{ marginTop: '1.2rem' }}>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="plink">
                🔗 Live Demo
              </a>
            )}
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="plink">
              📂 GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter]   = useState('all')
  const [modal, setModal]     = useState(null)
  const ref = useReveal()

  const visible = projectData.filter(p => filter === 'all' || p.cat === filter)

  return (
    <section className="projects" id="projects" ref={ref}>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Things I've Built</p>

        <div className="filter-tabs">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="projects-grid" id="projectsGrid">
          {visible.map(p => (
            <div key={p.id} className="project-card reveal" data-cat={p.cat}>
              <div className="project-img">
                <img src={p.img} alt={p.title} />
                <div className="project-overlay">
                  <button className="project-detail-btn" onClick={() => setModal(p)}>
                    View Details
                  </button>
                </div>
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {p.tags.map(t => <span key={t} className="ptag">{t}</span>)}
                </div>
                <h3>{p.title}</h3>
                <p>{p.short}</p>
                <div className="project-links">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="plink">
                      🔗 Live Demo
                    </a>
                  )}
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="plink">
                    📂 GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal project={modal} onClose={() => setModal(null)} />
    </section>
  )
}
