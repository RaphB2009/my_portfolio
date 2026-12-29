import { useState } from 'react'
import emailjs from '@emailjs/browser'
import useReveal from './useReveal'

const EMAILJS_SERVICE_ID  = 'service_blaxud8'
const EMAILJS_TEMPLATE_ID = 'template_xrxl67j'
const EMAILJS_PUBLIC_KEY  = '4_u9ccVDJsNUL-U5K'

const contactLinks = [
  { icon: '📧', label: 'Email',    value: 'raphaelagbanjuoritse@gmail.com',                    href: 'mailto:raphaelagbanjuoritse@gmail.com' },
  { icon: '📞', label: 'Phone',    value: '+234 814 878 7424',                                 href: 'tel:+2348148787424' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/raphael-agbanjuoritse-108b3741a',   href: 'https://www.linkedin.com/in/raphael-agbanjuoritse-108b3741a' },
  { icon: '🐙', label: 'GitHub',   value: 'github.com/RaphB2009',                              href: 'https://github.com/RaphB2009' },
]

export default function Contact() {
  const ref = useReveal()
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState('')

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSending(true)

    emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name:  form.name,
        from_email: form.email,
        subject:    form.subject,
        message:    form.message,
      },
      EMAILJS_PUBLIC_KEY
    ).then(() => {
      setSending(false)
      setSuccess('✅ Message sent! I\'ll get back to you soon.')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSuccess(''), 4000)
    }).catch((err) => {
      console.error('EmailJS error:', err)
      setSending(false)
      setSuccess(`❌ ${err?.text || 'Something went wrong. Please try again.'}`)
      setTimeout(() => setSuccess(''), 6000)
    })
  }

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle">Let's Work Together</p>
        <div className="contact-grid">

          <div className="contact-info reveal">
            <h3>Get in Touch</h3>
            <p>Have a project in mind or just want to say hello? I'd love to hear from you.</p>
            <div className="contact-links">
              {contactLinks.map(c => (
                <a
                  key={c.label}
                  href={c.href}
                  className="contact-link"
                  {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="clink-icon">{c.icon}</span>
                  <div>
                    <strong>{c.label}</strong>
                    <small>{c.value}</small>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text" name="name" placeholder="Your name"
                  value={form.name} onChange={handleChange} required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email" name="email" placeholder="your@email.com"
                  value={form.email} onChange={handleChange} required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input
                type="text" name="subject" placeholder="Project inquiry"
                value={form.subject} onChange={handleChange} required
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                rows="5" name="message" placeholder="Tell me about your project..."
                value={form.message} onChange={handleChange} required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={sending}>
              {sending ? 'Sending...' : 'Send Message ✉'}
            </button>
            {success && (
              <p className="form-success">{success}</p>
            )}
          </form>

        </div>
      </div>
    </section>
  )
}
