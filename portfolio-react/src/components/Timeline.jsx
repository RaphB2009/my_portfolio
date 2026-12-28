import useReveal from './useReveal'

const items = [
  {
    year: '2025',
    role: 'Senior Software Engineer',
    desc: 'TechCorp Inc. — Led a team of 6 engineers, architected microservices, reduced latency by 40%.',
  },
  {
    year: '2023',
    role: 'Frontend Developer',
    desc: 'StartupXYZ — Built React-based products from scratch, improved performance scores to 95+.',
  },
  {
    year: '2021',
    role: 'Junior Developer',
    desc: 'WebAgency Co. — Developed client websites, integrated APIs, collaborated with design teams.',
  },
]

export default function Timeline() {
  const ref = useReveal()

  return (
    <section className="timeline-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">My Journey</p>
        <div className="timeline">
          {items.map(item => (
            <div key={item.year} className="timeline-item reveal">
              <div className="timeline-dot" />
              <div className="timeline-card">
                <span className="timeline-year">{item.year}</span>
                <h3>{item.role}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
