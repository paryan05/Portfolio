import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Maximize2 } from 'lucide-react'
import './TunnelQuizCaseStudy.css'
import './CaseStudyShared.css'
import RedesignProcessGraphic from './RedesignProcessGraphic'
import HeroCollage from './HeroCollage'
import MobileFlowExplorer from './MobileFlowExplorer'
import CaseStudyLightbox from './CaseStudyLightbox'
import { ToolIcon } from './ToolkitDialSection'
import { handleTabKeyDown } from '../utils/tabKeyboard'
import { asset } from '../utils/asset'

const ANALYTICS_VIEWS = [
  {
    id: 'global',
    label: 'Global',
    title: 'Global Analytics',
    src: asset('/projects/tunnelquiz/tq-global-analytics.webp'),
    meta: 'Organization-wide · Overview',
    lead: 'Organization-wide health at a glance: KPIs, submission trend, funnel drop-off, and status breakdowns.',
    points: [
      'Every metric pairs a raw figure with an inline status cue (11 published, 646 passed).',
      'Horizontal progress bars turn 1,720 → 1,259 → 1,222 into an instant drop-off read.',
      'Emerald, amber, and red carry the same semantic meaning across all three donut summaries.',
    ],
  },
  {
    id: 'assessment',
    label: 'Assessment',
    title: 'Assessment Analytics',
    src: asset('/projects/tunnelquiz/tq-assessment-analytics.webp'),
    meta: 'Backend engineer screen',
    lead: 'Scoped directly inside an assessment next to Tests, Invite, Candidates, and Proctoring.',
    points: [
      'Lives as a tab inside the assessment instead of forcing admins back to separate reporting.',
      'Separates Strong (80%+), Pass (60–79%), and Below the bar (<60%) clearly.',
      'Places Top candidates beside time distribution so recruiters spot standout finishers fast.',
    ],
  },
  {
    id: 'test',
    label: 'Test',
    title: 'Test Analytics',
    src: asset('/projects/tunnelquiz/tq-test-analytics.webp'),
    meta: 'Explain a system design',
    lead: 'Test-level score and duration histograms paired with cross-assessment comparisons.',
    points: [
      'Histograms expose tests skewed too hard, too easy, or causing time pressure.',
      'Comparison table lists every assessment using this test with status, attempts, and score.',
      'Row 4 stress-tests an unbreakable identifier string to prevent layout breaks.',
    ],
  },
]

const TEST_VIEWS = [
  {
    id: 'chat',
    label: 'AI Chat',
    src: asset('/projects/tunnelquiz/tq-ai-chat.webp'),
    meta: 'Conversational interview',
    lead: 'A calm conversational space that keeps reference material visible on the left and pauses the timer while the AI responds.',
    points: [
      'Persistent top strip keeps proctoring state, elapsed time, and Submit predictable.',
      'Side-by-side reference pane eliminates tab switching mid-answer.',
      'Explicit states documented for ready, paused, high-risk, and ungraded outcomes.',
    ],
  },
  {
    id: 'video',
    label: 'AI Video',
    src: asset('/projects/tunnelquiz/tq-ai-video.webp'),
    meta: 'Spoken interview',
    lead: 'Lowers camera anxiety with a clear self-preview, plain 3-step guidance, and clear network-drop recovery copy.',
    points: [
      'Control bar mirrors familiar video calls: Mic, Camera, Captions, Transcript, Self view.',
      'Upfront note reassures candidates that answers save automatically if connection drops.',
      'Single primary permission button replaces vague browser prompt dead-ends.',
    ],
  },
  {
    id: 'coding',
    label: 'Coding',
    src: asset('/projects/tunnelquiz/tq-coding-test.webp'),
    meta: 'Stage 4 of 4 · Practical',
    lead: 'Explains the rules before the clock begins: two problems, shared 45-minute timer, unlimited sample runs, hidden final tests.',
    points: [
      'Left sidebar states difficulty, estimated pacing, and grading criteria plainly.',
      'Language picker (Python 3.12+) sits directly next to Start coding.',
      'Separates ungraded sample checks from graded hidden submissions clearly.',
    ],
  },
]

const BRAND_SWATCHES = [
  { name: 'Primary', hex: '#007E65', ink: '#FFFFFF' },
  { name: 'Tint', hex: '#D1E8E3', ink: '#202020' },
  { name: 'Ink', hex: '#202020', ink: '#FFFFFF' },
  { name: 'Success', hex: '#16A34A', ink: '#0A0A0A' },
  { name: 'Warning', hex: '#DC6803', ink: '#0A0A0A' },
  { name: 'Error', hex: '#D92D20', ink: '#FFFFFF' },
  { name: 'Purple', hex: '#7A5AF8', ink: '#FFFFFF' },
]

const DS_VIEWS = [
  {
    id: 'foundations',
    label: 'Foundations',
    src: asset('/projects/tunnelquiz/tq-ds-foundations.webp'),
    caption: 'Design system overview covering tokens, color, typography, 4px spacing, radius, shadows, motion, and Hugeicons.',
  },
  {
    id: 'buttons',
    label: 'Buttons',
    src: asset('/projects/tunnelquiz/tq-ds-buttons.webp'),
    caption: 'Consistent component documentation with Preview, Skeleton, Code tabs, states, props, accessibility, and FAQs.',
  },
  {
    id: 'badges',
    label: 'Badges',
    src: asset('/projects/tunnelquiz/tq-ds-badges.webp'),
    caption: 'Semantic status badges kept strictly separate from brand emerald: Published, Due in 3 days, Overdue, Compliance, and neutral counts.',
  },
  {
    id: 'contrast',
    label: 'Contrast QA',
    src: asset('/projects/tunnelquiz/tq-ds-contrast.webp'),
    caption: 'Live WCAG AA contrast sheet auditing text pairs (>=4.5:1), focus rings, icons, and control borders (>=3:1) directly against semantic tokens.',
  },
]

const SYSTEM_SPECS = [
  { label: 'Coverage', value: '87 component directories (50 Base, 18 Application, 19 Candidate) + 21 foundation guides' },
  { label: 'Token architecture', value: 'Tier 1 raw scales (14 palettes, 25 to 950) mapped to Tier 2 semantic tokens; no raw hexes in components' },
  { label: 'Grid & spacing', value: 'Compact 28px default control scale on an even 2px grid with a 1px hairline exception' },
  { label: 'Typography', value: 'Manrope (10-36px, 14/20 in 28px controls) + JetBrains Mono in app UI, Poppins on tunnelquiz.com' },
  { label: 'Iconography', value: 'Hugeicons Stroke Rounded (6,228 icons), mapped strictly to control height (12 / 16 / 20px)' },
  { label: 'Brand rule', value: 'Brand emerald (#007E65) drives action, selection & focus, never status, scores, or pass/fail' },
]

const FLOW_LEDGER = [
  { name: 'Grading queue', before: 'Nested screens, modal hops, lost scroll position between candidates.', after: 'Inline scoring, clear provisional vs. final status, one-step verdict progression.' },
  { name: 'Assessment creation', before: 'Dense single screen mixing unrelated settings with unclear defaults.', after: 'Focused structure, clear section grouping, sensible defaults before publish.' },
  { name: 'Test creation', before: 'Divergent forms across MCQ, written, AI chat, AI video, and coding.', after: 'Shared builder shell with format-specific controls inside one mental model.' },
  { name: 'Library → Add test', before: 'Unclear whether using a template mutated the library or cloned it.', after: 'Explicit "+ Use" cloning copy with clear Pro plan-lock states.' },
  { name: 'Candidate details', before: 'Cramped cards broke on 7+ tests, missing pass marks, or risk flags.', after: 'Compact 44px rows, neutral "No pass mark" state, shortlist risk guard.' },
]

const TOOL_LEDGER = [
  {
    icon: 'claude-code',
    tool: 'Claude Code',
    role: 'AI Engineering',
    usage: 'Interactive flow prototypes, UI refactoring, and rapid edge-case testing in code.',
  },
  {
    icon: 'claude-design',
    tool: 'Claude Design',
    role: 'AI Design',
    usage: 'Exploring layout directions, state matrices, and responsive flows.',
  },
  {
    icon: 'onlook',
    tool: 'Onlook',
    role: 'Visual Code',
    usage: 'Direct visual tuning on running components for spacing, rhythm, and hierarchy.',
  },
  {
    icon: 'figma-make',
    tool: 'Figma Make',
    role: 'AI Prototype',
    usage: 'Fast flow explorations and interactive stakeholder walkthroughs.',
  },
  {
    icon: 'posthog-claude',
    tool: 'PostHog + Claude',
    role: 'Analytics',
    usage: 'Event tracking paired with Claude to surface funnel friction and UX insights.',
  },
]

const SECTIONS = [
  { id: 'process', label: 'Process' },
  { id: 'admin', label: 'Admin' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'tests', label: 'Test UIs' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'system', label: 'System' },
]

/**
 * Subtle physical hover tilt + soft specular sheen for the hero showcase image.
 * Gated to fine pointers & disabled under prefers-reduced-motion.
 */
function InteractivePlate({ src, alt, caption, onInspect }) {
  const wrapRef = useRef(null)
  const cardRef = useRef(null)
  const sheenRef = useRef(null)
  const stateRef = useRef({ tx: 0, ty: 0, x: 0, y: 0, sx: 50, sy: 50, hovering: false, raf: null })

  useEffect(() => {
    const raf = stateRef.current.raf
    return () => {
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const canHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const tick = () => {
    const s = stateRef.current
    s.x += (s.tx - s.x) * 0.14
    s.y += (s.ty - s.y) * 0.14

    if (cardRef.current) {
      const scale = s.hovering ? 1.005 : 1
      cardRef.current.style.transform = `perspective(1600px) rotateX(${s.y.toFixed(3)}deg) rotateY(${s.x.toFixed(3)}deg) scale(${scale})`
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = s.hovering ? '1' : '0'
      sheenRef.current.style.background = `radial-gradient(520px circle at ${s.sx.toFixed(1)}% ${s.sy.toFixed(1)}%, rgba(255, 255, 255, 0.1), transparent 65%)`
    }

    if (
      Math.abs(s.tx - s.x) > 0.01 ||
      Math.abs(s.ty - s.y) > 0.01
    ) {
      s.raf = requestAnimationFrame(tick)
    } else {
      s.raf = null
      if (!s.hovering && cardRef.current) {
        cardRef.current.style.transform = ''
      }
    }
  }

  const startLoop = () => {
    if (!stateRef.current.raf) {
      stateRef.current.raf = requestAnimationFrame(tick)
    }
  }

  const handleMove = (e) => {
    if (!canHover() || !wrapRef.current) return
    const rect = wrapRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const s = stateRef.current
    s.hovering = true
    s.tx = (px - 0.5) * 1.6   // whisper-subtle ±0.8deg rotateY
    s.ty = (0.5 - py) * 1.2   // whisper-subtle ±0.6deg rotateX
    s.sx = px * 100
    s.sy = py * 100
    startLoop()
  }

  const handleLeave = () => {
    const s = stateRef.current
    s.hovering = false
    s.tx = 0
    s.ty = 0
    startLoop()
  }

  return (
    <figure className="ed-plate ed-plate-interactive" ref={wrapRef}>
      <button
        ref={cardRef}
        type="button"
        className="ed-plate-btn ed-tilt-card"
        onClick={onInspect}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        aria-label={`Inspect ${alt} full size`}
      >
        <img src={src} alt={alt} />
        <span ref={sheenRef} className="ed-plate-sheen" aria-hidden="true" />
        <span className="ed-plate-zoom">
          <Maximize2 size={13} /> Inspect
        </span>
      </button>
      {caption && <figcaption className="ed-caption">{caption}</figcaption>}
    </figure>
  )
}

export default function TunnelQuizCaseStudy({ onClose }) {
  const scrollRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('process')
  const [analyticsId, setAnalyticsId] = useState('global')
  const [testId, setTestId] = useState('chat')
  const [dsId, setDsId] = useState('foundations')
  const [toolIdx, setToolIdx] = useState(0)
  const [copiedHex, setCopiedHex] = useState(null)
  const [lightbox, setLightbox] = useState(null)
  const activeTool = TOOL_LEDGER[toolIdx] || TOOL_LEDGER[0]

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
  }, [lightbox, onClose])

  // Track active section, desktop reading progress, and smooth scroll-linked plate depth
  useEffect(() => {
    const root = scrollRef.current
    if (!root) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = null

    const updateOnScroll = () => {
      raf = null
      const scrollTop = root.scrollTop
      const max = root.scrollHeight - root.clientHeight
      setProgress(max > 0 ? Math.min(1, scrollTop / max) : 0)

      const rootRect = root.getBoundingClientRect()
      const rootTop = rootRect.top
      let current = SECTIONS[0].id
      if (max > 0 && scrollTop >= max - 40) {
        current = SECTIONS[SECTIONS.length - 1].id
      } else {
        for (const s of SECTIONS) {
          const el = root.querySelector(`#${s.id}`)
          if (el && el.getBoundingClientRect().top - rootTop <= 200) {
            current = s.id
          }
        }
      }
      setActiveSection(current)

      // Continuous subtle scroll-linked depth (±10px GPU translate3d) on chapter plates
      if (!reduceMotion && window.innerWidth > 960) {
        const vh = root.clientHeight || 800
        const plates = root.querySelectorAll('.ed-chapters .ed-plate')
        plates.forEach((plate) => {
          const r = plate.getBoundingClientRect()
          const center = r.top - rootTop + r.height * 0.5
          const norm = Math.max(-1, Math.min(1, (center - vh * 0.5) / vh))
          plate.style.transform = `translate3d(0, ${(norm * 10).toFixed(1)}px, 0)`
        })
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateOnScroll)
    }

    updateOnScroll()
    root.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      root.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const jumpTo = (id) => {
    setActiveSection(id)
    scrollRef.current?.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const copyHex = (hex) => {
    navigator.clipboard?.writeText(hex).catch(() => { })
    setCopiedHex(hex)
    window.setTimeout(() => setCopiedHex(null), 1400)
  }

  const analytics = ANALYTICS_VIEWS.find((v) => v.id === analyticsId)
  const testView = TEST_VIEWS.find((v) => v.id === testId)
  const dsView = DS_VIEWS.find((v) => v.id === dsId)

  return (
    <div className="ed-overlay" role="dialog" aria-modal="true" aria-label="TunnelQuiz case study">
      {/* Compact mobile top bar (hidden on desktop) */}
      <header className="ed-mobile-bar">
        <div className="ed-mobile-bar-inner">
          <button type="button" className="ed-back" onClick={onClose}>
            <ArrowLeft size={15} />
            <span>Home</span>
          </button>
          <span className="ed-mobile-title">TunnelQuiz</span>
          <a
            href="https://tunnelquiz.com/"
            target="_blank"
            rel="noreferrer"
            className="ed-ext-link mono"
            aria-label="Open tunnelquiz.com"
          >
            <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="ed-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <nav className="ed-mobile-toc" aria-label="Jump to case study section">
          {SECTIONS.map((s) => {
            const isActive = activeSection === s.id
            return (
              <button
                key={s.id}
                type="button"
                className={`ed-mobile-toc-btn ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => {
                  jumpTo(s.id)
                  e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
                }}
              >
                {s.label}
              </button>
            )
          })}
        </nav>
      </header>

      {/* Main editorial scroll container */}
      <div ref={scrollRef} className="ed-scroll">
        <div className="ed-main">
          {/* 01. HERO (12-column editorial grid) */}
          <section id="overview" className="ed-hero">
            <div className="ed-container ed-hero-grid">
              <div className="ed-hero-top">
                <button type="button" className="ed-hero-home" onClick={onClose}>
                  ← Home
                </button>
                <a
                  href="https://tunnelquiz.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="ed-ext-link mono"
                >
                  <span>tunnelquiz.com</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <div className="ed-hero-copy">
                <div className="ed-brand-eyebrow ed-enter-deco">
                  <img
                    src={asset('/projects/tunnelquiz/tq-logo-horizontal.webp')}
                    alt="TunnelQuiz"
                    className="ed-eyebrow-logo"
                  />
                  <span className="ed-eyebrow-sep" aria-hidden="true" />
                  <span className="mono ed-muted">Codewinglet</span>
                </div>

                <h1 className="ed-title ed-enter-lead">
                  Designing TunnelQuiz for{' '}
                  <span className="ed-title-accent">clarity, speed, and trust.</span>
                </h1>

                <p className="ed-deck ed-enter-support">
                  An AI-proctored online assessment platform across hiring, workforce evaluation, and
                  education: reworking core admin workflows, a three-tier analytics suite, responsive
                  mobile journeys, and three AI test formats.
                </p>
              </div>

              <dl className="ed-meta ed-enter-deco">
                <div>
                  <dt className="mono">Role</dt>
                  <dd>Product Designer &amp; UX Analyst</dd>
                </div>
                <div>
                  <dt className="mono">Scope</dt>
                  <dd>Admin UX · Analytics · Mobile · 3 Test UIs</dd>
                </div>
                <div>
                  <dt className="mono">Tools</dt>
                  <dd>Claude Code · Claude Design · Onlook · Figma Make · PostHog</dd>
                </div>
                <div>
                  <dt className="mono">Year</dt>
                  <dd>2026</dd>
                </div>
              </dl>

              <div className="ed-hero-media">
                <HeroCollage
                  scrollRef={scrollRef}
                  onInspect={(item) => setLightbox(item)}
                />
              </div>
            </div>
          </section>

          {/* 02. THE SHORT VERSION (12-col summary + 4 KPI strip) */}
          <section className="ed-band ed-band-full ed-summary-band">
            <div className="ed-container">
              <h2 className="ed-summary-heading">The short version</h2>

              <div className="ed-tldr">
                <div className="ed-tldr-col">
                  <h3>The problem</h3>
                  <p>
                    The AI-built v1 shipped fast, leaving <strong>inconsistent UI</strong>, cluttered
                    screens, and <strong>multi-click admin flows</strong> that slowed daily grading
                    and test setup.
                  </p>
                </div>
                <div className="ed-tldr-col">
                  <h3>What I did</h3>
                  <p>
                    Audited usage with <strong>PostHog + Claude</strong>, rebuilt{' '}
                    <strong>core admin workflows</strong>, designed analytics from scratch, and
                    shaped the mobile and AI test experiences.
                  </p>
                </div>
                <div className="ed-tldr-col">
                  <h3>What changed</h3>
                  <p>
                    A unified design system, <strong>fewer-click flows</strong>, complete empty and
                    error states, and <strong>working HTML prototypes</strong> ready for real
                    stakeholder review.
                  </p>
                </div>
              </div>

              <div className="ed-kpi-strip" aria-label="Project scope summary">
                <div className="ed-kpi">
                  <strong className="ed-kpi-num">05</strong>
                  <span className="ed-kpi-label">Admin flows reworked</span>
                  <span className="ed-kpi-sub">Grading, creation, library &amp; details</span>
                </div>
                <div className="ed-kpi">
                  <strong className="ed-kpi-num">03</strong>
                  <span className="ed-kpi-label">Analytics views</span>
                  <span className="ed-kpi-sub">Global, assessment &amp; test level</span>
                </div>
                <div className="ed-kpi">
                  <strong className="ed-kpi-num">03</strong>
                  <span className="ed-kpi-label">AI test-type UIs</span>
                  <span className="ed-kpi-sub">AI Chat, AI Video &amp; Coding</span>
                </div>
                <div className="ed-kpi">
                  <strong className="ed-kpi-num">15</strong>
                  <span className="ed-kpi-label">Mobile candidate steps</span>
                  <span className="ed-kpi-sub">Sign in through complete &amp; errors</span>
                </div>
              </div>
            </div>
          </section>

          {/* BODY CHAPTERS: Sidebar lives in-flow right beside content & sticks on scroll */}
          <div className="ed-chapters-shell ed-container">
            <aside className="ed-toc-col" aria-label="On this page">
              <div className="ed-toc">
                <button type="button" className="ed-toc-home" onClick={onClose}>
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

            <div className="ed-chapters">

              {/* 03. WAY OF WORKING (Interactive 5-step graphical redesign process) */}
              <section id="process" className="ed-band">
                <div className="ed-wrap-wide">
                  <div className="ed-prose-head">
                    <span className="mono ed-label">Way of working</span>
                    <h2>How I rebuilt v1 for production.</h2>
                    <p>
                      Five connected steps from PostHog diagnostics to handoff. Select any stage to
                      inspect the work and deliverables.
                    </p>
                  </div>

                  <RedesignProcessGraphic />
                </div>
              </section>

              {/* 04. ADMIN REDESIGN (Hairline ledger + two clean spreads) */}
              <section id="admin" className="ed-band">
                <div className="ed-wrap">
                  <div className="ed-prose-head">
                    <span className="mono ed-label">Admin experience</span>
                    <h2>Five core workflows rebuilt for daily speed.</h2>
                    <p>
                      Recruiters spend hours inside the admin panel. Removing ambiguity, nested modals,
                      and fragile states mattered more than decorative polish.
                    </p>
                  </div>

                  <div className="ed-ledger ed-ledger-compare">
                    {FLOW_LEDGER.map((row) => (
                      <div key={row.name} className="ed-compare-row">
                        <h3>{row.name}</h3>
                        <div>
                          <span className="mono ed-micro">Before</span>
                          <p>{row.before}</p>
                        </div>
                        <div>
                          <span className="mono ed-micro is-accent">After</span>
                          <p>{row.after}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ed-wrap-wide ed-spread-stack">
                  <div className="ed-spread">
                    <div className="ed-spread-copy">
                      <span className="mono ed-label">Entry &amp; trust</span>
                      <h3>A calm sign-in built around clarity</h3>
                      <p>
                        Live production entry pairing straightforward product framing on the left with
                        uncluttered email and SSO access on the right.
                      </p>
                    </div>
                    <figure className="ed-plate">
                      <button
                        type="button"
                        className="ed-plate-btn"
                        onClick={() => setLightbox({ src: asset('/projects/tunnelquiz/01-admin-dashboard.webp'), caption: 'Live TunnelQuiz admin sign-in screen' })}
                      >
                        <img src={asset('/projects/tunnelquiz/01-admin-dashboard.webp')} alt="TunnelQuiz admin sign-in screen" loading="eager" decoding="async" />
                        <span className="ed-plate-zoom"><Maximize2 size={13} /> Inspect</span>
                      </button>
                    </figure>
                  </div>

                  <div className="ed-spread is-flip">
                    <div className="ed-spread-copy">
                      <span className="mono ed-label">Library → Add test</span>
                      <h3>Explicit cloning, transparent plan locks</h3>
                      <p>
                        Admins can scan 30 ready-made tests by format, difficulty, and scoring mode. Locked
                        items name their tier directly, and <strong>+ Use</strong> makes clear it creates
                        an editable copy in Tests.
                      </p>
                    </div>
                    <figure className="ed-plate">
                      <button
                        type="button"
                        className="ed-plate-btn"
                        onClick={() => setLightbox({ src: asset('/projects/tunnelquiz/tq-library-flow.webp'), caption: 'Library → Add Test flow' })}
                      >
                        <img src={asset('/projects/tunnelquiz/tq-library-flow.webp')} alt="TunnelQuiz test library interface" loading="eager" decoding="async" />
                        <span className="ed-plate-zoom"><Maximize2 size={13} /> Inspect</span>
                      </button>
                    </figure>
                  </div>
                </div>
              </section>

              {/* 06. ANALYTICS SUITE (Same underline tabs + asymmetric editorial layout as Test UIs) */}
              <section id="analytics" className="ed-band">
                <div className="ed-wrap">
                  <div className="ed-prose-head">
                    <span className="mono ed-label">Analytics suite</span>
                    <h2>Three zoom levels, one visual language.</h2>
                    <p>
                      Designed from scratch so admins can move smoothly from organization-wide trends to
                      individual test distributions.
                    </p>
                  </div>

                  <div className="ed-underline-tabs ed-tabs-wide" role="tablist" aria-label="Analytics views">
                    {ANALYTICS_VIEWS.map((v, idx) => (
                      <button
                        key={v.id}
                        type="button"
                        role="tab"
                        aria-selected={analyticsId === v.id}
                        tabIndex={analyticsId === v.id ? 0 : -1}
                        className={analyticsId === v.id ? 'is-active' : ''}
                        onClick={() => setAnalyticsId(v.id)}
                        onKeyDown={(e) =>
                          handleTabKeyDown(e, ANALYTICS_VIEWS, idx, (next) => setAnalyticsId(next.id))
                        }
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ed-wrap-wide ed-spread is-flip ed-swap" key={analyticsId}>
                  <figure className="ed-plate">
                    <button
                      type="button"
                      className="ed-plate-btn"
                      onClick={() => setLightbox({ src: analytics.src, caption: `${analytics.title} · ${analytics.meta}` })}
                    >
                      <img src={analytics.src} alt={`TunnelQuiz ${analytics.title}`} loading="eager" decoding="async" />
                      <span className="ed-plate-zoom"><Maximize2 size={13} /> Inspect</span>
                    </button>
                  </figure>

                  <div className="ed-spread-copy">
                    <span className="mono ed-label">{analytics.meta}</span>
                    <h3>{analytics.title}</h3>
                    <p>{analytics.lead}</p>
                    <ul className="ed-clean-list">
                      {analytics.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* 07. THREE AI TEST UIs (Underline tabs + asymmetric editorial view) */}
              <section id="tests" className="ed-band">
                <div className="ed-wrap">
                  <div className="ed-prose-head">
                    <span className="mono ed-label">Candidate experience · 3 test UIs</span>
                    <h2>Calm interfaces when the stakes feel high.</h2>
                    <p>
                      Proctored exams can easily feel hostile. Across AI Chat, AI Video, and Coding tests,
                      every screen explains what happens next before the clock starts.
                    </p>
                  </div>

                  <div className="ed-underline-tabs ed-tabs-wide" role="tablist" aria-label="AI test interfaces">
                    {TEST_VIEWS.map((v, idx) => (
                      <button
                        key={v.id}
                        type="button"
                        role="tab"
                        aria-selected={testId === v.id}
                        tabIndex={testId === v.id ? 0 : -1}
                        className={testId === v.id ? 'is-active' : ''}
                        onClick={() => setTestId(v.id)}
                        onKeyDown={(e) =>
                          handleTabKeyDown(e, TEST_VIEWS, idx, (next) => setTestId(next.id))
                        }
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ed-wrap-wide ed-spread ed-swap" key={testId}>
                  <figure className="ed-plate">
                    <button
                      type="button"
                      className="ed-plate-btn"
                      onClick={() => setLightbox({ src: testView.src, caption: `${testView.label} · ${testView.meta}` })}
                    >
                      <img src={testView.src} alt={`TunnelQuiz ${testView.label} test interface`} loading="eager" decoding="async" />
                      <span className="ed-plate-zoom"><Maximize2 size={13} /> Inspect</span>
                    </button>
                  </figure>

                  <div className="ed-spread-copy">
                    <span className="mono ed-label">{testView.meta}</span>
                    <h3>{testView.label} interview</h3>
                    <p>{testView.lead}</p>
                    <ul className="ed-clean-list">
                      {testView.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* 08. MOBILE RESPONSIVE (4 live interactive mobile test types inside original iPhone bezel) */}
              <section id="mobile" className="ed-band">
                <div className="ed-wrap-wide">
                  <MobileFlowExplorer />
                </div>
              </section>

              {/* 09. DESIGN SYSTEM + BRAND + TOOLS */}
              <section id="system" className="ed-band">
                <div className="ed-wrap">
                  <div className="ed-prose-head">
                    <span className="mono ed-label">System &amp; brand · Part 2 companion</span>
                    <h2>Built on semantic tokens and compact density.</h2>
                    <p>
                      A light-mode system uniting 87 components (50 Base, 18 Application, and 19
                      Candidate modules including Timer, QuestionGrid, and Pip) with 21 foundation
                      guides. Brand emerald drives action, selection, and focus, never status,
                      scores, or pass/fail. Click any swatch to copy.
                    </p>
                  </div>

                  <div className="ed-color-bar" role="group" aria-label="TunnelQuiz semantic color tokens">
                    {BRAND_SWATCHES.map((s) => (
                      <button
                        key={s.hex}
                        type="button"
                        className="ed-color-band"
                        style={{ backgroundColor: s.hex, color: s.ink }}
                        onClick={() => copyHex(s.hex)}
                        aria-label={`Copy ${s.name} ${s.hex}`}
                      >
                        <span className="ed-band-name">{s.name}</span>
                        <span className="mono ed-band-hex">{copiedHex === s.hex ? 'Copied' : s.hex}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Design System Documentation Switcher */}
                <div className="ed-wrap" style={{ marginTop: '3.25rem' }}>
                  <div className="ed-underline-tabs ed-tabs-wide" role="tablist" aria-label="Design system documentation views">
                    {DS_VIEWS.map((v, idx) => (
                      <button
                        key={v.id}
                        type="button"
                        role="tab"
                        aria-selected={dsId === v.id}
                        tabIndex={dsId === v.id ? 0 : -1}
                        className={dsId === v.id ? 'is-active' : ''}
                        onClick={() => setDsId(v.id)}
                        onKeyDown={(e) =>
                          handleTabKeyDown(e, DS_VIEWS, idx, (next) => setDsId(next.id))
                        }
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ed-wrap-wide ed-swap" key={dsId}>
                  <figure className="ed-plate">
                    <button
                      type="button"
                      className="ed-plate-btn"
                      onClick={() => setLightbox({ src: dsView.src, caption: `TunnelQuiz Design System · ${dsView.label}` })}
                    >
                      <img src={dsView.src} alt={`TunnelQuiz Design System ${dsView.label}`} loading="eager" decoding="async" />
                      <span className="ed-plate-zoom"><Maximize2 size={13} /> Inspect</span>
                    </button>
                    <figcaption className="ed-caption">{dsView.caption}</figcaption>
                  </figure>
                </div>

                {/* System architecture specs ledger */}
                <div className="ed-wrap" style={{ marginTop: '3.25rem' }}>
                  <span className="mono ed-label">System architecture</span>
                  <ul className="ed-ledger ed-ledger-tools">
                    {SYSTEM_SPECS.map((item) => (
                      <li key={item.label}>
                        <strong>{item.label}</strong>
                        <span>{item.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="ed-wrap" style={{ marginTop: '4rem' }}>
                  <h2 className="ed-reflect-heading">Tools &amp; analytics stack</h2>
                  <div className="ed-tool-showcase">
                    <div className="ed-tool-dock" role="tablist" aria-label="Select a tool to inspect">
                      {TOOL_LEDGER.map((t, i) => {
                        const isSelected = toolIdx === i
                        return (
                          <button
                            key={t.tool}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            tabIndex={isSelected ? 0 : -1}
                            className={`ed-dock-tile ${isSelected ? 'is-active' : ''}`}
                            onClick={() => setToolIdx(i)}
                            onMouseEnter={() => setToolIdx(i)}
                          >
                            <span
                              className={`ed-dock-icon${t.icon === 'posthog-claude' ? ' is-pair' : ''}`}
                              aria-hidden="true"
                            >
                              {t.icon === 'posthog-claude' ? (
                                <>
                                  <ToolIcon id="posthog" size={16} />
                                  <ToolIcon id="claude-design" size={15} />
                                </>
                              ) : (
                                <ToolIcon id={t.icon} size={20} />
                              )}
                            </span>
                            <span className="ed-dock-label">{t.tool}</span>
                          </button>
                        )
                      })}
                    </div>

                    <div className="ed-tool-spot" role="tabpanel" aria-live="polite">
                      <div className="ed-spot-head">
                        <span
                          className={`ed-spot-icon${activeTool.icon === 'posthog-claude' ? ' is-pair' : ''}`}
                          aria-hidden="true"
                        >
                          {activeTool.icon === 'posthog-claude' ? (
                            <>
                              <ToolIcon id="posthog" size={18} />
                              <ToolIcon id="claude-design" size={17} />
                            </>
                          ) : (
                            <ToolIcon id={activeTool.icon} size={22} />
                          )}
                        </span>
                        <div className="ed-spot-title-wrap">
                          <strong className="ed-spot-name">{activeTool.tool}</strong>
                          <span className="ed-spot-cat">{activeTool.role}</span>
                        </div>
                        <span className="ed-spot-count">
                          {String(toolIdx + 1).padStart(2, '0')} / {String(TOOL_LEDGER.length).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="ed-spot-desc">{activeTool.usage}</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 10. REFLECTION + FOOTER NAV */}
              <section className="ed-band ed-surface-footer ed-last">
                <div className="ed-wrap">
                  <div className="ed-reflect">
                    <div className="ed-reflect-col">
                      <h2 className="ed-reflect-heading">What I learned</h2>
                      <ul className="ed-reflect-list">
                        <li>
                          <strong>UX analysis &amp; simpler flows</strong>
                          <p>I spent most of my time spotting friction and simplifying flows so users can finish tasks faster without confusion.</p>
                        </li>
                        <li>
                          <strong>Faster design-to-code handoff</strong>
                          <p>Moving from Figma to Claude Design, Claude Code, and Onlook cut handoff time sharply because developers got usable frontend code directly.</p>
                        </li>
                        <li>
                          <strong>Designing with limited data</strong>
                          <p>Early on there weren’t enough customers for PostHog data to decide everything, so I balanced careful assumptions with direct feedback from the hiring team — since each organization treats features differently.</p>
                        </li>
                      </ul>
                    </div>
                    <div className="ed-reflect-col">
                      <h2 className="ed-reflect-heading">How I validated flows</h2>
                      <ul className="ed-reflect-list">
                        <li>
                          <strong>Custom persona-testing skill</strong>
                          <p>I built a Claude skill that walks through my flows from different user persona mindsets to catch confusion and edge cases early.</p>
                        </li>
                        <li>
                          <strong>Direct hiring-team input</strong>
                          <p>Regular conversations with the hiring team and company director grounded the product in their real day-to-day hiring problems.</p>
                        </li>
                        <li>
                          <strong>Flexible, role-dependent decisions</strong>
                          <p>Where PostHog traffic was still too small, I checked whether a flow should stay flexible across different organizations instead of forcing one assumption.</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {copiedHex ? `Copied ${copiedHex} to clipboard` : ''}
      </span>

      {/* Lightbox */}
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
