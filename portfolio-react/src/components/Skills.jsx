import { useEffect, useRef } from 'react'
import useReveal from './useReveal'

const frontend = [
  { name: 'HTML',       pct: 95 },
  { name: 'CSS',        pct: 90 },
  { name: 'JavaScript', pct: 85 },
  { name: 'React',      pct: 82 },
]

const backend = [
  { name: 'Python',  pct: 85 },
  { name: 'Django',  pct: 78 },
  { name: 'SQL',     pct: 80 },
  { name: 'Node.js', pct: 72 },
]

const tools = ['Git','Docker','AWS','Figma','REST APIs','GraphQL','TypeScript','Linux','CI/CD','Agile']

function SkillBar({ name, pct }) {
  const fillRef = useRef(null)

  useEffect(() => {
    const el = fillRef.current
    if (!el) return

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.width = pct + '%'
        obs.disconnect()
      }
    }, { threshold: 0.2 })

    obs.observe(el)
    return () => obs.disconnect()
  }, [pct])

  return (
    <div className="skill-item">
      <div className="skill-header">
        <span>{name}</span>
        <span className="skill-pct">{pct}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" ref={fillRef} style={{ width: 0 }} />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useReveal()

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">My Technical Expertise</p>
        <div className="skills-grid">

          <div className="skills-col reveal">
            <h3>Frontend</h3>
            <div className="skill-bars">
              {frontend.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
          </div>

          <div className="skills-col reveal">
            <h3>Backend</h3>
            <div className="skill-bars">
              {backend.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
          </div>

          <div className="skills-col reveal">
            <h3>Tools &amp; More</h3>
            <div className="tag-cloud">
              {tools.map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
