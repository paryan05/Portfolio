import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { siteMeta } from '../data/portfolioData'

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'About', href: '#about' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark">
          <span className="brand-monogram" aria-hidden="true">
            {siteMeta.monogram}
          </span>
          <span>{siteMeta.brand}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <div className="header-status">
            <span className="status-dot" aria-hidden="true" />
            <span>{siteMeta.availability}</span>
          </div>
          <a href="#contact" className="header-cta">
            <span>Let’s talk</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <nav
        className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Contact
        </a>
      </nav>
    </header>
  )
}
