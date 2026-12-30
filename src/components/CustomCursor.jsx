import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Play, X, ZoomIn } from 'lucide-react'
import './CustomCursor.css'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const TAG_DAMPING = 22

const DEFAULT_COLOR = '#667799'
const ACCENT_COLOR = '#007e65'

const TAG_MODES = {
  view: { label: 'View', tone: 'emerald', cursor: 'arrow', color: ACCENT_COLOR },
  zoom: { label: 'Zoom', icon: ZoomIn, tone: 'ink', cursor: 'arrow', color: '#0d1311' },
  copy: { label: 'Copy', icon: Copy, tone: 'ink', cursor: 'hand', color: ACCENT_COLOR },
  copied: { label: 'Copied', icon: Check, tone: 'emerald', cursor: 'hand', color: ACCENT_COLOR },
  play: { label: 'Jump', icon: Play, tone: 'emerald', cursor: 'arrow', color: ACCENT_COLOR },
  external: { label: 'Open', icon: ArrowUpRight, tone: 'slate', cursor: 'hand', color: DEFAULT_COLOR },
  close: { label: 'Close', icon: X, tone: 'ink', cursor: 'arrow', color: '#0d1311' },
}

const ZOOM_SELECTOR = [
  '.csk-stage-side',
  '.csk-plate',
  '.tqc-win',
  '.tqc-phone-btn',
  '.ed-plate-btn',
  '.zd-stage-side',
  '.zd-plate',
  '.zd-comp-tile',
  '.zd-supporting-card',
  '[data-cursor="zoom"]',
].join(', ')

const INTERACTIVE_SELECTOR =
  'a[href], button, [role="button"], [role="tab"], [role="link"], label[for], summary'

const NATIVE_CURSOR_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [contenteditable=""]'

function FigmaArrow({ color = DEFAULT_COLOR }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 18 18"
      fill="none"
      className="cc-arrow-svg"
      aria-hidden="true"
    >
      <path
        d="M2.81 1.81L8.384 15.19L10.363 9.363L16.19 7.384L2.81 1.81Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function FigmaHand({ color = ACCENT_COLOR }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 18 18"
      fill="none"
      className="cc-hand-svg"
      aria-hidden="true"
    >
      <path
        d="M6.5 2.5C6.5 1.95 6.95 1.5 7.5 1.5C8.05 1.5 8.5 1.95 8.5 2.5V7H9.5C9.5 6.45 9.95 6 10.5 6C11.05 6 11.5 6.45 11.5 7V7.3C11.5 6.75 11.95 6.3 12.5 6.3C13.05 6.3 13.5 6.75 13.5 7.3V7.8C13.5 7.35 13.9 7 14.35 7C14.85 7 15.25 7.4 15.25 7.9V11.2C15.25 13.9 13.35 15.8 10.7 15.8H8.6C6.9 15.8 5.5 14.85 4.65 13.3L2.85 10.05C2.5 9.4 2.75 8.55 3.4 8.2C4 7.85 4.75 8.05 5.15 8.6L6.5 10.5V2.5Z"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function resolveCursorMode(target, copiedEmail) {
  if (!(target instanceof Element)) return 'default'

  // Let the Figma-canvas Hero keep its own bespoke Guest + Aryan P. cursors
  if (target.closest('.canvas-hero')) return 'yield'

  // Always preserve native editing & disabled cursors
  if (target.closest(NATIVE_CURSOR_SELECTOR)) return 'yield'

  const disabledEl = target.closest(
    'button:disabled, [aria-disabled="true"], .is-disabled',
  )
  if (disabledEl) return 'yield'

  // Explicit opt-out or override
  const explicitEl = target.closest('[data-cursor]')
  if (explicitEl) {
    const val = explicitEl.getAttribute('data-cursor')
    if (val === 'native' || val === 'none') return 'yield'
    if (val === 'copy' && copiedEmail) return 'copied'
    if (val && TAG_MODES[val]) return val
    if (val === 'pointer') return 'pointer'
  }

  // Case study / project cards -> emerald Figma arrow + "View" tag
  if (target.closest('.featured-card, .project-card')) return 'view'

  // Copy email button in contact footer
  if (target.closest('.chf-email-btn')) return copiedEmail ? 'copied' : 'copy'

  // Pixel skateboard game in contact footer
  if (target.closest('.chf-ride-wrap')) return 'play'

  // Lightbox controls vs backdrop close hint
  if (target.closest('.cs-lightbox-dialog')) {
    if (target.closest('button')) return 'pointer'
    if (target.tagName === 'IMG' || target.tagName === 'P') return 'default'
    return 'close'
  }

  // External links in footer / case studies
  const extLink = target.closest('a[target="_blank"]')
  if (extLink && !extLink.closest('.site-header')) return 'external'

  // Zoomable screenshots & images across all case studies
  if (target.closest(ZOOM_SELECTOR)) return 'zoom'

  if (target.closest(INTERACTIVE_SELECTOR)) return 'pointer'

  return 'default'
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(FINE_POINTER_QUERY).matches
  })
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [mode, setMode] = useState('default')
  const [renderedTag, setRenderedTag] = useState('view')

  const pointerRef = useRef(null)
  const tagAnchorRef = useRef(null)
  const posRef = useRef({ tx: -100, ty: -100, fx: -100, fy: -100 })
  const rafRef = useRef(0)
  const lastTimeRef = useRef(0)
  const modeRef = useRef('default')
  const visibleRef = useRef(false)
  const copiedRef = useRef(false)
  const copiedTimerRef = useRef(0)
  const lastTargetRef = useRef(null)
  const reduceMotionRef = useRef(false)

  useEffect(() => {
    if (!window.matchMedia) return undefined
    const mq = window.matchMedia(FINE_POINTER_QUERY)
    const onChange = (e) => setEnabled(e.matches)
    setEnabled(mq.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.removeAttribute('data-custom-cursor')
      return undefined
    }

    const motionMq = window.matchMedia(REDUCED_MOTION_QUERY)
    reduceMotionRef.current = motionMq.matches
    const onMotionChange = (e) => {
      reduceMotionRef.current = e.matches
    }
    motionMq.addEventListener?.('change', onMotionChange)

    const setHtmlCursor = (active) => {
      if (active) {
        document.documentElement.setAttribute('data-custom-cursor', 'active')
      } else {
        document.documentElement.removeAttribute('data-custom-cursor')
      }
    }

    const applyPointerTransform = () => {
      if (pointerRef.current) {
        const { tx, ty } = posRef.current
        pointerRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      }
    }

    const applyTagTransform = () => {
      if (tagAnchorRef.current) {
        const { fx, fy } = posRef.current
        tagAnchorRef.current.style.transform = `translate3d(${fx}px, ${fy}px, 0)`
      }
    }

    const tick = (now) => {
      const p = posRef.current
      if (reduceMotionRef.current) {
        p.fx = p.tx
        p.fy = p.ty
        applyTagTransform()
        rafRef.current = 0
        lastTimeRef.current = 0
        return
      }

      const dt = lastTimeRef.current
        ? Math.min((now - lastTimeRef.current) / 1000, 0.05)
        : 1 / 60
      lastTimeRef.current = now

      const dx = p.tx - p.fx
      const dy = p.ty - p.fy
      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        p.fx = p.tx
        p.fy = p.ty
        applyTagTransform()
        rafRef.current = 0
        lastTimeRef.current = 0
        return
      }

      const alpha = 1 - Math.exp(-TAG_DAMPING * dt)
      p.fx += dx * alpha
      p.fy += dy * alpha
      applyTagTransform()
      rafRef.current = window.requestAnimationFrame(tick)
    }

    const ensureLoop = () => {
      if (!rafRef.current) {
        lastTimeRef.current = 0
        rafRef.current = window.requestAnimationFrame(tick)
      }
    }

    const syncMode = (target) => {
      lastTargetRef.current = target
      const next = resolveCursorMode(target, copiedRef.current)
      if (next !== modeRef.current) {
        modeRef.current = next
        setMode(next)
        if (TAG_MODES[next]) {
          setRenderedTag(next)
        }
      }
      const shouldShow = visibleRef.current && next !== 'yield'
      setHtmlCursor(shouldShow)
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return
      const p = posRef.current
      const firstShow = !visibleRef.current
      p.tx = e.clientX
      p.ty = e.clientY

      if (firstShow) {
        p.fx = e.clientX
        p.fy = e.clientY
        visibleRef.current = true
        setVisible(true)
        applyTagTransform()
      }

      applyPointerTransform()
      syncMode(e.target)
      ensureLoop()
    }

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return
      setPressed(true)
      const target = e.target instanceof Element ? e.target : null
      if (target?.closest('.chf-email-btn')) {
        copiedRef.current = true
        window.clearTimeout(copiedTimerRef.current)
        copiedTimerRef.current = window.setTimeout(() => {
          copiedRef.current = false
          if (lastTargetRef.current) syncMode(lastTargetRef.current)
        }, 2000)
        syncMode(target)
      }
    }

    const onPointerUp = () => {
      setPressed(false)
    }

    const hideCursor = () => {
      visibleRef.current = false
      setVisible(false)
      setPressed(false)
      setHtmlCursor(false)
    }

    const onMouseLeaveWindow = (e) => {
      if (!e.relatedTarget && !e.toElement) hideCursor()
    }

    const onScroll = () => {
      if (!visibleRef.current) return
      const { tx, ty } = posRef.current
      const el = document.elementFromPoint(tx, ty)
      if (el) syncMode(el)
    }

    const onKeyDown = (e) => {
      if (e.key === 'Tab') {
        hideCursor()
      }
    }

    const onVisibilityChange = () => {
      if (document.hidden) hideCursor()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('mouseout', onMouseLeaveWindow)
    window.addEventListener('blur', hideCursor)
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })
    window.addEventListener('keydown', onKeyDown, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('mouseout', onMouseLeaveWindow)
      window.removeEventListener('blur', hideCursor)
      window.removeEventListener('scroll', onScroll, { capture: true })
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionMq.removeEventListener?.('change', onMotionChange)
      window.cancelAnimationFrame(rafRef.current)
      window.clearTimeout(copiedTimerRef.current)
      setHtmlCursor(false)
    }
  }, [enabled])

  if (!enabled) return null

  const activeTag = TAG_MODES[mode] || null
  const displayTag = activeTag || TAG_MODES[renderedTag]
  const isShowing = visible && mode !== 'yield'
  const Icon = displayTag?.icon || null

  const useHand = mode === 'pointer' || activeTag?.cursor === 'hand'
  const pointerColor =
    activeTag?.color || (mode === 'pointer' ? ACCENT_COLOR : DEFAULT_COLOR)

  const classes = [
    'cc-root',
    isShowing ? 'is-visible' : '',
    activeTag ? 'has-tag' : '',
    pressed ? 'is-pressed' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} aria-hidden="true">
      <div ref={tagAnchorRef} className="cc-tag-anchor">
        <div className={`cc-tag is-${displayTag?.tone || 'slate'}`}>
          {Icon && (
            <span className="cc-tag-icon">
              <Icon size={11} strokeWidth={2.3} />
            </span>
          )}
          <span>{displayTag?.label ?? ''}</span>
        </div>
      </div>

      <div ref={pointerRef} className="cc-pointer-anchor">
        <div className="cc-cursor-glyph">
          {useHand ? (
            <FigmaHand color={pointerColor} />
          ) : (
            <FigmaArrow color={pointerColor} />
          )}
        </div>
      </div>
    </div>
  )
}
