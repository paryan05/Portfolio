import { useEffect, useRef } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { asset } from '../utils/asset'
import './HeroCollage.css'

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

/**
 * Scroll-scrubbed layered hero collage matching tunnelquiz.com's exact bloom motion:
 * - At rest near the top of the page, only the center Admin Dashboard anchors the fold
 *   while the four supporting cards sit tucked slightly behind it at low opacity/scale.
 * - As you scroll down, all four cards smoothly fan outward, scale to 1, and sharpen to
 *   opacity 1, and smoothly tuck back behind when you scroll up (100% reversible).
 * - Staggered progress windows create an organic wave (top pair leads, bottom pair trails).
 *
 * Strictly GPU-only (transform: translate3d + scale, opacity) inside a single rAF listener.
 */
export default function HeroCollage({ scrollRef, onInspect }) {
  const wrapRef = useRef(null)
  const mainRef = useRef(null)
  const analyticsRef = useRef(null)
  const insightRef = useRef(null)
  const faceRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const scroller = scrollRef?.current
    const wrap = wrapRef.current
    if (!scroller || !wrap) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resetAll = () => {
      for (const r of [mainRef, analyticsRef, insightRef, faceRef, videoRef]) {
        if (r.current) {
          r.current.style.transform = ''
          r.current.style.opacity = ''
        }
      }
    }

    if (reduceMotion) {
      resetAll()
      return undefined
    }

    let raf = null

    const updateBloom = () => {
      raf = null
      if (window.innerWidth <= 1020) {
        resetAll()
        return
      }

      const rootRect = scroller.getBoundingClientRect()
      const rect = wrap.getBoundingClientRect()
      const vh = rootRect.height || window.innerHeight

      // Map collage vertical position inside viewport:
      // start = top sits near 68% of viewport height (peeking into fold -> cleanly tucked)
      // end   = top reaches ~18% of viewport height (centered -> fully fanned out)
      const relTop = rect.top - rootRect.top
      const start = vh * 0.68
      const end = vh * 0.18
      const raw = clamp01((start - relTop) / (start - end))

      // Subtle continuous drift after blooming finishes
      const past = clamp01((end - relTop) / (vh * 0.9))

      // Lead: center main dashboard gently scales & settles first
      const pMain = easeOutCubic(clamp01(raw / 0.72))
      if (mainRef.current) {
        const s = 0.955 + pMain * 0.045
        const y = (1 - pMain) * 18
        mainRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${s.toFixed(4)})`
      }

      // Organic staggered wave: top pair leads slightly, bottom pair trails softly
      const applyCard = (el, delay, span, fromX, fromY, driftY) => {
        if (!el) return
        const local = easeOutCubic(clamp01((raw - delay) / span))
        const x = (1 - local) * fromX
        const y = (1 - local) * fromY + past * driftY
        const s = 0.88 + local * 0.12
        const op = Math.min(1, local * 1.18)
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(4)})`
        el.style.opacity = op.toFixed(3)
        el.style.pointerEvents = local > 0.25 ? 'auto' : 'none'
      }

      applyCard(analyticsRef.current, 0.0, 0.82, 118, 48, -14)
      applyCard(faceRef.current, 0.05, 0.82, -112, 44, -12)
      applyCard(insightRef.current, 0.14, 0.86, 124, -36, 14)
      applyCard(videoRef.current, 0.18, 0.82, -116, -42, 16)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateBloom)
    }

    updateBloom()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [scrollRef])

  return (
    <div className="tqc" ref={wrapRef} aria-label="TunnelQuiz admin and candidate product screens">
      {/* Center Main Anchor: Admin Dashboard (header visible) */}
      <div className="tqc-main-wrap" ref={mainRef}>
        <button
          type="button"
          className="tqc-win tqc-main"
          onClick={() =>
            onInspect({
              src: asset('/projects/tunnelquiz/tq-dashboard.webp'),
              caption: 'TunnelQuiz · Live Admin Dashboard (header & daily overview)',
            })
          }
          aria-label="Inspect live admin dashboard full size"
        >
          <div className="tqc-chrome" aria-hidden="true">
            <span className="tqc-dots">
              <i className="is-r" />
              <i className="is-y" />
              <i className="is-g" />
            </span>
            <span className="tqc-url">app.tunnelquiz.com/dashboard</span>
          </div>
          <div className="tqc-media tqc-media-main">
            <img
              src={asset('/projects/tunnelquiz/tq-dashboard.webp')}
              alt="TunnelQuiz live admin dashboard with header bar"
            />
          </div>
        </button>
      </div>

      {/* Top-Left Floating Card: Analytics (tight crop on Attempts + KPIs) */}
      <div className="tqc-float tqc-analytics" ref={analyticsRef}>
        <button
          type="button"
          className="tqc-win tqc-win-sm"
          onClick={() =>
            onInspect({
              src: asset('/projects/tunnelquiz/tq-global-analytics.webp'),
              caption: 'TunnelQuiz · Global Analytics (KPIs, Attempts trend & funnel)',
            })
          }
          aria-label="Inspect Global Analytics full size"
        >
          <div className="tqc-chrome is-compact" aria-hidden="true">
            <span className="tqc-dots">
              <i className="is-r" />
              <i className="is-y" />
              <i className="is-g" />
            </span>
            <span className="tqc-url">Analytics</span>
          </div>
          <div className="tqc-media tqc-media-analytics">
            <img
              src={asset('/projects/tunnelquiz/tq-global-analytics.webp')}
              alt="TunnelQuiz full global analytics dashboard"
            />
          </div>
        </button>
      </div>

      {/* Bottom-Left Floating Card: Light PostHog + Claude workflow micro-card */}
      <div className="tqc-float tqc-insight" ref={insightRef}>
        <div className="tqc-insight-card" aria-label="PostHog and Claude audit workflow note">
          <div className="tqc-insight-head">
            <span className="tqc-insight-brand">
              <Sparkles size={12} aria-hidden="true" />
              <span>PostHog · Claude audit</span>
            </span>
            <span className="tqc-insight-dot" aria-hidden="true" />
          </div>

          <ul className="tqc-insight-list">
            <li>
              <span className="tqc-bullet is-amber" aria-hidden="true" />
              <span>
                <strong>Funnel signal</strong>
                <small>Drop-off spotted in grading flow</small>
              </span>
            </li>
            <li>
              <span className="tqc-bullet is-teal" aria-hidden="true" />
              <span>
                <strong>UX finding</strong>
                <small>Modal hops split reviewer context</small>
              </span>
            </li>
            <li>
              <span className="tqc-bullet is-done" aria-hidden="true">
                <Check size={9} strokeWidth={3} />
              </span>
              <span>
                <strong>Redesigned</strong>
                <small>Inline score &amp; 1-click verdict</small>
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Right Pair: Candidate Mobile Flow (#9 Face capture + #14 AI Video) */}
      <div className="tqc-float tqc-phone tqc-phone-face" ref={faceRef}>
        <button
          type="button"
          className="tqc-phone-btn"
          onClick={() =>
            onInspect({
              src: asset('/projects/tunnelquiz/tq-hero-face-capture.webp'),
              caption: 'Candidate Mobile Flow · Step 09: Face capture verification',
            })
          }
          aria-label="Inspect mobile face capture screen full size"
        >
          <img
            src={asset('/projects/tunnelquiz/tq-hero-face-capture.webp')}
            alt="TunnelQuiz mobile candidate face capture screen"
          />
        </button>
      </div>

      <div className="tqc-float tqc-phone tqc-phone-video" ref={videoRef}>
        <button
          type="button"
          className="tqc-phone-btn"
          onClick={() =>
            onInspect({
              src: asset('/projects/tunnelquiz/tq-hero-ai-video.webp'),
              caption: 'Candidate Mobile Flow · Step 14: AI Video interview (active state)',
            })
          }
          aria-label="Inspect mobile AI video interview screen full size"
        >
          <img
            src={asset('/projects/tunnelquiz/tq-hero-ai-video.webp')}
            alt="TunnelQuiz mobile AI video interview screen"
          />
        </button>
      </div>
    </div>
  )
}
