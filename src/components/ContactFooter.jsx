import { useEffect, useState } from 'react'
import { Check, Copy, CornerUpRight } from 'lucide-react'
import { siteMeta } from '../data/portfolioData'
import FooterBikeGame from './FooterBikeGame'
import './ContactFooter.css'

const VERBS = ['create', 'design', 'build', 'make']

export default function ContactFooter() {
  const [verbIdx, setVerbIdx] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }
    const id = window.setInterval(() => {
      setVerbIdx((prev) => (prev + 1) % VERBS.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteMeta.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const footerLinks = [
    {
      label: 'Resume',
      href: siteMeta.resumeUrl,
      download: siteMeta.resumeFileName,
    },
    ...siteMeta.socials.slice(0, 2),
  ]

  return (
    <footer id="contact" className="chf-footer">
      <div className="chf-top">
        <h2 className="chf-heading">
          Let’s{' '}
          <span className="chf-word-slot">
            <span key={VERBS[verbIdx]} className="chf-word">
              {VERBS[verbIdx]}
            </span>
          </span>{' '}
          <span className="chf-muted">
            something
            <br />
            great together.
          </span>
        </h2>

        <div className="chf-right">
          <button
            type="button"
            className="chf-email-btn"
            onClick={handleCopyEmail}
            aria-label={`Copy email ${siteMeta.email}`}
          >
            <span>{siteMeta.email}</span>
            <span className="chf-email-icon" aria-hidden="true">
              {copied ? <Check size={18} strokeWidth={1.75} /> : <Copy size={18} strokeWidth={1.5} />}
            </span>
          </button>

          <nav className="chf-links" aria-label="Footer links">
            {footerLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                download={item.download || undefined}
                target={item.download ? undefined : '_blank'}
                rel={item.download ? undefined : 'noopener noreferrer'}
                className="chf-link"
              >
                <span>{item.label}</span>
                <CornerUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="chf-ride-shell">
        <FooterBikeGame />
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${siteMeta.email} to clipboard` : ''}
      </span>
    </footer>
  )
}
