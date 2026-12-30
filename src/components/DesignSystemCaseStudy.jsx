import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Mail,
} from 'lucide-react'
import './TunnelQuizCaseStudy.css'
import './ds/tq-tokens.css'
import './DesignSystemCaseStudy.css'
import './CaseStudyShared.css'
import CaseStudyMobileToc from './CaseStudyMobileToc'
import { Pip as PipMascot } from './ds/PipMascot'
import { TqButton } from './ds/tq-ui'
import {
  ColorSystemSheet,
  InfinifyHeroCard,
  SpacingAndControlBand,
  TypographyDarkBand,
  VariablesTableCard,
  WhatsInsideGrid,
} from './ds/LivePreviews'
import { handleTabKeyDown } from '../utils/tabKeyboard'
import { asset } from '../utils/asset'

const SECTIONS = [
  { id: 'ds-overview', label: 'Overview' },
  { id: 'ds-architecture', label: 'System' },
  { id: 'ds-foundations', label: 'Foundations' },
  { id: 'ds-pip', label: 'Pip & Brand' },
  { id: 'ds-outcome', label: 'Outcome' },
]

const PROBLEMS = [
  {
    num: '01',
    title: 'Inconsistent UI across screens',
    desc: 'Rapidly shipped admin and candidate pages drifted in spacing, hierarchy, and visual rhythm.',
  },
  {
    num: '02',
    title: 'No structured color rules',
    desc: 'Missing semantic token rules let brand colors collide with warnings, errors, and pass/fail cues.',
  },
  {
    num: '03',
    title: 'Repeated one-off components',
    desc: 'Rebuilding buttons, fields, and badges per screen slowed developers down and added maintenance debt.',
  },
]

const ARCH_CARDS = [
  {
    count: '21',
    title: 'Foundations',
    desc: 'Brand assets, color scales, semantic tokens, typography, spacing, radius, shadows, and icons.',
    art: 'tokens',
  },
  {
    count: '50',
    title: 'Base Components',
    desc: 'Core building blocks: buttons, inputs, badges, chips, toggles, tooltips, and pagination.',
    art: 'atoms',
  },
  {
    count: '18',
    title: 'Application UI',
    desc: 'Dense admin SaaS patterns: command menus, headers, filters, tables, metrics, and modals.',
    art: 'organisms',
  },
  {
    count: '19',
    title: 'Candidate Side',
    desc: 'Dedicated exam modules: Pip mascot, loaders, timers, camera checks, and question grids.',
    art: 'pages',
  },
]

const PIP_MOODS = [
  { id: 'wave', label: 'Wave', role: 'Welcome screens & onboarding', say: "Hi, I'm Pip!" },
  { id: 'watching', label: 'Watching', role: 'Waiting screens (tracks pointer)', say: 'Ready whenever you are.' },
  { id: 'idle', label: 'Idle', role: 'Calm waiting states', say: 'Take your time.' },
  { id: 'thinking', label: 'Thinking', role: 'Loaders & AI at work', say: 'Setting things up...' },
  { id: 'listening', label: 'Listening', role: 'AI interview while you speak', say: 'Go ahead, I am listening.' },
  { id: 'speaking', label: 'Speaking', role: 'AI interview prompt playback', say: 'Tell me about your approach.' },
  { id: 'happy', label: 'Happy', role: 'Small wins & positive checks', say: 'Looking great!' },
  { id: 'celebrate', label: 'Celebrate', role: 'System checks passed & completion', say: 'All checks passed!' },
  { id: 'surprised', label: 'Surprised', role: 'New notices & wake-up moment', say: 'Oh! Just a heads up.' },
  { id: 'concerned', label: 'Concerned', role: 'Blocked camera or error recovery', say: 'Camera access is blocked.' },
  { id: 'sleepy', label: 'Sleepy', role: 'Idle warning reminders', say: 'Still there?' },
  { id: 'dizzy', label: 'Dizzy', role: 'Easter egg (5 quick pokes)', say: 'Whoa, easy there!' },
]

const OUTCOMES = [
  { label: 'Consistency', desc: 'One light-mode token layer shared across admin SaaS and candidate flows.' },
  { label: 'Reuse', desc: '87 component directories and 21 foundation guides replace repeated one-offs.' },
  { label: 'Quality', desc: 'WCAG AA-checked semantic status roles paired with 12 expressive Pip moods.' },
]

function ArchIllustration({ type }) {
  if (type === 'tokens') {
    return (
      <div className="inf-arch-art is-tokens" aria-hidden="true">
        <span className="c1" />
        <span className="c2" />
        <span className="c3" />
      </div>
    )
  }
  if (type === 'atoms') {
    return (
      <div className="inf-arch-art is-atoms" aria-hidden="true">
        <span className="ring" />
        <span className="core" />
        <span className="dot" />
      </div>
    )
  }
  if (type === 'organisms') {
    return (
      <div className="inf-arch-art is-org" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => <i key={i} />)}
      </div>
    )
  }
  return (
    <div className="inf-arch-art is-pages" aria-hidden="true">
      <span className="back" />
      <span className="front">
        <i />
        <b />
        <b className="short" />
      </span>
    </div>
  )
}

export default function DesignSystemCaseStudy({
  onClose,
  onContact,
}) {
  const scrollRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id)

  // Interactive Pip state
  const [pipMood, setPipMood] = useState('wave')
  const currentMood = PIP_MOODS.find((m) => m.id === pipMood) || PIP_MOODS[0]

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  useEffect(() => {
    const scroller = scrollRef.current
    if (!scroller) return undefined
    const getTop = (el) =>
      el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
    const onScroll = () => {
      const max = scroller.scrollHeight - scroller.clientHeight
      setProgress(max > 0 ? Math.min(1, scroller.scrollTop / max) : 0)
      const marker = scroller.scrollTop + scroller.clientHeight * 0.3
      let current = SECTIONS[0].id
      for (const s of SECTIONS) {
        const el = scroller.querySelector(`#${s.id}`)
        if (el && getTop(el) <= marker) current = s.id
      }
      setActiveSection(current)
    }
    scroller.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [])

  // Smooth scroll-triggered reveals for sections and cards
  useEffect(() => {
    const scroller = scrollRef.current
    if (!scroller) return undefined
    const targets = Array.from(scroller.querySelectorAll('.ds-reveal'))
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-in'))
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { root: scroller, threshold: 0, rootMargin: '0px 0px -36px 0px' },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const jumpTo = (id) => {
    const scroller = scrollRef.current
    const el = scroller?.querySelector(`#${id}`)
    if (scroller && el) {
      const top =
        el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
      scroller.scrollTo({ top: Math.max(0, top - 20), behavior: 'smooth' })
    }
  }

  const logoSrc = asset('/projects/tunnelquiz-ds/tunnelquiz-logo.svg')
  const iconSrc = asset('/projects/tunnelquiz-ds/app-icon.webp')
  const markSrc = asset('/projects/tunnelquiz-ds/mark.webp')

  return (
    <div
      className="ed-overlay ds-overlay inf-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="TunnelQuiz Design System case study"
    >
      <div className="inf-shell">
        {/* Compact mobile top bar (hidden on desktop, matching TunnelQuiz) */}
        <header className="cs-mobile-bar">
          <div className="cs-mobile-bar-inner">
            <button type="button" className="cs-mobile-back" onClick={onClose}>
              <ArrowLeft size={15} />
              <span>Home</span>
            </button>
            <span className="cs-mobile-title">Design System</span>
            <span aria-hidden="true" />
          </div>
          <div className="cs-mobile-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
          <CaseStudyMobileToc
            sections={SECTIONS}
            activeSection={activeSection}
            onJump={jumpTo}
            className="ds-mobile-toc"
            label="Jump to design system section"
          />
        </header>

        <div className="inf-scroll" ref={scrollRef}>
          <div className="inf-page">
            {/* 01. ORIGINAL PROFESSIONAL HERO (inline ← Home header matching TunnelQuiz) */}
            <section className="inf-hero-wrap">
              <InfinifyHeroCard logoSrc={logoSrc} onClose={onClose} />
            </section>

            {/* BODY SHELL: Sticky left TOC sidebar matching TunnelQuiz, Zidio & CSK */}
            <div className="ds-chapters-shell">
              <aside className="ds-toc-col" aria-label="On this page">
                <div className="ds-toc">
                  <button type="button" className="cs-toc-home" onClick={onClose}>
                    ← Home
                  </button>
                  <p className="ed-toc-title">On this page</p>
                  <ol className="ed-toc-list">
                    {SECTIONS.map((s) => {
                      const isActive = activeSection === s.id
                      return (
                        <li key={s.id}>
                          <button
                            type="button"
                            className={isActive ? 'is-on' : ''}
                            aria-current={isActive ? 'location' : undefined}
                            onClick={() => jumpTo(s.id)}
                          >
                            {s.label}
                          </button>
                        </li>
                      )
                    })}
                  </ol>
                </div>
              </aside>

              <div className="ds-chapters">
            {/* 02. EDITORIAL STATEMENT + SYSTEM ARCHITECTURE + PROBLEMS */}
            <section id="ds-overview" className="inf-section ds-reveal">
              <p className="inf-statement">
                TunnelQuiz is a <span>compact design system</span> uniting admin SaaS and candidate
                flows. Role: <span>design system developer</span> &amp; product designer.
              </p>

              <div id="ds-architecture" className="inf-arch-inline">
                <div className="inf-arch-row">
                  {ARCH_CARDS.map((card, i) => (
                    <article
                      key={card.title}
                      className="inf-arch-card ds-reveal"
                      style={{ '--stagger': `${i * 65}ms` }}
                    >
                      <ArchIllustration type={card.art} />
                      <div className="inf-arch-meta">
                        <span className="inf-arch-num">{card.count}</span>
                        <h3>{card.title}</h3>
                        <p>{card.desc}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="inf-problems-wrap ds-reveal">
                <div className="inf-problems-head">
                  <h3>Before the system</h3>
                  <p>What was slowing down design, engineering, and QA.</p>
                </div>

                <div className="inf-problems-row">
                  {PROBLEMS.map((p) => (
                    <article key={p.num} className="inf-problem-card">
                      <span className="inf-problem-num">{p.num}</span>
                      <h4>{p.title}</h4>
                      <p>{p.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 03. FOUNDATIONS 3x2 GRID */}
            <section className="inf-section ds-reveal">
              <p className="inf-statement">
                A <span>unified system</span> of reusable foundations and components that brings
                clarity, consistency, and structure to every screen.
              </p>
              <WhatsInsideGrid />
            </section>

            {/* 05. SEMANTIC TOKENS TABLE */}
            <section className="inf-section ds-reveal">
              <div className="inf-center-head">
                <h2 className="inf-h2">Semantic Tokens</h2>
                <p className="inf-sub">
                  Components never read raw hex codes. Every surface, text style, border, and
                  status pulls from a predictable light-mode variable layer.
                </p>
              </div>

              <VariablesTableCard />

              <p className="inf-statement is-compact">
                Design systems start with <span>strong foundations</span>. They define how
                components look, behave, and scale across the product.
              </p>
            </section>

            {/* 06. LIGHT BAND: TYPOGRAPHY (matches light-mode TunnelQuiz system) */}
            <section id="ds-foundations" className="inf-section is-tint ds-reveal">
              <TypographyDarkBand />
            </section>

            {/* 07. LIGHT BAND: COLOR SYSTEM FULL SWATCH SHEET */}
            <section className="inf-section ds-reveal">
              <div className="inf-center-head">
                <span className="inf-pill-light">Foundations</span>
                <h2 className="inf-h2">Color system</h2>
                <p className="inf-sub">
                  Brand emerald drives actions, selection, and focus only. Status colors carry
                  their own semantic scales. Click any swatch to copy its hex value.
                </p>
              </div>
              <ColorSystemSheet />
            </section>

            {/* 08. COMPACT LIGHT BAND: SPACING, RADIUS & 28PX CONTROL SCALE */}
            <section className="inf-section is-tint ds-reveal">
              <SpacingAndControlBand />
            </section>

            {/* 09. REDESIGNED COMPACT PIP & BRAND SHOWCASE */}
            <section id="ds-pip" className="inf-section inf-pip-section ds-reveal">
              <div className="inf-center-head" style={{ marginBottom: '2rem' }}>
                <span className="inf-pill-light">Candidate side</span>
                <h2 className="inf-h2">Pip &amp; brand</h2>
                <p className="inf-sub">
                  12 expressive moods for candidate moments, paired with TunnelQuiz&apos;s core
                  brand marks.
                </p>
              </div>

              <div className="tq-pip-clean">
                <div className="tq-pip-clean-stage ds-pip-scope">
                  <PipMascot mood={pipMood} size={148} say={currentMood.say} follow />
                  <div className="tq-pip-clean-meta">
                    <strong>{currentMood.label}</strong>
                    <span>{currentMood.role}</span>
                  </div>
                </div>

                <div className="tq-pip-picker ds-pip-scope" role="tablist" aria-label="Pip mascot moods">
                  {PIP_MOODS.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={pipMood === m.id}
                      tabIndex={pipMood === m.id ? 0 : -1}
                      className={`tq-pip-tile ${pipMood === m.id ? 'is-active' : ''}`}
                      onClick={() => setPipMood(m.id)}
                      onKeyDown={(e) =>
                        handleTabKeyDown(e, PIP_MOODS, idx, (next) => setPipMood(next.id))
                      }
                    >
                      <span className="tq-pip-tile-art" aria-hidden="true">
                        <PipMascot mood={m.id} size={42} motion={false} interactive={false} />
                      </span>
                      <span className="tq-pip-tile-lbl">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="tq-brand-clean">
                <div className="ds-brand-grid">
                  <div className="ds-brand-tile is-light">
                    <img src={logoSrc} alt="TunnelQuiz horizontal logo" className="ds-brand-logo" loading="eager" decoding="async" />
                    <span className="ds-tile-label">Primary logo</span>
                  </div>
                  <div className="ds-brand-tile is-mint">
                    <img src={iconSrc} alt="TunnelQuiz app icon" className="ds-brand-appicon" loading="eager" decoding="async" />
                    <span className="ds-tile-label">App icon</span>
                  </div>
                  <div className="ds-brand-tile is-dark">
                    <img src={markSrc} alt="TunnelQuiz brand mark" className="ds-brand-mark" loading="eager" decoding="async" />
                    <span className="ds-tile-label">Brand mark</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 10. ORIGINAL CLEAN ENDING BAND */}
            <section id="ds-outcome" className="inf-end-section ds-reveal">
              <div className="inf-end-card is-clean">
                <img src={logoSrc} alt="TunnelQuiz" className="inf-end-logo" loading="eager" decoding="async" />
                <h2 className="inf-end-title">One system. Every screen.</h2>
                <p className="inf-end-sub">
                  Built for developers, designers, and QA teams shipping TunnelQuiz.
                </p>

                <div className="inf-outcome-strip">
                  {OUTCOMES.map((o) => (
                    <div key={o.label}>
                      <strong>{o.label}</strong>
                      <span>{o.desc}</span>
                    </div>
                  ))}
                </div>

                <div className="inf-end-actions">
                  {onContact && (
                    <TqButton
                      variant="outline"
                      size="lg"
                      leftIcon={Mail}
                      onClick={onContact}
                    >
                      Contact me
                    </TqButton>
                  )}
                </div>
              </div>

              <footer className="inf-footer">
                <button type="button" className="ed-footer-link" onClick={onClose}>
                  <ArrowLeft size={16} />
                  <span>Back to portfolio</span>
                </button>
              </footer>
            </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
