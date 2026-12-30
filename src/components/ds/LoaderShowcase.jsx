import { useEffect, useRef, useState } from 'react'
import { Check, Clock, RotateCcw } from 'lucide-react'

const TEST_ICONS = {
  mcq: [
    'M6 3.5h12A2.5 2.5 0 0 1 20.5 6v12a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V6A2.5 2.5 0 0 1 6 3.5Z',
    'M7 8.5l1.2 1.2L10.5 7.5',
    'M13 8.5h4',
    'M7.5 13.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0',
    'M13 13.5h4',
    'M7.5 17h2.4',
    'M13 17h2.5',
  ],
  written: [
    'M14.5 3.5H7A2.5 2.5 0 0 0 4.5 6v12A2.5 2.5 0 0 0 7 20.5h3.5',
    'M14.5 3.5l4 4v2.5',
    'M8 9h5',
    'M8 12.5h3.5',
    'M18.6 12.4a1.5 1.5 0 0 1 2.1 2.1l-5.2 5.2-2.9.7.7-2.9Z',
  ],
  chat: [
    'M6.5 4.5h11a3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3H12l-4.5 3v-3h-1a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3Z',
    'M8 9.5h8',
    'M8 13h5',
  ],
  video: [
    'M6 5.5h7A2.5 2.5 0 0 1 15.5 8v8a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 16V8A2.5 2.5 0 0 1 6 5.5Z',
    'M15.5 10.2l3.6-2.1a.9.9 0 0 1 1.4.8v6.2a.9.9 0 0 1-1.4.8l-3.6-2.1',
    'M7.2 9.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0',
  ],
  coding: [
    'M5 4h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
    'M12 16.5V20',
    'M8 20h8',
    'M9.8 8 7.8 10.2l2 2.2',
    'M14.2 8l2 2.2-2 2.2',
  ],
}

const TEST_ORDER = ['mcq', 'written', 'chat', 'video', 'coding']

const TEST_LABELS = {
  mcq: 'MCQ Test',
  written: 'Written Test',
  chat: 'AI Chat',
  video: 'AI Video',
  coding: 'Coding',
}

function DrawnTestIcon({ icon = 'cycle' }) {
  const names = icon === 'cycle' ? TEST_ORDER : [icon]
  const refs = useRef([])
  const [activeName, setActiveName] = useState(names[0])

  useEffect(() => {
    const DRAW = 1100
    const HOLD = 700
    const OUT = 450
    const CYC = DRAW + HOLD + OUT
    const STAG = 130
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const ease = (x) => 1 - Math.pow(1 - x, 3)

    let idx = 0
    let t0 = performance.now()
    let shown = -1
    let raf = 0

    const tick = (now) => {
      const groups = refs.current
      if (groups.length) {
        let elapsed = now - t0
        if (!reduce && names.length > 1 && elapsed >= CYC) {
          idx = (idx + 1) % names.length
          t0 = now
          elapsed = 0
        }
        if (shown !== idx) {
          groups.forEach((g, i) => {
            if (g) g.style.display = i === idx ? '' : 'none'
          })
          shown = idx
          setActiveName(names[idx])
        }
        const g = groups[idx]
        if (g) {
          const paths = g.querySelectorAll('path')
          const span = Math.max(200, DRAW - STAG * (paths.length - 1))
          paths.forEach((p, i) => {
            let off = 0
            if (!reduce) {
              if (elapsed < DRAW) {
                off = 1 - ease(Math.max(0, Math.min(1, (elapsed - i * STAG) / span)))
              } else if (elapsed < DRAW + HOLD) {
                off = 0
              } else if (names.length > 1) {
                off = -ease((elapsed - DRAW - HOLD) / OUT)
              }
            }
            p.style.strokeDashoffset = String(off)
          })
          g.style.opacity =
            !reduce && names.length > 1 && elapsed > DRAW + HOLD
              ? String(1 - ease((elapsed - DRAW - HOLD) / OUT) * 0.65)
              : '1'
        }
      }
      if (!reduce) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => {
      if (raf) cancelAnimationFrame(raf)
    }
  }, [icon])

  return (
    <span className="ds-loader-icon-wrap" aria-label={TEST_LABELS[activeName]}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {names.map((name, idx) => (
          <g
            key={name}
            ref={(el) => {
              refs.current[idx] = el
            }}
            style={{ display: idx === 0 ? undefined : 'none' }}
          >
            {TEST_ICONS[name].map((d, i) => (
              <path key={i} d={d} pathLength="1" strokeDasharray="1" />
            ))}
          </g>
        ))}
      </svg>
    </span>
  )
}

export default function LoaderShowcase() {
  const [mode, setMode] = useState('cycle')
  const [left, setLeft] = useState(5)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (mode !== 'countdown' || paused) return undefined
    const id = setInterval(() => {
      setLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(id)
  }, [mode, paused])

  const resetCountdown = () => {
    setLeft(5)
    setPaused(false)
  }

  const progress = mode === 'countdown' ? (left / 5) * 100 : 100

  return (
    <div className="ds-loader-card">
      <div className="ds-loader-tabs" role="tablist" aria-label="Loader preview mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'cycle'}
          className={`ds-pill ${mode === 'cycle' ? 'is-active' : ''}`}
          onClick={() => setMode('cycle')}
        >
          Test icon cycle
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'countdown'}
          className={`ds-pill ${mode === 'countdown' ? 'is-active' : ''}`}
          onClick={() => {
            setMode('countdown')
            resetCountdown()
          }}
        >
          Next-test countdown
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'spinner'}
          className={`ds-pill ${mode === 'spinner' ? 'is-active' : ''}`}
          onClick={() => setMode('spinner')}
        >
          Brand ring &amp; dot
        </button>
      </div>

      <div className="ds-loader-stage">
        {mode === 'cycle' && (
          <div className="ds-loader-preview">
            <div className="ds-ring-loader" role="status" aria-label="Loading assessment tests">
              <span className="ds-ring-halo" aria-hidden="true" />
              <span className="ds-ring-track" aria-hidden="true" />
              <span className="ds-ring-core">
                <DrawnTestIcon icon="cycle" />
              </span>
            </div>
            <div className="ds-loader-meta">
              <span className="ds-loader-title">Preparing your test</span>
              <span className="ds-loader-sub">
                Strokes draw in and cycle through MCQ, Written, AI Chat, AI Video, and Coding.
              </span>
            </div>
          </div>
        )}

        {mode === 'countdown' && (
          <div className="ds-loader-preview">
            <div
              className="ds-ring-loader is-countdown"
              role="timer"
              aria-live="polite"
              style={{ '--ds-cd-deg': `${(progress / 100) * 360}deg` }}
            >
              <span className="ds-ring-halo" aria-hidden="true" />
              <span className="ds-ring-track is-static" aria-hidden="true" />
              <span className="ds-ring-core">
                {left === 0 ? (
                  <Check size={24} strokeWidth={2.5} />
                ) : (
                  <span key={left} className="ds-cd-num">
                    {left}
                  </span>
                )}
              </span>
            </div>
            <div className="ds-loader-meta">
              <span className="ds-cd-badge">
                {left === 0 ? 'All ready' : 'Up next · Test 2 of 5'}
              </span>
              <span className="ds-loader-title">
                {left === 0 ? 'Starting AI Video Interview' : 'AI Video Interview'}
              </span>
              <span className="ds-loader-sub is-inline">
                <Clock size={13} aria-hidden="true" />
                <span>
                  {left === 0
                    ? 'Redirecting now'
                    : `Starting in ${left} ${left === 1 ? 'second' : 'seconds'} · 20 min`}
                </span>
              </span>
              <div className="ds-cd-actions">
                <button
                  type="button"
                  className="ds-mini-btn"
                  onClick={() => setPaused((p) => !p)}
                >
                  {paused ? 'Resume' : 'Pause'}
                </button>
                <button type="button" className="ds-mini-btn" onClick={resetCountdown}>
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>Replay</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {mode === 'spinner' && (
          <div className="ds-loader-row">
            <div className="ds-loader-chip">
              <span className="ds-dot-circle" aria-hidden="true">
                {Array.from({ length: 8 }, (_, i) => (
                  <span
                    key={i}
                    style={{
                      transform: `rotate(${i * 45}deg) translateY(-16px)`,
                      opacity: 0.2 + (i / 8) * 0.8,
                    }}
                  />
                ))}
              </span>
              <span>Dot circle</span>
            </div>
            <div className="ds-loader-chip">
              <span className="ds-line-spinner" aria-hidden="true" />
              <span>Line spinner</span>
            </div>
            <div className="ds-loader-chip">
              <span className="ds-ring-loader is-sm" aria-hidden="true">
                <span className="ds-ring-halo" />
                <span className="ds-ring-track" />
                <span className="ds-ring-core">
                  <span className="ds-core-dot" />
                </span>
              </span>
              <span>Emerald halo</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
