import useReveal from './useReveal'

const testimonials = [
  {
    text:   '"Professional, reliable and highly skilled. Raphael delivered ahead of schedule and exceeded expectations."',
    name:   'Sarah Mitchell',
    title:  'CEO, TechVentures',
    avatar: 'SM',
  },
  {
    text:   '"Excellent communication and quality work. Our platform traffic grew 3x after his improvements."',
    name:   'Ryan Kim',
    title:  'CTO, StartupHub',
    avatar: 'RK',
  },
  {
    text:   '"I\'d hire Raphael again in a heartbeat. Clean code, great attitude, and a real problem-solver."',
    name:   'Laura Pérez',
    title:  'Product Manager, DesignCo',
    avatar: 'LP',
  },
]

export default function Testimonials() {
  const ref = useReveal()

  return (
    <section className="testimonials" ref={ref}>
      <div className="container">
        <h2 className="section-title">Testimonials</h2>
        <p className="section-subtitle">What Clients Say</p>
        <div className="testimonials-grid">
          {testimonials.map(t => (
            <div key={t.name} className="testimonial-card reveal">
              <div className="stars">★★★★★</div>
              <p>{t.text}</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.avatar}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
