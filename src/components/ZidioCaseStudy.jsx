import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Maximize2 } from 'lucide-react'
import './TunnelQuizCaseStudy.css'
import './ZidioCaseStudy.css'
import './CaseStudyShared.css'
import CaseStudyMobileToc from './CaseStudyMobileToc'
import CaseStudyLightbox from './CaseStudyLightbox'
import { asset } from '../utils/asset'

const SECTIONS = [
  { id: 'zd-overview', label: 'Overview' },
  { id: 'zd-brief', label: 'Brief' },
  { id: 'zd-flows', label: 'Flows' },
  { id: 'zd-visual', label: 'Visual System' },
  { id: 'zd-screens', label: 'Screens' },
  { id: 'zd-learnings', label: 'Learnings' },
]

const CONSTRAINTS = [
  {
    title: 'Fast course discovery',
    desc: 'Let students compare topics, INR prices, ratings, and enrollments without opening every course.',
  },
  {
    title: 'Clear enrollment decision',
    desc: 'Keep the preview video, syllabus, reviews, and Buy Now card together on one page.',
  },
  {
    title: 'Focused classroom and empty state',
    desc: 'Pair the video player, progress, downloads, and Q&A in one view, with a clear screen when no course is enrolled.',
  },
  {
    title: 'Consistent system across 15 screens',
    desc: 'Build headers, footers, cards, inputs, and filters from shared Figma components instead of redrawing each page.',
  },
]

const AUDIENCES = [
  {
    label: 'Primary audience',
    title: 'Learners & Students',
    goal: 'Compare affordable courses, watch lessons with minimal distraction, and resume where they left off.',
    needs: ['Topic, rating & price filters', 'Visible syllabus before purchase', 'Resume-learning dashboard'],
  },
  {
    label: 'Secondary audience',
    title: 'Instructors & Mentors',
    goal: 'Present teaching credentials clearly and answer student questions inside the course.',
    needs: ['Consistent bio & rating cards', 'Straightforward onboarding entry', 'Threaded lecture Q&A'],
  },
]

const FLOW_STAGES = [
  { name: 'Discover', screens: ['Home', 'Courses', 'Our Students'] },
  { name: 'Evaluate', screens: ['Course Details', 'Instructors', 'Instructor Profile'] },
  { name: 'Onboard', screens: ['Sign up', 'Log in'] },
  { name: 'Learn', screens: ['Classes', 'No Class (empty)', 'Lectures'] },
  { name: 'Account & Info', screens: ['Profile', 'Become Instructor', 'About Us', 'Contact Us'] },
]

const COLOR_PROPORTIONS = [
  { name: 'Canvas White', hex: '#FFFFFF', pct: 58, role: 'Reading space & cards', border: true },
  { name: 'Soft Lavender', hex: '#F3ECFF', pct: 24, role: 'Subtle section bands & tags' },
  { name: 'Ink Neutral', hex: '#14111F', pct: 12, role: 'Headlines & body copy' },
  { name: 'Primary Violet', hex: '#7C2AE8', pct: 6, role: 'CTAs, active tabs & accents' },
]

const LEARNINGS = [
  {
    title: 'Component properties over duplicate frames',
    desc: 'Structuring variants, boolean toggles, and text properties kept headers, cards, and inputs reusable across all 15 screens.',
  },
  {
    title: 'Figma variables & conditional logic',
    desc: 'Moving beyond static links to variables and conditionals let the prototype mimic real filters, tabs, and state changes.',
  },
  {
    title: 'Designing empty states early',
    desc: 'Pairing the active Classes view with a dedicated No Class screen caught a gap that static happy-path decks usually skip.',
  },
  {
    title: 'Better QA on sample data',
    desc: 'Checking exports later caught mixed INR/USD rows and a duplicate label in the type sheet. Worth fixing before handoff.',
  },
]

export default function ZidioCaseStudy({ onClose, onOpenNext }) {
  const scrollRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('zd-overview')
  const [lightbox, setLightbox] = useState(null)
  const [copiedHex, setCopiedHex] = useState('')

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightbox) setLightbox(null)
        else onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, lightbox])

  useEffect(() => {
    const scroller = scrollRef.current
    if (!scroller) return undefined
    const getTop = (el) =>
      el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
    const onScroll = () => {
      const max = scroller.scrollHeight - scroller.clientHeight
      setProgress(max > 0 ? Math.min(1, scroller.scrollTop / max) : 0)
      const marker = scroller.scrollTop + scroller.clientHeight * 0.32
      let current = SECTIONS[0].id
      if (max > 0 && scroller.scrollTop >= max - 40) {
        current = SECTIONS[SECTIONS.length - 1].id
      } else {
        for (const s of SECTIONS) {
          const el = scroller.querySelector(`#${s.id}`)
          if (el && getTop(el) <= marker) current = s.id
        }
      }
      setActiveSection(current)
    }
    scroller.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [])

  const jumpTo = (id) => {
    const scroller = scrollRef.current
    const el = scroller?.querySelector(`#${id}`)
    if (scroller && el) {
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      const top =
        el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
      scroller.scrollTo({
        top: Math.max(0, top - 24),
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    }
  }

  const handleCopyHex = (hex) => {
    setCopiedHex(hex)
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {})
    }
    setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? '' : prev))
    }, 1300)
  }

  const openShot = (src, caption) => setLightbox({ src, caption })

  return (
    <div
      className="ed-overlay zd-cs"
      role="dialog"
      aria-modal="true"
      aria-label="Zidio Learning product design case study"
    >
      <header className="cs-mobile-bar">
        <div className="cs-mobile-bar-inner">
          <button type="button" className="cs-mobile-back" onClick={onClose}>
            <ArrowLeft size={15} />
            <span>Home</span>
          </button>
          <span className="cs-mobile-title">Zidio Learning</span>
          <span aria-hidden="true" />
        </div>
        <div className="cs-mobile-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <CaseStudyMobileToc
          sections={SECTIONS}
          activeSection={activeSection}
          onJump={jumpTo}
          className="zd-mobile-toc"
          label="Jump to Zidio Learning section"
        />
      </header>

      <div className="zd-scroll" ref={scrollRef}>
        {/* Overview / Hero */}
        <section id="zd-overview" className="zd-hero">
          <div className="zd-container">
            <div className="cs-hero-top zd-hero-top">
              <button type="button" className="cs-hero-home" onClick={onClose}>
                ← Home
              </button>
            </div>

            <div className="zd-hero-copy ed-enter-lead">
              <h1 className="zd-title">Zidio Learning</h1>
              <p className="zd-deck">
                From browsing and comparing courses to video classrooms and empty states, built as
                a reusable Figma system during my 2025 internship at Zidio Development.
              </p>
            </div>

            <dl className="zd-meta ed-enter-support">
              <div>
                <dt>Role</dt>
                <dd>UI/UX Design Intern</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>2025 · Zidio Development</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>15 web screens · 45 components</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>Desktop Web · Figma</dd>
              </div>
            </dl>

            <div className="zd-hero-stage ed-enter-deco">
              <button
                type="button"
                className="zd-stage-side is-left"
                onClick={() =>
                  openShot(
                    asset('/projects/zidio/screens/lectures.webp'),
                    'Zidio Learning · Lectures Video Classroom',
                  )
                }
                aria-label="Inspect Lectures screen"
              >
                <img
                  src={asset('/projects/zidio/screens/lectures.webp')}
                  alt="Zidio Learning video classroom preview"
                />
              </button>

              <button
                type="button"
                className="zd-stage-main"
                onClick={() =>
                  openShot(
                    asset('/projects/zidio/screens/courses.webp'),
                    'Zidio Learning · Course Catalog',
                  )
                }
                aria-label="Inspect Courses catalog screen"
              >
                <div className="zd-chrome-bar" aria-hidden="true">
                  <span className="zd-dot" />
                  <span className="zd-dot" />
                  <span className="zd-dot" />
                  <span className="zd-url">zidiolearning.com/courses</span>
                </div>
                <img
                  src={asset('/projects/zidio/screens/courses.webp')}
                  alt="Zidio Learning courses catalog design"
                />
                <span className="zd-zoom-pill">
                  <Maximize2 size={12} aria-hidden="true" /> Inspect
                </span>
              </button>

              <button
                type="button"
                className="zd-stage-side is-right"
                onClick={() =>
                  openShot(
                    asset('/projects/zidio/screens/login.webp'),
                    'Zidio Learning · Split Authentication Screen',
                  )
                }
                aria-label="Inspect Login screen"
              >
                <img
                  src={asset('/projects/zidio/screens/login.webp')}
                  alt="Zidio Learning login screen preview"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Body with sticky left TOC */}
        <div className="zd-container zd-body-grid">
          <aside className="zd-toc-col" aria-label="Case study sections">
            <nav className="zd-toc">
              <button type="button" className="cs-toc-home" onClick={onClose}>
                ← Home
              </button>
              <span className="zd-toc-heading">Sections</span>
              <ul>
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      className={activeSection === s.id ? 'is-active' : ''}
                      onClick={() => jumpTo(s.id)}
                    >
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="zd-chapters">
            {/* Brief: Constraints + Audience */}
            <section id="zd-brief" className="zd-band">
              <div className="zd-head">
                <h2>The brief</h2>
                <p>
                  Zidio Development needed a desktop learning platform designed from scratch in
                  Figma for both students and mentors. These four goals guided every screen.
                </p>
              </div>

              <div className="zd-rule-grid">
                {CONSTRAINTS.map((item) => (
                  <article key={item.title} className="zd-rule-item">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>

              <div className="zd-audience-row">
                {AUDIENCES.map((person) => (
                  <article key={person.title} className="zd-audience-col">
                    <span className="zd-small-label">{person.label}</span>
                    <h3>{person.title}</h3>
                    <p>{person.goal}</p>
                    <ul>
                      {person.needs.map((need) => (
                        <li key={need}>
                          <Check size={14} aria-hidden="true" />
                          <span>{need}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* User Flows */}
            <section id="zd-flows" className="zd-band">
              <div className="zd-head">
                <h2>Information architecture</h2>
                <p>
                  All 15 screens sit across four learner stages plus supporting account and
                  informational pages.
                </p>
              </div>

              <ol className="zd-flow-list" aria-label="Information architecture across 15 screens">
                {FLOW_STAGES.map((stage, idx) => (
                  <li key={stage.name} className="zd-flow-col">
                    <div className="zd-flow-head">
                      <h3>{stage.name}</h3>
                      {idx < FLOW_STAGES.length - 1 && (
                        <ArrowRight size={14} className="zd-flow-arrow" aria-hidden="true" />
                      )}
                    </div>
                    <ul className="zd-flow-screens">
                      {stage.screens.map((sc) => (
                        <li key={sc}>{sc}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>

            {/* Visual System */}
            <section id="zd-visual" className="zd-band">
              <div className="zd-head">
                <h2>Visual system</h2>
                <p>
                  82% light surfaces keep dense course listings readable; violet is reserved for
                  actions, active states, and key emphasis. Click any swatch to copy its hex value.
                </p>
              </div>

              {/* Honest proportional color bar */}
              <div className="zd-prop-wrap">
                <div className="zd-prop-bar" aria-hidden="true">
                  {COLOR_PROPORTIONS.map((c) => (
                    <span
                      key={c.hex}
                      className={`zd-prop-slice ${c.border ? 'has-border' : ''}`}
                      style={{ flex: `${c.pct} 0 0`, background: c.hex }}
                    />
                  ))}
                </div>

                <div className="zd-swatches">
                  {COLOR_PROPORTIONS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      className="zd-swatch-btn"
                      onClick={() => handleCopyHex(c.hex)}
                      aria-label={`Copy ${c.name} ${c.hex}`}
                    >
                      <span
                        className={`zd-swatch-dot ${c.border ? 'has-border' : ''}`}
                        style={{ background: c.hex }}
                        aria-hidden="true"
                      />
                      <span className="zd-swatch-meta">
                        <strong>
                          {c.pct}% {c.name}
                        </strong>
                        <span className="zd-swatch-role">{c.role}</span>
                        <span className="zd-swatch-hex">
                          {copiedHex === c.hex ? (
                            <>
                              <Check size={11} aria-hidden="true" /> Copied
                            </>
                          ) : (
                            c.hex
                          )}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Typography Sheet */}
              <figure className="zd-figure zd-mb-lg">
                <button
                  type="button"
                  className="zd-plate is-natural"
                  onClick={() =>
                    openShot(
                      asset('/projects/zidio/components/typography.webp'),
                      'Zidio Learning · Typography Scale',
                    )
                  }
                >
                  <img
                    src={asset('/projects/zidio/components/typography.webp')}
                    alt="Zidio Learning typography scale showing display, heading, button, label, and body styles"
                    loading="eager"
                    decoding="async"
                  />
                  <span className="zd-zoom-pill">
                    <Maximize2 size={12} aria-hidden="true" /> Inspect
                  </span>
                </button>
                <figcaption className="zd-cap-row">
                  <strong>Type scale</strong>
                  <span>
                    Display, Heading, Button, uppercase Label, and Body tokens across 400, 500, and
                    600 weights.
                  </span>
                </figcaption>
              </figure>

              {/* Component Specimens */}
              <div className="zd-comp-showcase">
                <h3 className="zd-subhead">Selected reusable components</h3>

                <button
                  type="button"
                  className="zd-strip-card"
                  onClick={() =>
                    openShot(
                      asset('/projects/zidio/components/header.webp'),
                      'Zidio Component · Header Navigation',
                    )
                  }
                >
                  <div className="zd-strip-media">
                    <img
                      src={asset('/projects/zidio/components/header.webp')}
                      alt="Header navigation component"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <span className="zd-comp-cap">Header navigation</span>
                </button>

                <div className="zd-comp-row-2">
                  <button
                    type="button"
                    className="zd-comp-tile"
                    onClick={() =>
                      openShot(
                        asset('/projects/zidio/components/instructor-card.webp'),
                        'Zidio Component · Instructor Card',
                      )
                    }
                  >
                    <div className="zd-comp-img">
                      <img
                        src={asset('/projects/zidio/components/instructor-card.webp')}
                        alt="Instructor card component with default and hover states"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <span className="zd-comp-cap">Instructor card (default &amp; hover)</span>
                  </button>

                  <button
                    type="button"
                    className="zd-comp-tile"
                    onClick={() =>
                      openShot(
                        asset('/projects/zidio/components/filter-field.webp'),
                        'Zidio Component · Filter Field',
                      )
                    }
                  >
                    <div className="zd-comp-img">
                      <img
                        src={asset('/projects/zidio/components/filter-field.webp')}
                        alt="Filter field component with expanded and collapsed states"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <span className="zd-comp-cap">Filter field states</span>
                  </button>
                </div>

                <button
                  type="button"
                  className="zd-strip-card"
                  onClick={() =>
                    openShot(
                      asset('/projects/zidio/components/purchase-history.webp'),
                      'Zidio Component · Purchase History Table (prototype sample data)',
                    )
                  }
                >
                  <div className="zd-strip-media">
                    <img
                      src={asset('/projects/zidio/components/purchase-history.webp')}
                      alt="Purchase history accordion module with collapsed and expanded rows"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <span className="zd-comp-cap">
                    Purchase history accordion (sample prototype rows)
                  </span>
                </button>

                <div className="zd-comp-row-3">
                  <button
                    type="button"
                    className="zd-comp-tile"
                    onClick={() =>
                      openShot(
                        asset('/projects/zidio/components/form-input-name.webp'),
                        'Zidio Component · Form Input States',
                      )
                    }
                  >
                    <div className="zd-comp-img is-compact">
                      <img
                        src={asset('/projects/zidio/components/form-input-name.webp')}
                        alt="Form input states component"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <span className="zd-comp-cap">Form input states</span>
                  </button>

                  <button
                    type="button"
                    className="zd-comp-tile"
                    onClick={() =>
                      openShot(
                        asset('/projects/zidio/components/signup-button.webp'),
                        'Zidio Component · Button Variants',
                      )
                    }
                  >
                    <div className="zd-comp-img is-compact">
                      <img
                        src={asset('/projects/zidio/components/signup-button.webp')}
                        alt="Signup button variants"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <span className="zd-comp-cap">Button variants</span>
                  </button>

                  <button
                    type="button"
                    className="zd-comp-tile"
                    onClick={() =>
                      openShot(
                        asset('/projects/zidio/components/download-app.webp'),
                        'Zidio Component · Download App Badges',
                      )
                    }
                  >
                    <div className="zd-comp-img is-compact">
                      <img
                        src={asset('/projects/zidio/components/download-app.webp')}
                        alt="Download app badges component"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <span className="zd-comp-cap">App store badges</span>
                  </button>
                </div>

                <div className="zd-comp-row-2">
                  <button
                    type="button"
                    className="zd-comp-tile"
                    onClick={() =>
                      openShot(
                        asset('/projects/zidio/components/nav-tabs.webp'),
                        'Zidio Component · Navigation Tab States',
                      )
                    }
                  >
                    <div className="zd-comp-img is-compact">
                      <img
                        src={asset('/projects/zidio/components/nav-tabs.webp')}
                        alt="Navigation tab states component"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <span className="zd-comp-cap">Navigation tab states</span>
                  </button>

                  <button
                    type="button"
                    className="zd-comp-tile"
                    onClick={() =>
                      openShot(
                        asset('/projects/zidio/components/review.webp'),
                        'Zidio Component · Student Review Card',
                      )
                    }
                  >
                    <div className="zd-comp-img is-compact">
                      <img
                        src={asset('/projects/zidio/components/review.webp')}
                        alt="Student review component"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <span className="zd-comp-cap">Student review card</span>
                  </button>
                </div>

                <button
                  type="button"
                  className="zd-strip-card"
                  onClick={() =>
                    openShot(
                      asset('/projects/zidio/components/footer.webp'),
                      'Zidio Component · Global Footer',
                    )
                  }
                >
                  <div className="zd-strip-media">
                    <img
                      src={asset('/projects/zidio/components/footer.webp')}
                      alt="Global footer component"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <span className="zd-comp-cap">Global footer</span>
                </button>
              </div>
            </section>

            {/* Key Screens */}
            <section id="zd-screens" className="zd-band">
              <div className="zd-head">
                <h2>Key screens</h2>
                <p>Click any screen to open it full size.</p>
              </div>

              {/* Home */}
              <div className="zd-ui-block">
                <h3 className="zd-subhead">Home landing page</h3>
                <div className="zd-home-split">
                  <figure className="zd-figure">
                    <button
                      type="button"
                      className="zd-plate zd-plate-crop-tall"
                      onClick={() =>
                        openShot(
                          asset('/projects/zidio/screens/home.webp'),
                          'Zidio Learning · Full Home Page',
                        )
                      }
                      aria-label="Inspect full Home landing page"
                    >
                      <img
                        src={asset('/projects/zidio/screens/home.webp')}
                        alt="Zidio Learning home landing page showing hero banner, top courses, stats strip, and instructor previews"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="zd-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> View full page
                      </span>
                    </button>
                  </figure>
                  <div className="zd-side-notes">
                    <article>
                      <h4>Clear first fold</h4>
                      <p>Single primary action paired with headline copy and hero photo.</p>
                    </article>
                    <article>
                      <h4>Violet metrics band</h4>
                      <p>Breaks up the white course grid before instructors and reviews.</p>
                    </article>
                    <article>
                      <h4>Supporting proof</h4>
                      <p>Mentor previews, internship callouts, and student reviews below.</p>
                    </article>
                  </div>
                </div>
              </div>

              {/* Course Details + Auth */}
              <div className="zd-ui-block">
                <h3 className="zd-subhead">Enrollment &amp; sign-in</h3>
                <div className="zd-pair-grid">
                  <figure className="zd-figure">
                    <button
                      type="button"
                      className="zd-plate"
                      onClick={() =>
                        openShot(
                          asset('/projects/zidio/screens/course-details.webp'),
                          'Zidio Learning · Course Details',
                        )
                      }
                    >
                      <img
                        src={asset('/projects/zidio/screens/course-details.webp')}
                        alt="Course details page with preview video, syllabus tabs, and sticky purchase card"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="zd-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> Inspect
                      </span>
                    </button>
                    <figcaption>
                      <strong>Course details</strong>
                      <span>
                        Video preview, Overview / Curriculum / Review tabs, and a sticky purchase
                        card.
                      </span>
                    </figcaption>
                  </figure>

                  <figure className="zd-figure">
                    <button
                      type="button"
                      className="zd-plate"
                      onClick={() =>
                        openShot(
                          asset('/projects/zidio/screens/login.webp'),
                          'Zidio Learning · Split Authentication Screen',
                        )
                      }
                    >
                      <img
                        src={asset('/projects/zidio/screens/login.webp')}
                        alt="Split login screen with illustration on the left and form inputs on the right"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="zd-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> Inspect
                      </span>
                    </button>
                    <figcaption>
                      <strong>Authentication</strong>
                      <span>Split-layout log-in screen reusing shared input and button tokens.</span>
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* Classroom + Populated vs Empty */}
              <div className="zd-ui-block">
                <h3 className="zd-subhead">Classroom &amp; empty state</h3>
                <figure className="zd-figure zd-mb-md">
                  <button
                    type="button"
                    className="zd-plate zd-plate-wide"
                    onClick={() =>
                      openShot(
                        asset('/projects/zidio/screens/lectures.webp'),
                        'Zidio Learning · Video Classroom',
                      )
                    }
                  >
                    <div className="zd-crop-top-lg">
                      <img
                        src={asset('/projects/zidio/screens/lectures.webp')}
                        alt="Zidio Learning video classroom with player, collapsible course contents, downloads, and comments"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <span className="zd-zoom-pill">
                      <Maximize2 size={12} aria-hidden="true" /> Inspect
                    </span>
                  </button>
                  <figcaption className="zd-cap-row">
                    <strong>Lecture room</strong>
                    <span>
                      Video player, collapsible course contents with progress tracking, file
                      downloads, and threaded comments with admin replies.
                    </span>
                  </figcaption>
                </figure>

                <div className="zd-pair-grid zd-pair-equal">
                  <figure className="zd-figure">
                    <button
                      type="button"
                      className="zd-plate is-natural"
                      onClick={() =>
                        openShot(
                          asset('/projects/zidio/screens/classes.webp'),
                          'Zidio Learning · Active Classes',
                        )
                      }
                    >
                      <img
                        src={asset('/projects/zidio/screens/classes.webp')}
                        alt="Active enrolled classes screen with progress bar and Watch Lecture button"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="zd-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> Inspect
                      </span>
                    </button>
                    <figcaption>
                      <strong>Active classes (populated)</strong>
                      <span>Direct Watch Lecture action with completion progress bar.</span>
                    </figcaption>
                  </figure>

                  <figure className="zd-figure">
                    <button
                      type="button"
                      className="zd-plate is-natural"
                      onClick={() =>
                        openShot(
                          asset('/projects/zidio/screens/no-class.webp'),
                          'Zidio Learning · No Class Empty State',
                        )
                      }
                    >
                      <img
                        src={asset('/projects/zidio/screens/no-class.webp')}
                        alt="Empty state screen shown when a student has no enrolled classes"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="zd-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> Inspect
                      </span>
                    </button>
                    <figcaption>
                      <strong>No class (empty state)</strong>
                      <span>Clear zero-enrollment screen instead of leaving the page blank.</span>
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* Learner Dashboard */}
              <div className="zd-ui-block is-last">
                <h3 className="zd-subhead">Learner dashboard</h3>
                <figure className="zd-figure">
                  <button
                    type="button"
                    className="zd-plate zd-plate-wide"
                    onClick={() =>
                      openShot(
                        asset('/projects/zidio/screens/profile.webp'),
                        'Zidio Learning · Learner Profile Dashboard',
                      )
                    }
                  >
                    <img
                      src={asset('/projects/zidio/screens/profile.webp')}
                      alt="Learner profile dashboard with identity card, tabs, stat tiles, and resume cards"
                      loading="eager"
                      decoding="async"
                    />
                    <span className="zd-zoom-pill">
                      <Maximize2 size={12} aria-hidden="true" /> Inspect
                    </span>
                  </button>
                  <figcaption className="zd-cap-row">
                    <strong>Profile dashboard</strong>
                    <span>
                      Identity card, Become Instructor shortcut, six horizontal tabs, four stat
                      tiles, and resume-learning cards.
                    </span>
                  </figcaption>
                </figure>
                <p className="zd-inline-cap">
                  Seven more screens in the same Figma file (Instructors, Instructor Profile, Our
                  Students, Sign up, Become Instructor, About Us, and Contact Us) reuse the same
                  header, footer, type scale, and violet palette.
                </p>
              </div>
            </section>

            {/* Learnings & Footer */}
            <section id="zd-learnings" className="zd-band zd-band-last">
              <div className="zd-head">
                <h2>What this internship taught me</h2>
              </div>

              <div className="zd-rule-grid">
                {LEARNINGS.map((item) => (
                  <article key={item.title} className="zd-rule-item">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>

              <footer className="zd-footer">
                <button type="button" className="zd-footer-link" onClick={onClose}>
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Back to portfolio</span>
                </button>
                {onOpenNext && (
                  <button type="button" className="zd-footer-link is-next" onClick={onOpenNext}>
                    <span>Next: CSK Fan Site</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                )}
              </footer>
            </section>
          </div>
        </div>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {copiedHex ? `Copied ${copiedHex} to clipboard` : ''}
      </span>

      {lightbox && (
        <CaseStudyLightbox
          src={lightbox.src}
          caption={lightbox.caption}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  )
}
