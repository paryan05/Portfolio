import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { siteMeta } from '../data/portfolioData'

function useLocalClock(timeZone) {
  const formatTime = () => {
    try {
      return new Intl.DateTimeFormat('en-IN', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date())
    } catch {
      return new Date().toTimeString().slice(0, 8)
    }
  }

  const [time, setTime] = useState(formatTime)

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatTime()), 1000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return time
}

export default function ContactFooter() {
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    scope: 'Full-Time Product Design Role',
    message: '',
  })

  const localTime = useLocalClock(siteMeta.timeZone)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteMeta.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <footer id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-copy">
            <span className="contact-eyebrow">Get in touch</span>
            <h2 className="contact-title">
              Let’s build something clear and thoughtful.
            </h2>
            <p className="contact-desc">
              Open to full-time product design roles, SaaS redesign projects, and AI prototyping
              collaborations. Drop a quick note or copy my email directly.
            </p>

            <div className="contact-actions">
              <button
                type="button"
                className={`email-copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Email copied' : siteMeta.email}</span>
              </button>

              <a href={`mailto:${siteMeta.email}`} className="mail-link">
                <Mail size={15} />
                <span>Open mail app</span>
              </a>
            </div>
          </div>

          <div className="inquiry-card">
            {submitted ? (
              <div className="form-success">
                <h4>Thanks, {formData.name || 'message noted'}.</h4>
                <p>
                  This form runs client-side. Click below to open your email client with the
                  message pre-filled.
                </p>
                <div className="form-success-actions">
                  <a
                    className="btn-emerald"
                    href={`mailto:${siteMeta.email}?subject=${encodeURIComponent(
                      `Project Inquiry: ${formData.scope}`,
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
                    )}`}
                  >
                    <span>Send via email</span>
                    <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn-ghost-dark"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        name: '',
                        email: '',
                        scope: 'Full-Time Product Design Role',
                        message: '',
                      })
                    }}
                  >
                    Reset form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="inquiry-form">
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      enterKeyHint="next"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-scope">Topic</label>
                  <select
                    id="contact-scope"
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                  >
                    <option>Full-Time Product Design Role</option>
                    <option>SaaS / Admin Redesign</option>
                    <option>Interactive AI Prototype</option>
                    <option>Design System &amp; Tokens</option>
                    <option>UX Audit &amp; Analytics</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Brief</label>
                  <textarea
                    id="contact-message"
                    required
                    enterKeyHint="send"
                    placeholder="Role, timeline, or what you’re building..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-emerald">
                  <span>Send message</span>
                  <ArrowUpRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="footer-bar">
          <div className="social-links">
            {siteMeta.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>

          <div className="footer-meta">
            <span>
              {siteMeta.location} · {localTime} IST
            </span>
            <span>© {new Date().getFullYear()} {siteMeta.brand}</span>
            <a href="#top" className="top-btn">
              <span>Top</span>
              <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
