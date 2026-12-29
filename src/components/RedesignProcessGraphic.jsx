import { useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import './RedesignProcessGraphic.css'

const STEPS = [
  {
    id: 'diagnose',
    n: '01',
    title: 'Diagnose',
    summary: 'PostHog funnels and heuristic v1 audit',
    detail:
      'Analyzed PostHog funnels with Claude and ran a heuristic review of the AI-built v1 to pinpoint drop-offs, dead ends, and UI drift.',
    deliverables: 'Funnel breakdown · Heuristic audit',
    phase: 'Discovery',
  },
  {
    id: 'prioritize',
    n: '02',
    title: 'Prioritize',
    summary: 'Impact vs. effort ranking to lock scope',
    detail:
      'Ranked issues by impact and frequency, scoping the redesign across admin-side flows, candidate-side flows, and new test functionalities.',
    deliverables: 'Severity matrix · Priority flows · Scope list',
    phase: 'Scoping',
  },
  {
    id: 'simplify',
    n: '03',
    title: 'Simplify flows',
    summary: 'Fewer modal hops and clearer labels',
    detail:
      'Re-mapped user paths to remove redundant modals, collapse fragmented steps, and replace ambiguous labels with clear, action-driven copy.',
    deliverables: 'Flow maps · High-fidelity wireframes · Final UX copy',
    phase: 'Flows',
  },
  {
    id: 'build',
    n: '04',
    title: 'System & prototype',
    summary: 'Tokens, edge states & working HTML flows',
    detail:
      'Built semantic tokens and defined empty, loading, error, and edge-case states — then validated them in clickable HTML prototypes using Claude Code, Claude Design, Onlook, and Figma Make.',
    deliverables: 'Semantic tokens · State specs · HTML prototypes',
    phase: 'Foundations & Prototyping',
  },
  {
    id: 'handoff',
    n: '05',
    title: 'Handoff & track',
    summary: 'Design system and PostHog metrics',
    detail:
      'Delivered the design system and contrast audit for engineering parity, and set PostHog baselines to measure task time and completion after launch.',
    deliverables: 'Design system · Dev parity notes · PostHog baselines',
    phase: 'QA & Metrics',
  },
]

export default function RedesignProcessGraphic() {
  const [activeIdx, setActiveIdx] = useState(0)
  const step = STEPS[activeIdx]

  const onKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveIdx((idx + 1) % STEPS.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveIdx((idx - 1 + STEPS.length) % STEPS.length)
    }
  }

  return (
    <div className="rpg">
      {/* Flat Swiss-grid 5-step timeline diagram — sits directly on the page canvas */}
      <div className="rpg-diagram" role="tablist" aria-label="Redesign process steps">
        {STEPS.map((s, idx) => {
          const isActive = idx === activeIdx
          const isDone = idx < activeIdx
          return (
            <div key={s.id} className={`rpg-step-wrap ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-expanded={isActive}
                aria-controls="rpg-detail-panel"
                className={`rpg-step ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => onKeyDown(e, idx)}
              >
                <span className="rpg-marker" aria-hidden="true" />
                <span className="rpg-step-num">{s.n}</span>
                <span className="rpg-step-title">{s.title}</span>
                <span className="rpg-step-summary">{s.summary}</span>
                <ChevronDown size={16} aria-hidden="true" className="rpg-chevron" />
              </button>

              {isActive && (
                <div className="rpg-inline-detail" role="region" aria-label={`${s.n} ${s.title} details`}>
                  <p className="rpg-inline-text">{s.detail}</p>
                  <span className="rpg-inline-label">Deliverables</span>
                  <p className="rpg-inline-list">{s.deliverables}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Single flat hairline return bracket showing 05 feeds back into 01 */}
      <button
        type="button"
        className="rpg-return"
        onClick={() => setActiveIdx(0)}
        aria-label="Return to Step 01 Diagnose"
      >
        <svg viewBox="0 0 800 26" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M 720 0 L 720 14 L 80 14 L 80 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M 76 8 L 80 3 L 84 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="rpg-return-label">PostHog feedback loop</span>
      </button>

      {/* Unboxed hairline specification row for the active step */}
      <div
        id="rpg-detail-panel"
        className="rpg-detail"
        role="tabpanel"
        aria-label={`${step.n} ${step.title}`}
      >
        <div className="rpg-detail-main">
          <span className="rpg-detail-kicker">
            {step.n} — {step.phase}
          </span>
          <p className="rpg-detail-text">{step.detail}</p>
        </div>

        <div className="rpg-detail-side">
          <span className="rpg-detail-label">Deliverables</span>
          <p className="rpg-detail-list">{step.deliverables}</p>

          <div className="rpg-pager">
            <button
              type="button"
              className="rpg-pager-btn"
              onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              disabled={activeIdx === 0}
              aria-label="Previous step"
            >
              <ArrowLeft size={14} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              className="rpg-pager-btn"
              onClick={() => setActiveIdx((i) => (i + 1) % STEPS.length)}
            >
              <span>{activeIdx === STEPS.length - 1 ? 'Restart' : 'Next'}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
