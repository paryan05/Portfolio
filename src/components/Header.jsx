import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { siteMeta } from '../data/portfolioData'

const navItems = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'tools', label: 'Tools', href: '#tools' },
  { id: 'about', label: 'About', href: '#about' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [indicator, setIndicator] = useState({ x: 0, w: 0, visible: false })
  const navRef = useRef(null)
  const itemRefs = useRef({})

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)

      if (y < 260) {
        setActiveId('')
        return
      }

      const marker = y + 180
      let current = ''
      for (const item of navItems) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= marker) {
          current = item.id
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const el = activeId ? itemRefs.current[activeId] : null
      if (!el || !navRef.current) {
        setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev))
        return
      }
      setIndicator({ x: el.offsetLeft, w: el.offsetWidth, visible: true })
    }

    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeId])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-pill">
        <a href="#top" className="brand-mark" onClick={() => setMenuOpen(false)}>
          <span className="brand-monogram" aria-hidden="true">
            {siteMeta.monogram}
          </span>
          <span className="brand-name">{siteMeta.brand}</span>
        </a>

        <nav ref={navRef} className="nav-links" aria-label="Primary navigation">
          <span
            className={`nav-active-pill ${indicator.visible ? 'is-visible' : ''}`}
            aria-hidden="true"
            style={{
              transform: `translate3d(${indicator.x}px, 0, 0)`,
              width: indicator.w ? `${indicator.w}px` : undefined,
            }}
          />
          {navItems.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.href}
                ref={(node) => { itemRefs.current[item.id] = node }}
                href={item.href}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="header-right">
          <a href="#contact" className="header-cta">
            <span>Let&rsquo;s talk</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>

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
      </div>

      <nav
        className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={activeId === item.id ? 'is-active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href={siteMeta.resumeUrl}
          download={siteMeta.resumeFileName}
          onClick={() => setMenuOpen(false)}
        >
          Download resume
        </a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Let&rsquo;s talk
        </a>
      </nav>
    </header>
  )
}
