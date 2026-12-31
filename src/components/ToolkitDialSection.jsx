import { useEffect, useMemo, useRef, useState } from 'react'
import { asset } from '../utils/asset'
import './ToolkitDialSection.css'

/**
 * Official brand SVG marks stored locally under public/icons/ so every icon
 * renders crisply with zero external network requests.
 */
export function ToolIcon({ id, size = 18 }) {
  const s = { width: size, height: size, objectFit: 'contain', display: 'block' }
  switch (id) {
    case 'figma':
      return <img src={asset('/icons/figma.svg')} alt="" style={s} aria-hidden="true" />
    case 'figma-make':
      return (
        <span
          aria-hidden="true"
          style={{
            width: size + 4,
            height: size + 4,
            borderRadius: 6,
            background: '#1E1E1E',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={asset('/icons/figma.svg')}
            alt=""
            style={{ width: size - 3, height: size - 3, objectFit: 'contain', display: 'block' }}
          />
        </span>
      )
    case 'claude-code':
      return (
        <span
          aria-hidden="true"
          style={{
            width: size + 4,
            height: size + 4,
            borderRadius: 6,
            background: '#141413',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={asset('/icons/claude.svg')}
            alt=""
            style={{ width: size - 3, height: size - 3, objectFit: 'contain', display: 'block' }}
          />
        </span>
      )
    case 'claude-design':
      return <img src={asset('/icons/claude.svg')} alt="" style={s} aria-hidden="true" />
    case 'onlook':
      return <img src={asset('/icons/onlook.svg')} alt="" style={s} aria-hidden="true" />
    case 'posthog':
      return (
        <img
          src={asset('/icons/posthog.svg')}
          alt=""
          style={{ width: size + 4, height: size, objectFit: 'contain', display: 'block' }}
          aria-hidden="true"
        />
      )
    case 'framer':
      return <img src={asset('/icons/framer.svg')} alt="" style={s} aria-hidden="true" />
    case 'shadcn':
      return <img src={asset('/icons/shadcnui.svg')} alt="" style={s} aria-hidden="true" />
    default:
      return null
  }
}

const TOOLS = [
  {
    id: 'figma',
    name: 'Figma',
    category: 'Design',
    description: 'Every screen, user flow, token scale, and variant starts here.',
    meta: 'Daily · Primary',
  },
  {
    id: 'figma-make',
    name: 'Figma Make',
    category: 'AI Prototype',
    description: 'Fast flow explorations and interactive stakeholder walkthroughs.',
    meta: 'TunnelQuiz',
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    category: 'AI Engineering',
    description: 'Building clickable HTML & web prototypes and refining UI states.',
    meta: 'Daily · Shipping',
  },
  {
    id: 'claude-design',
    name: 'Claude Design',
    category: 'AI Design',
    description: 'Exploring layout directions, state matrices, and sharper UX copy.',
    meta: 'Ideation',
  },
  {
    id: 'onlook',
    name: 'Onlook',
    category: 'Visual Code',
    description: 'Direct visual tuning on running components for spacing and polish.',
    meta: 'UI Craft',
  },
  {
    id: 'posthog',
    name: 'PostHog',
    category: 'Analytics',
    description: 'Funnel tracking and session audits paired with Claude to spot friction.',
    meta: 'UX Research',
  },
  {
    id: 'framer',
    name: 'Framer',
    category: 'Web & Motion',
    description: 'Publishing responsive sites and interactive layouts straight from design.',
    meta: 'Shipping',
  },
  {
    id: 'shadcn',
    name: 'shadcn/ui',
    category: 'Components',
    description: 'Accessible primitives structured cleanly with semantic design tokens.',
    meta: 'Design Systems',
  },
]

// Scatter coordinates as fractions of viewport half-width / half-height (4 right, 4 left)
const NODE_SLOTS = [
  { side: 1, x: 0.50, y: -0.60 },
  { side: 1, x: 0.68, y: -0.20 },
  { side: 1, x: 0.52, y: 0.22 },
  { side: 1, x: 0.66, y: 0.62 },
  { side: -1, x: 0.58, y: -0.56 },
  { side: -1, x: 0.68, y: -0.16 },
  { side: -1, x: 0.50, y: 0.24 },
  { side: -1, x: 0.64, y: 0.62 },
]

const RING_RADIUS = 80
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

export default function ToolkitDialSection() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const ringRef = useRef(null)
  const progressArcRef = useRef(null)
  const cueFillRef = useRef(null)
  const nodeRefs = useRef([])
  const tickRefs = useRef([])
  const needleRefs = useRef([])
  const stemRefs = useRef([])
  const dotRefs = useRef([])
  const revealedRef = useRef(0)

  const [revealedCount, setRevealedCount] = useState(0)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [lockedIndex, setLockedIndex] = useState(-1)
  const [mobileIndex, setMobileIndex] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  const total = TOOLS.length
  const shownIndex = activeIndex >= 0 ? activeIndex : lockedIndex
  const activeTool = shownIndex >= 0 ? TOOLS[shownIndex] : null
  const mobileTool = TOOLS[mobileIndex] || TOOLS[0]

  const ticks = useMemo(() => {
    const arr = []
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * Math.PI * 2
      const inner = i % 8 === 0 ? 73.5 : 75.5
      arr.push({
        x1: Math.sin(a) * inner,
        y1: -Math.cos(a) * inner,
        x2: Math.sin(a) * 78.2,
        y2: -Math.cos(a) * 78.2,
      })
    }
    return arr
  }, [])

  useEffect(() => {
    if (!window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage) return undefined

    let rafId = 0

    const layout = (progress) => {
      const isStatic = reducedMotion || window.innerWidth <= 960
      const p = isStatic ? 1 : progress
      const count = Math.min(total, Math.round(p * total))
      if (count !== revealedRef.current) {
        revealedRef.current = count
        setRevealedCount(count)
      }

      // Rotate dial smoothly as you scroll through the section
      if (ringRef.current) {
        const angle = isStatic ? 0 : p * 36
        ringRef.current.style.transform = `rotate(${angle}deg)`
      }

      // Emerald progress arc
      if (progressArcRef.current) {
        progressArcRef.current.style.strokeDashoffset = String(
          RING_CIRCUMFERENCE * (1 - p),
        )
      }

      if (cueFillRef.current) {
        cueFillRef.current.style.transform = `scaleX(${p})`
      }

      // Tick marks progressively brighten in (keep subtle 0.22 baseline so #tools never looks empty)
      const tickFloat = p * 96 * 1.15
      for (let i = 0; i < tickRefs.current.length; i++) {
        const el = tickRefs.current[i]
        if (el) el.style.opacity = String(isStatic ? 1 : Math.max(0.22, clamp(tickFloat - i)))
      }

      // Spokes, stems & endpoint dots
      const toolFloat = p * total * 1.08
      for (let i = 0; i < total; i++) {
        const k = isStatic ? 1 : clamp(toolFloat - i)
        if (needleRefs.current[i]) {
          needleRefs.current[i].style.opacity = String(Math.max(0.14, k))
        }
        if (stemRefs.current[i]) {
          stemRefs.current[i].style.opacity = String(Math.max(0.12, clamp(k * 1.15)))
        }
        if (dotRefs.current[i]) {
          dotRefs.current[i].style.opacity = String(Math.max(0.14, clamp(k * 1.25)))
        }
      }

      // Desktop orbital node placement
      const stageW = stage.clientWidth
      const stageH = stage.clientHeight
      const isMobile = window.innerWidth <= 960
      if (!isMobile) {
        const dialSize = Math.min(480, Math.max(320, stageW * 0.36))
        const innerRadius = dialSize * 0.5 + 32
        const maxSideRoom = Math.max(120, stageW * 0.5 - innerRadius - 72)
        const verticalSpan = Math.min(stageH * 0.34, 232)

        for (let i = 0; i < total; i++) {
          const el = nodeRefs.current[i]
          if (!el) continue
          const slot = NODE_SLOTS[i]
          const k = isStatic ? 1 : clamp((p * total - i * 0.85) * 0.72)
          const eased = easeOutCubic(k)
          const xOffset = slot.side * (innerRadius + 44 + (slot.x - 0.44) * maxSideRoom * 1.85)
          const yOffset = slot.y * verticalSpan
          const driftY = (1 - eased) * 20
          const scale = 0.92 + eased * 0.08

          el.style.opacity = String(eased)
          el.style.transform = `translate(-50%, -50%) translate3d(${xOffset}px, ${yOffset + driftY}px, 0) scale(${scale})`
          el.classList.toggle('is-ready', eased > 0.65)
        }
      }
    }

    const computeAndRender = () => {
      rafId = 0
      const rect = section.getBoundingClientRect()
      const maxScroll = Math.max(1, section.offsetHeight - (window.innerHeight - 68))
      const raw = (68 - rect.top) / maxScroll
      layout(clamp(raw))
    }

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeAndRender)
      }
    }

    computeAndRender()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(rafId)
    }
  }, [reducedMotion, total])

  const formattedCount = String(revealedCount).padStart(2, '0')
  const formattedTotal = String(total).padStart(2, '0')

  return (
    <section id="tools" ref={sectionRef} className="tk-section" aria-label="Tools and stack">
      <div className="tk-sticky">
        <div className="container tk-header">
          <div>
            <span className="section-eyebrow">Toolkit</span>
            <h2 className="tk-header-title">Tools I design &amp; build with</h2>
          </div>
          <span className="tk-header-aside">
            {formattedCount} / {formattedTotal} tools · Hover or tap to inspect
          </span>
          <span className="tk-header-aside-mobile">
            {formattedTotal} tools · Design → AI → Code
          </span>
        </div>

        <div ref={stageRef} className="tk-stage">
          {/* Central Precision Dial */}
          <div className="tk-dial" aria-hidden="true">
            <svg viewBox="-115 -115 230 230" className="tk-dial-svg">
              <circle cx="0" cy="0" r={RING_RADIUS} className="tk-progress-track" />
              <circle
                ref={progressArcRef}
                cx="0"
                cy="0"
                r={RING_RADIUS}
                className="tk-progress-arc"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE}
              />

              <g ref={ringRef} className="tk-ring-group">
                {ticks.map((t, i) => (
                  <line
                    key={i}
                    ref={(el) => { tickRefs.current[i] = el }}
                    x1={t.x1}
                    y1={t.y1}
                    x2={t.x2}
                    y2={t.y2}
                    className="tk-tick"
                    style={{ opacity: 0 }}
                  />
                ))}

                {TOOLS.map((tool, i) => {
                  const deg = (i / total) * 360
                  const isActive = shownIndex === i
                  const outerLen = i % 2 === 0 ? 92 : 97
                  const rad = ((i + 0.5) / total) * Math.PI * 2
                  return (
                    <g key={tool.id} transform={`rotate(${deg})`}>
                      <line
                        ref={(el) => { needleRefs.current[i] = el }}
                        x1="0"
                        y1="-50"
                        x2="0"
                        y2="-71"
                        className={`tk-needle ${isActive ? 'is-active' : ''}`}
                        style={{ opacity: 0 }}
                      />
                      <line
                        ref={(el) => { stemRefs.current[i] = el }}
                        x1="0"
                        y1="-84"
                        x2="0"
                        y2={-outerLen}
                        className={`tk-spoke-stem ${isActive ? 'is-active' : ''}`}
                        style={{ opacity: 0 }}
                      />
                      <circle
                        ref={(el) => { dotRefs.current[i] = el }}
                        cx="0"
                        cy={-(outerLen + 3)}
                        r="2.8"
                        className={`tk-spoke-dot ${isActive ? 'is-active' : ''}`}
                        style={{ opacity: 0 }}
                      />
                      <circle
                        cx={Math.sin(rad) * 101}
                        cy={-Math.cos(rad) * 101}
                        r="1.05"
                        className="tk-outer-dot"
                        transform={`rotate(${-deg})`}
                      />
                    </g>
                  )
                })}
              </g>
            </svg>

            <div className="tk-center">
              <div className="tk-center-inner">
                <div className="tk-center-grid">
                  <div className={`tk-center-default ${activeTool ? 'is-hidden' : ''}`}>
                    <div className="tk-count-wrap">
                      <span className="tk-count-num">{formattedCount}</span>
                      <span className="tk-count-total">/ {formattedTotal}</span>
                    </div>
                    <p className="tk-center-label">Design → AI → Code</p>
                    <p className="tk-center-sub">
                      {revealedCount >= total
                        ? 'Full stack unlocked. Hover or tap any tool to inspect.'
                        : 'Scroll to unlock the stack. Hover any tool to see how I use it.'}
                    </p>
                  </div>

                  <div className={`tk-center-detail ${activeTool ? 'is-visible' : ''}`}>
                    {activeTool && (
                      <>
                        <span className="tk-detail-icon">
                          <ToolIcon id={activeTool.id} size={22} />
                        </span>
                        <span className="tk-detail-cat">{activeTool.category}</span>
                        <h3 className="tk-detail-name">{activeTool.name}</h3>
                        <p className="tk-detail-desc">{activeTool.description}</p>
                        <span className="tk-detail-meta">{activeTool.meta}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop orbiting tool nodes */}
          <div className="tk-nodes-layer">
            {TOOLS.map((tool, i) => {
              const isActive = shownIndex === i
              return (
                <button
                  key={tool.id}
                  ref={(el) => { nodeRefs.current[i] = el }}
                  type="button"
                  className={`tk-node ${isActive ? 'is-active' : ''}`}
                  aria-pressed={lockedIndex === i}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(-1)}
                  onFocus={() => setActiveIndex(i)}
                  onBlur={() => setActiveIndex(-1)}
                  onClick={() => setLockedIndex((prev) => (prev === i ? -1 : i))}
                >
                  <span className="tk-node-icon">
                    <ToolIcon id={tool.id} size={17} />
                  </span>
                  <span className="tk-node-text">
                    <span className="tk-node-name">{tool.name}</span>
                    <span className="tk-node-cat">{tool.category}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Mobile interactive tool dock + spotlight card */}
          <div className="tk-mobile-showcase">
            <div className="tk-mobile-dock" role="tablist" aria-label="Select a tool to inspect">
              {TOOLS.map((tool, i) => {
                const isSelected = mobileIndex === i
                return (
                  <button
                    key={tool.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    className={`tk-dock-tile ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setMobileIndex(i)}
                  >
                    <span className="tk-dock-icon" aria-hidden="true">
                      <ToolIcon id={tool.id} size={20} />
                    </span>
                    <span className="tk-dock-label">{tool.name}</span>
                  </button>
                )
              })}
            </div>

            <div className="tk-spotlight" role="tabpanel" aria-live="polite">
              <div className="tk-spot-head">
                <span className="tk-spot-icon" aria-hidden="true">
                  <ToolIcon id={mobileTool.id} size={22} />
                </span>
                <div className="tk-spot-title-wrap">
                  <strong className="tk-spot-name">{mobileTool.name}</strong>
                  <span className="tk-spot-cat">{mobileTool.category}</span>
                </div>
                <span className="tk-spot-count">
                  {String(mobileIndex + 1).padStart(2, '0')} / {formattedTotal}
                </span>
              </div>
              <p className="tk-spot-desc">{mobileTool.description}</p>
              <div className="tk-spot-foot">
                <span className="tk-spot-meta">{mobileTool.meta}</span>
                <span className="tk-spot-hint">Tap any icon above</span>
              </div>
            </div>
          </div>
        </div>

        <div className="tk-footer-cue" aria-hidden="true">
          <span>Scroll</span>
          <span className="tk-cue-bar">
            <span ref={cueFillRef} className="tk-cue-fill" />
          </span>
          <span>{formattedCount}/{formattedTotal}</span>
        </div>
      </div>
    </section>
  )
}
