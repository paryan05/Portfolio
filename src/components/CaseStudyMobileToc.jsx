import { useEffect, useRef } from 'react'
import './CaseStudyShared.css'

/**
 * Shared horizontal scrollable jump-nav TOC bar for mobile/tablet viewports.
 * Inherits `--cs-toc-accent` and `--cs-toc-ink` from its parent case study scope.
 */
export default function CaseStudyMobileToc({
  sections,
  activeSection,
  onJump,
  className = '',
  label = 'Jump to case study section',
}) {
  const navRef = useRef(null)

  useEffect(() => {
    const activeBtn = navRef.current?.querySelector('.cs-mobile-toc-btn.is-active')
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }, [activeSection])

  return (
    <nav
      ref={navRef}
      className={`cs-mobile-toc ${className}`.trim()}
      aria-label={label}
    >
      {sections.map((s) => {
        const isActive = activeSection === s.id
        return (
          <button
            key={s.id}
            type="button"
            className={`cs-mobile-toc-btn ${isActive ? 'is-active' : ''}`}
            aria-current={isActive ? 'true' : undefined}
            onClick={(e) => {
              onJump(s.id)
              e.currentTarget.scrollIntoView({
                behavior: 'smooth',
                inline: 'center',
                block: 'nearest',
              })
            }}
          >
            {s.shortLabel || s.label}
          </button>
        )
      })}
    </nav>
  )
}
