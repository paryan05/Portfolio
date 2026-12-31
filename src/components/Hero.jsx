import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, Download, Mail, Send, Settings } from 'lucide-react'
import { siteMeta } from '../data/portfolioData'
import './Hero.css'

/**
 * Exact 5 color swatches from the reference Color picker component.
 */
const COLOR_SWATCHES = [
  { id: 'sky', value: '#8ECAE6', label: 'Sky blue', textDark: true },
  { id: 'teal', value: '#219EBC', label: 'Cerulean teal', textDark: false },
  { id: 'navy', value: '#023047', label: 'Deep navy', textDark: false },
  { id: 'amber', value: '#FFB703', label: 'Amber gold', textDark: true },
  { id: 'orange', value: '#FB8500', label: 'Tangerine orange', textDark: false },
]

/**
 * Waypoints for the autonomous multiplayer cursor ("Leia Organa")
 * expressed as offsets relative to the center of the hero canvas.
 */
const LEIA_WAYPOINTS = [
  { x: 435, y: 195, pause: 1800, duration: 1500 },
  { x: -160, y: -180, pause: 1400, duration: 1800 },
  { x: -370, y: 110, pause: 2000, duration: 1700 },
  { x: 250, y: -140, pause: 1500, duration: 1900 },
  { x: 180, y: 210, pause: 1800, duration: 1600 },
  { x: 420, y: 120, pause: 2200, duration: 1500 },
]

/**
 * Reusable pointer-draggable wrapper with real damped-spring snap-back
 * (matches Framer's dragTransition: bounceStiffness 400, bounceDamping 30).
 * When `snapToOrigin` is false, items stay wherever dropped (like Figma frames).
 */
function DraggableItem({
  children,
  className = '',
  rotation = 0,
  snapToOrigin = true,
  onClick,
  onInteractiveEnter,
  onInteractiveLeave,
  style,
  ariaLabel,
  testId,
}) {
  const elRef = useRef(null)
  const dragRef = useRef({
    active: false,
    moved: false,
    suppressClick: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    rafId: null,
  })
  const [dragging, setDragging] = useState(false)

  const applyTransform = useCallback(
    (x, y, scale = 1) => {
      if (!elRef.current) return
      elRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotation}deg) scale(${scale})`
    },
    [rotation],
  )

  const stopSpring = useCallback(() => {
    if (dragRef.current.rafId !== null) {
      cancelAnimationFrame(dragRef.current.rafId)
      dragRef.current.rafId = null
    }
  }, [])

  const runSpringBack = useCallback(() => {
    stopSpring()
    const stiffness = 360
    const damping = 26
    let last = performance.now()

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.032)
      last = now
      const d = dragRef.current

      const ax = -stiffness * d.x - damping * d.vx
      const ay = -stiffness * d.y - damping * d.vy
      d.vx += ax * dt
      d.vy += ay * dt
      d.x += d.vx * dt
      d.y += d.vy * dt

      applyTransform(d.x, d.y, 1)

      if (
        Math.abs(d.x) < 0.25 &&
        Math.abs(d.y) < 0.25 &&
        Math.abs(d.vx) < 0.5 &&
        Math.abs(d.vy) < 0.5
      ) {
        d.x = 0
        d.y = 0
        d.vx = 0
        d.vy = 0
        applyTransform(0, 0, 1)
        d.rafId = null
        return
      }
      d.rafId = requestAnimationFrame(step)
    }

    dragRef.current.rafId = requestAnimationFrame(step)
  }, [applyTransform, stopSpring])

  useEffect(() => {
    applyTransform(dragRef.current.x, dragRef.current.y, 1)
    return stopSpring
  }, [applyTransform, stopSpring])

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    stopSpring()
    const d = dragRef.current
    d.active = true
    d.moved = false
    d.suppressClick = false
    d.startX = e.clientX
    d.startY = e.clientY
    d.originX = d.x
    d.originY = d.y
    d.vx = 0
    d.vy = 0
    const targetEl = e.currentTarget
    const pointerId = e.pointerId

    const onMove = (ev) => {
      if (ev.pointerId !== pointerId || !dragRef.current.active) return
      const cur = dragRef.current
      const dx = ev.clientX - cur.startX
      const dy = ev.clientY - cur.startY
      if (!cur.moved && Math.hypot(dx, dy) > 5) {
        cur.moved = true
        setDragging(true)
        targetEl.setPointerCapture?.(pointerId)
      }
      if (cur.moved) {
        cur.x = cur.originX + dx
        cur.y = cur.originY + dy
        applyTransform(cur.x, cur.y, 1.03)
      }
    }

    const onFinish = (ev) => {
      if (ev.pointerId !== pointerId) return
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onFinish)
      window.removeEventListener('pointercancel', onFinish)

      const cur = dragRef.current
      if (!cur.active) return
      cur.active = false
      setDragging(false)
      if (targetEl.hasPointerCapture?.(pointerId)) {
        targetEl.releasePointerCapture?.(pointerId)
      }

      const wasClick = !cur.moved && ev.type === 'pointerup'
      cur.suppressClick = cur.moved
      if (cur.moved) {
        window.setTimeout(() => {
          dragRef.current.suppressClick = false
        }, 80)
      }
      if (snapToOrigin) {
        runSpringBack()
      } else {
        applyTransform(cur.x, cur.y, 1)
      }
      if (wasClick && onClick) {
        onClick(ev)
      }
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onFinish)
    window.addEventListener('pointercancel', onFinish)
  }

  const handleClickCapture = (e) => {
    if (dragRef.current.suppressClick) {
      e.preventDefault()
      e.stopPropagation()
      dragRef.current.suppressClick = false
    }
  }

  return (
    <div
      ref={elRef}
      data-testid={testId}
      aria-label={ariaLabel}
      className={`canvas-draggable ${dragging ? 'is-dragging' : ''} ${className}`}
      style={style}
      onPointerDown={handlePointerDown}
      onClickCapture={handleClickCapture}
      onPointerEnter={onInteractiveEnter}
      onPointerLeave={onInteractiveLeave}
    >
      {children}
    </div>
  )
}

/**
 * Purple Figma component diamond glyph (4 rotated squares).
 */
function ComponentBadge({ label, color = '#7A2ED6' }) {
  return (
    <div className="canvas-comp-badge" style={{ color }}>
      <span className="canvas-comp-glyph" aria-hidden="true">
        <span style={{ backgroundColor: color }} />
        <span style={{ backgroundColor: color }} />
        <span style={{ backgroundColor: color }} />
        <span style={{ backgroundColor: color }} />
      </span>
      <span>{label}</span>
    </div>
  )
}

/**
 * Figma blue selection corner handles around frames or rating widget.
 */
function SelectionHandles() {
  return (
    <>
      <span className="sel-handle sel-tl" aria-hidden="true" />
      <span className="sel-handle sel-tr" aria-hidden="true" />
      <span className="sel-handle sel-bl" aria-hidden="true" />
      <span className="sel-handle sel-br" aria-hidden="true" />
    </>
  )
}

/**
 * Crisp inline SVG avatars mimicking 3D illustrated Memoji portraits
 * so there are zero broken external assets.
 */
function AvatarFace({ variant }) {
  if (variant === 'alex') {
    return (
      <svg viewBox="0 0 64 64" className="avatar-svg" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#FDE2E4" />
        {/* Hair back */}
        <path d="M18 29c0-10 6-17 14-17s14 7 14 17c0 3-2 6-3 7H21c-1-1-3-4-3-7Z" fill="#5A3928" />
        {/* Neck & shoulders */}
        <path d="M14 60c2-11 9-16 18-16s16 5 18 16" fill="#E07A5F" />
        <rect x="27" y="42" width="10" height="8" rx="4" fill="#F1C29B" />
        {/* Face */}
        <ellipse cx="32" cy="31" rx="12.5" ry="13.5" fill="#F5CBA7" />
        {/* Blush */}
        <ellipse cx="23.5" cy="34" rx="2.6" ry="1.5" fill="#F29E9E" opacity="0.6" />
        <ellipse cx="40.5" cy="34" rx="2.6" ry="1.5" fill="#F29E9E" opacity="0.6" />
        {/* Eyes */}
        <circle cx="27" cy="30" r="1.9" fill="#2D232E" />
        <circle cx="37" cy="30" r="1.9" fill="#2D232E" />
        <circle cx="27.6" cy="29.3" r="0.6" fill="#fff" />
        <circle cx="37.6" cy="29.3" r="0.6" fill="#fff" />
        {/* Hair front sweep */}
        <path d="M19 26c1-8 7-13 13-13 7 0 13 5 13 13-3-3-7-5-13-5-5 0-9 2-13 5Z" fill="#43281C" />
        {/* Smile */}
        <path d="M27.5 36.2c1.4 2.2 7.6 2.2 9 0" fill="none" stroke="#8C3B2B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === 'maya') {
    return (
      <svg viewBox="0 0 64 64" className="avatar-svg" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#FFF3D6" />
        {/* Blonde wavy hair */}
        <path d="M14 44c-1-16 5-32 18-32s19 16 18 32c-4 3-8 4-18 4s-14-1-18-4Z" fill="#D4A359" />
        {/* Shoulders */}
        <path d="M14 60c2-11 9-16 18-16s16 5 18 16" fill="#3D5A80" />
        <rect x="27" y="42" width="10" height="8" rx="4" fill="#F6D5B8" />
        {/* Face */}
        <ellipse cx="32" cy="31" rx="12.2" ry="13.2" fill="#F9DCC4" />
        {/* Hair framing */}
        <path d="M19 28c1-9 7-14 13-14s12 5 13 14c-4-4-8-6-13-6s-9 2-13 6Z" fill="#E6BE72" />
        {/* Eyes */}
        <circle cx="27" cy="30.5" r="1.9" fill="#2B2D42" />
        <circle cx="37" cy="30.5" r="1.9" fill="#2B2D42" />
        <circle cx="27.6" cy="29.8" r="0.6" fill="#fff" />
        <circle cx="37.6" cy="29.8" r="0.6" fill="#fff" />
        {/* Eyebrows */}
        <path d="M24 26.5q3-1.6 5.5-.4M34.5 26.1q2.5-1.2 5.5.4" fill="none" stroke="#9E7234" strokeWidth="1.5" strokeLinecap="round" />
        {/* Smile */}
        <path d="M26.5 36.2c2 3.2 9 3.2 11 0" fill="#FFFFFF" stroke="#B55D54" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 64 64" className="avatar-svg" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#E0F2FE" />
      {/* Shoulders */}
      <path d="M14 60c2-11 9-16 18-16s16 5 18 16" fill="#023047" />
      <rect x="27" y="42" width="10" height="8" rx="4" fill="#B57A50" />
      {/* Face */}
      <ellipse cx="32" cy="32" rx="12.5" ry="13.2" fill="#C68642" />
      {/* Warm hard hat / cap */}
      <path d="M18 27c0-9 6-15 14-15s14 6 14 15H18Z" fill="#FFB703" />
      <rect x="16" y="24.5" width="32" height="4" rx="2" fill="#E09F00" />
      {/* Glasses */}
      <circle cx="26.8" cy="32" r="4.2" fill="rgba(255,255,255,0.22)" stroke="#1D1D1D" strokeWidth="1.6" />
      <circle cx="37.2" cy="32" r="4.2" fill="rgba(255,255,255,0.22)" stroke="#1D1D1D" strokeWidth="1.6" />
      <path d="M31 32h2" stroke="#1D1D1D" strokeWidth="1.6" />
      {/* Eyes */}
      <circle cx="26.8" cy="32" r="1.6" fill="#1D1D1D" />
      <circle cx="37.2" cy="32" r="1.6" fill="#1D1D1D" />
      {/* Smile */}
      <path d="M27.5 38.5c2 2.4 7 2.4 9 0" fill="none" stroke="#4A2511" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Multiplayer cursor arrow SVG (matches Framer's drop-shadowed sharp cursor arrow).
 */
function MultiplayerArrow({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="mp-cursor-arrow" aria-hidden="true">
      <defs>
        <filter id={`arrow-shadow-${color.replace('#', '')}`} x="-40%" y="-40%" width="190%" height="190%">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.24" />
        </filter>
      </defs>
      <path
        d="M2.81 1.81L8.384 15.19L10.363 9.363L16.19 7.384L2.81 1.81Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="0.95"
        strokeLinejoin="round"
        filter={`url(#arrow-shadow-${color.replace('#', '')})`}
      />
    </svg>
  )
}

/**
 * Hand pointer SVG for Guest cursor when hovering interactive elements.
 */
function GuestPointerIcon({ color = '#667799' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="mp-cursor-arrow" aria-hidden="true">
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

/**
 * Closed and open book icons matching the Case studies yellow button hover state.
 */
function BookClosedIcon({ color = '#292929' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 22C5.167 22 4.458 21.708 3.875 21.125C3.292 20.542 3 19.833 3 19V5C3 4.167 3.292 3.458 3.875 2.875C4.458 2.292 5.167 2 6 2H17V18H6C5.717 18 5.479 18.096 5.287 18.288C5.096 18.479 5 18.717 5 19C5 19.283 5.096 19.521 5.287 19.712C5.479 19.904 5.717 20 6 20H19V4H21V22H6ZM9 16H15V4H9V16ZM7 16V4H6C5.717 4 5.479 4.096 5.287 4.287C5.096 4.479 5 4.717 5 5V16.175C5.167 16.125 5.329 16.083 5.487 16.05C5.646 16.017 5.817 16 6 16H7Z"
        fill={color}
      />
    </svg>
  )
}

function BookOpenIcon({ color = '#292929' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.5C10.45 19.45 8.55 18.9 6.5 18.9C4.7 18.9 3.05 19.3 2 19.9V6.1C3.15 5.4 4.8 5 6.5 5C8.55 5 10.45 5.6 12 6.75C13.55 5.6 15.45 5 17.5 5C19.2 5 20.85 5.4 22 6.1V19.9C20.95 19.3 19.3 18.9 17.5 18.9C15.45 18.9 13.55 19.45 12 20.5Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M12 6.75V20.5" stroke={color} strokeWidth="2" />
    </svg>
  )
}

export default function Hero() {
  const heroRef = useRef(null)
  const guestCursorRef = useRef(null)
  const leiaCursorRef = useRef(null)
  const shimmerRef = useRef(null)

  // Interactive component states
  const [fontMode, setFontMode] = useState('sans') // 'sans' | 'serif'
  const [activeAvatar, setActiveAvatar] = useState(null) // 'alex' | 'maya' | 'sam' | 'plus' | null
  const [selectedColor, setSelectedColor] = useState(null) // color hex | null
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [frame12Selected, setFrame12Selected] = useState(true)
  const [frame18Selected, setFrame18Selected] = useState(true)
  const [bookHovered, setBookHovered] = useState(false)
  const [cursorVisible, setCursorVisible] = useState(false)
  const [cursorPointer, setCursorPointer] = useState(false)

  // Move the autonomous "Aryan P." cursor along curved cubic Bezier arcs with
  // minimum-jerk human easing and gentle micro-drift while resting.
  useEffect(() => {
    const el = leiaCursorRef.current
    if (!el) return undefined

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      const home = LEIA_WAYPOINTS[0]
      el.style.transform = `translate3d(${home.x}px, ${home.y}px, 0)`
      return undefined
    }

    const easeMinJerk = (t) => t * t * t * (10 - 15 * t + 6 * t * t)
    const cubic = (p0, p1, p2, p3, t) => {
      const u = 1 - t
      return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3
    }

    let rafId = 0
    let from = { x: LEIA_WAYPOINTS[0].x, y: LEIA_WAYPOINTS[0].y }
    let idx = 1
    let to = LEIA_WAYPOINTS[idx]
    let phase = 'move' // 'move' | 'pause'
    let phaseStart = performance.now()
    let duration = to.duration
    let pauseMs = to.pause
    let cp1 = { x: from.x, y: from.y }
    let cp2 = { x: to.x, y: to.y }
    let driftPhase = 0

    const buildArc = (start, end) => {
      const dx = end.x - start.x
      const dy = end.y - start.y
      const dist = Math.hypot(dx, dy) || 1
      const nx = -dy / dist
      const ny = dx / dist
      const curveSign = Math.random() > 0.5 ? 1 : -1
      const bend = Math.min(130, dist * (0.18 + Math.random() * 0.14)) * curveSign
      cp1 = {
        x: start.x + dx * (0.28 + Math.random() * 0.08) + nx * bend,
        y: start.y + dy * (0.28 + Math.random() * 0.08) + ny * bend,
      }
      cp2 = {
        x: start.x + dx * (0.68 + Math.random() * 0.08) + nx * bend * 0.6,
        y: start.y + dy * (0.68 + Math.random() * 0.08) + ny * bend * 0.6,
      }
      duration = Math.max(950, Math.min(2200, dist * 2.1 + 520)) * (0.9 + Math.random() * 0.25)
      pauseMs = end.pause * (0.85 + Math.random() * 0.4)
    }

    buildArc(from, to)
    el.style.transform = `translate3d(${from.x.toFixed(1)}px, ${from.y.toFixed(1)}px, 0)`

    const tick = (now) => {
      if (document.hidden) {
        phaseStart = now
        rafId = window.requestAnimationFrame(tick)
        return
      }

      const elapsed = now - phaseStart
      if (phase === 'move') {
        const rawT = Math.min(1, elapsed / duration)
        const t = easeMinJerk(rawT)
        const x = cubic(from.x, cp1.x, cp2.x, to.x, t)
        const y = cubic(from.y, cp1.y, cp2.y, to.y, t)
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
        if (rawT >= 1) {
          phase = 'pause'
          phaseStart = now
          driftPhase = Math.random() * Math.PI * 2
        }
      } else {
        // Subtle 4px natural hand drift while inspecting the canvas
        const driftT = elapsed / 1000
        const dx = Math.sin(driftT * 1.4 + driftPhase) * 3.5
        const dy = Math.cos(driftT * 1.1 + driftPhase) * 2.5
        el.style.transform = `translate3d(${(to.x + dx).toFixed(1)}px, ${(to.y + dy).toFixed(1)}px, 0)`
        if (elapsed >= pauseMs) {
          from = { x: to.x + dx, y: to.y + dy }
          idx = (idx + 1) % LEIA_WAYPOINTS.length
          to = LEIA_WAYPOINTS[idx]
          buildArc(from, to)
          phase = 'move'
          phaseStart = now
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  // Track pointer for Shimmer dot grid glow + Guest custom cursor
  const handleHeroPointerMove = useCallback((e) => {
    const el = heroRef.current
    if (!el || e.pointerType === 'touch') return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    if (shimmerRef.current) {
      shimmerRef.current.style.setProperty('--mx', `${x}px`)
      shimmerRef.current.style.setProperty('--my', `${y}px`)
      shimmerRef.current.style.opacity = '1'
    }
    if (guestCursorRef.current) {
      guestCursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    if (!cursorVisible) {
      setCursorVisible(true)
    }
  }, [cursorVisible])

  const handleHeroPointerLeave = useCallback(() => {
    setCursorVisible(false)
    setCursorPointer(false)
    if (shimmerRef.current) {
      shimmerRef.current.style.opacity = '0'
    }
  }, [])

  const onInteractiveEnter = useCallback(() => setCursorPointer(true), [])
  const onInteractiveLeave = useCallback(() => setCursorPointer(false), [])

  const handleAvatarClick = (id) => {
    if (id === 'plus') {
      const order = ['alex', 'maya', 'sam']
      const nextIdx = activeAvatar ? (order.indexOf(activeAvatar) + 1) % order.length : 0
      setActiveAvatar(order[nextIdx])
      return
    }
    setActiveAvatar((prev) => (prev === id ? null : id))
  }

  const handleColorClick = (swatch) => {
    setSelectedColor((prev) => (prev === swatch.value ? null : swatch.value))
  }

  const handleCaseStudiesClick = () => {
    const target = document.getElementById('work')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const activeColorMeta = COLOR_SWATCHES.find((s) => s.value === selectedColor)
  const ctaBg = selectedColor ?? '#FFB703'
  const ctaBorder = selectedColor ? 'rgba(0, 0, 0, 0.14)' : '#CC9200'
  const ctaText = activeColorMeta && !activeColorMeta.textDark ? '#FFFFFF' : '#292929'
  const displayedRating = hoverRating || rating

  return (
    <section
      id="top"
      ref={heroRef}
      className={`canvas-hero ${cursorVisible ? 'has-custom-cursor' : ''}`}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      aria-label="Hero"
    >
      {/* Interactive Shimmer Dot Grid */}
      <div className="canvas-dot-grid" aria-hidden="true" />
      <div ref={shimmerRef} className="canvas-dot-shimmer" aria-hidden="true" />
      <div className="canvas-bottom-fade" aria-hidden="true" />

      {/* Autonomous Multiplayer Cursor: Aryan P. */}
      <div
        ref={leiaCursorRef}
        className="mp-cursor mp-cursor-leia"
        aria-hidden="true"
      >
        <MultiplayerArrow color="#9747FF" />
        <span className="mp-cursor-pill mp-pill-leia">Aryan&nbsp;P.</span>
      </div>

      {/* Live Custom Cursor: Guest */}
      <div
        ref={guestCursorRef}
        className={`mp-cursor mp-cursor-guest ${cursorVisible ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        {cursorPointer ? <GuestPointerIcon /> : <MultiplayerArrow color="#667799" />}
        <span className="mp-cursor-pill mp-pill-guest">Guest</span>
      </div>

      {/* Main Centered Canvas Content */}
      <div className="canvas-hero-inner">
        <div className="canvas-stage">
          {/* Top Row: Typography, Avatar Group, Color */}
          <div className="canvas-row-top">
            {/* Typography Component */}
            <div className="canvas-enter canvas-enter-type">
              <div className="canvas-float canvas-float-type">
                <DraggableItem
                  rotation={-4}
                  testId="widget-typography"
                  onInteractiveEnter={onInteractiveEnter}
                  onInteractiveLeave={onInteractiveLeave}
                >
                  <div className="canvas-widget-col">
                    <ComponentBadge label="Typography" />
                    <div className="typo-cards">
                      <button
                        type="button"
                        className={`typo-card typo-sans ${fontMode === 'sans' ? 'is-active' : ''}`}
                        onClick={() => setFontMode('sans')}
                        aria-pressed={fontMode === 'sans'}
                        aria-label="Use Poppins sans-serif font"
                      >
                        Aa
                      </button>
                      <button
                        type="button"
                        className={`typo-card typo-serif ${fontMode === 'serif' ? 'is-active' : ''}`}
                        onClick={() => setFontMode('serif')}
                        aria-pressed={fontMode === 'serif'}
                        aria-label="Use Source Serif 4 serif font"
                      >
                        Aa
                      </button>
                    </div>
                  </div>
                </DraggableItem>
              </div>
            </div>

            {/* Avatar Group Component */}
            <div className="canvas-enter canvas-enter-avatar">
              <div className="canvas-float canvas-float-avatar">
                <DraggableItem
                  rotation={-8}
                  testId="widget-avatars"
                  onInteractiveEnter={onInteractiveEnter}
                  onInteractiveLeave={onInteractiveLeave}
                >
                  <div className="canvas-widget-col">
                    <ComponentBadge label="Avatar Group" />
                    <div className="avatar-group-stack">
                      {['alex', 'maya', 'sam'].map((id, idx) => {
                        const isFront = activeAvatar === id
                        return (
                          <button
                            key={id}
                            type="button"
                            className={`avatar-circle ${isFront ? 'is-active' : ''}`}
                            style={{ zIndex: isFront ? 10 : 3 - idx }}
                            onClick={() => handleAvatarClick(id)}
                            aria-label={`Highlight team member ${idx + 1}`}
                            aria-pressed={isFront}
                          >
                            <AvatarFace variant={id} />
                          </button>
                        )
                      })}
                      <button
                        type="button"
                        className={`avatar-circle avatar-plus ${activeAvatar === 'plus' ? 'is-active' : ''}`}
                        style={{ zIndex: 1 }}
                        onClick={() => handleAvatarClick('plus')}
                        aria-label="Cycle highlighted avatar"
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>
                  </div>
                </DraggableItem>
              </div>
            </div>

            {/* Color Palette Component */}
            <div className="canvas-enter canvas-enter-color">
              <div className="canvas-float canvas-float-color">
                <DraggableItem
                  rotation={4}
                  testId="widget-color"
                  onInteractiveEnter={onInteractiveEnter}
                  onInteractiveLeave={onInteractiveLeave}
                >
                  <div className="canvas-widget-col">
                    <ComponentBadge label="Color" />
                    <div className="color-card">
                      <div className="color-swatches">
                        {COLOR_SWATCHES.map((swatch) => {
                          const isSelected = selectedColor === swatch.value
                          return (
                            <button
                              key={swatch.id}
                              type="button"
                              className={`color-swatch ${isSelected ? 'is-selected' : ''}`}
                              style={{ backgroundColor: swatch.value }}
                              onClick={() => handleColorClick(swatch)}
                              aria-label={`Select color ${swatch.label}`}
                              aria-pressed={isSelected}
                            >
                              {isSelected && (
                                <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
                                  <path
                                    d="M10.707 1.293C11.098 1.683 11.098 2.317 10.707 2.707L5.207 8.207C5.02 8.395 4.765 8.5 4.5 8.5C4.235 8.5 3.98 8.395 3.793 8.207L1.293 5.707C0.902 5.317 0.902 4.683 1.293 4.293C1.683 3.902 2.317 3.902 2.707 4.293L4.5 6.086L9.293 1.293C9.683 0.902 10.317 0.902 10.707 1.293Z"
                                    fill="#FFFFFF"
                                  />
                                </svg>
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </DraggableItem>
              </div>
            </div>
          </div>

          {/* Middle Row: Frame 12, Hero Headline, Frame 18 */}
          <div className="canvas-row-mid">
            {/* Frame 12 (freely draggable + toggleable selection frame) */}
            <div className="canvas-enter canvas-enter-frame-left canvas-desktop-only">
              <div className="canvas-float canvas-float-frame">
                <DraggableItem
                  rotation={-16}
                  snapToOrigin={false}
                  testId="widget-frame-12"
                  onClick={() => setFrame12Selected((prev) => !prev)}
                  onInteractiveEnter={onInteractiveEnter}
                  onInteractiveLeave={onInteractiveLeave}
                  ariaLabel="Frame 12: click to toggle selection border, drag to move"
                >
                  <div className={`figma-frame-box ${frame12Selected ? 'is-selected' : ''}`}>
                    <span className="figma-frame-label">Frame 12</span>
                    <div className="figma-frame-surface">
                      <Settings size={28} strokeWidth={1.75} color="#023047" />
                      {frame12Selected && <SelectionHandles />}
                    </div>
                  </div>
                </DraggableItem>
              </div>
            </div>

            {/* Center Headline */}
            <div className="canvas-enter canvas-enter-text canvas-text-block">
              <h3 className={`canvas-greeting ${fontMode === 'serif' ? 'is-serif' : ''}`}>
                Hello, I’m Aryan Prajapati, a product designer.
              </h3>
              <h1 className={`canvas-headline ${fontMode === 'serif' ? 'is-serif' : ''}`}>
                I design apps and websites and build working prototypes with AI.
              </h1>
              <p className={`canvas-subcopy ${fontMode === 'serif' ? 'is-serif' : ''}`}>
                One year of experience across design disciplines.
              </p>
            </div>

            {/* Frame 18 (freely draggable + toggleable selection frame) */}
            <div className="canvas-enter canvas-enter-frame-right canvas-desktop-only">
              <div className="canvas-float canvas-float-frame-alt">
                <DraggableItem
                  rotation={8}
                  snapToOrigin={false}
                  testId="widget-frame-18"
                  onClick={() => setFrame18Selected((prev) => !prev)}
                  onInteractiveEnter={onInteractiveEnter}
                  onInteractiveLeave={onInteractiveLeave}
                  ariaLabel="Frame 18: click to toggle selection border, drag to move"
                >
                  <div className={`figma-frame-box ${frame18Selected ? 'is-selected' : ''}`}>
                    <span className="figma-frame-label">Frame 18</span>
                    <div className="figma-frame-surface">
                      <Send size={26} strokeWidth={1.75} color="#023047" />
                      {frame18Selected && <SelectionHandles />}
                    </div>
                  </div>
                </DraggableItem>
              </div>
            </div>
          </div>

          {/* Bottom Row: Rating, Case Studies CTA */}
          <div className="canvas-row-bottom">
            {/* 5-Star Rating Component */}
            <div className="canvas-enter canvas-enter-bottom">
              <div className="canvas-float canvas-float-rating">
                <DraggableItem
                  rotation={4}
                  testId="widget-rating"
                  onInteractiveEnter={onInteractiveEnter}
                  onInteractiveLeave={onInteractiveLeave}
                >
                  <div className="figma-frame-box is-selected rating-box">
                    <span className="figma-frame-label">Rating</span>
                    <div
                      className="rating-surface"
                      onPointerLeave={() => setHoverRating(0)}
                    >
                      {[1, 2, 3, 4, 5].map((star) => {
                        const filled = star <= displayedRating
                        return (
                          <button
                            key={star}
                            type="button"
                            className={`rating-star ${filled ? 'is-filled' : ''}`}
                            onClick={() => setRating(star)}
                            onPointerEnter={() => setHoverRating(star)}
                            aria-label={`Rate ${star} out of 5 stars`}
                            aria-pressed={rating === star}
                          >
                            <svg width="17" height="16" viewBox="0 0 17 16" fill="none" aria-hidden="true">
                              <path
                                d="M8.5 1.404L10.689 5.796L15.583 6.505L12.042 9.923L12.877 14.751L8.5 12.47L4.123 14.751L4.958 9.923L1.417 6.505L6.311 5.796Z"
                                fill={filled ? '#FFB703' : '#E5E7EB'}
                                stroke={filled ? '#FFB703' : '#D1D5DB'}
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                        )
                      })}
                      <SelectionHandles />
                    </div>
                  </div>
                </DraggableItem>
              </div>
            </div>

            {/* Case studies CTA Button */}
            <div className="canvas-enter canvas-enter-bottom">
              <div className="canvas-float canvas-float-cta">
                <DraggableItem
                  rotation={4}
                  testId="widget-case-studies"
                  onClick={handleCaseStudiesClick}
                  onInteractiveEnter={(e) => {
                    setBookHovered(true)
                    onInteractiveEnter(e)
                  }}
                  onInteractiveLeave={(e) => {
                    setBookHovered(false)
                    onInteractiveLeave(e)
                  }}
                >
                  <button
                    type="button"
                    className={`canvas-cta-btn ${bookHovered ? 'is-hovered' : ''}`}
                    style={{
                      backgroundColor: ctaBg,
                      borderColor: ctaBorder,
                      color: ctaText,
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.code === 'Space') {
                        e.preventDefault()
                        handleCaseStudiesClick()
                      }
                    }}
                  >
                    <span className="canvas-cta-icon">
                      {bookHovered ? <BookOpenIcon color={ctaText} /> : <BookClosedIcon color={ctaText} />}
                    </span>
                    <span>Case studies</span>
                  </button>
                </DraggableItem>
              </div>
            </div>
          </div>
        </div>

        {/* Location & Availability Footer */}
        <div className="canvas-enter canvas-enter-bottom canvas-self-intro">
          <p className="canvas-location">Based in Anand.</p>
          <div className="canvas-availability">
            <span className="canvas-pulse-wrap" aria-hidden="true">
              <span className="canvas-pulse-ring" />
              <span className="canvas-pulse-dot" />
            </span>
            <span>Open to full-time roles</span>
          </div>
          <div className="canvas-cta-row">
            <a
              href={siteMeta.resumeUrl}
              download={siteMeta.resumeFileName}
              className="canvas-resume-btn"
            >
              <Download size={14} strokeWidth={2} aria-hidden="true" />
              <span>Download resume</span>
            </a>
            <a
              href={`mailto:${siteMeta.email}?subject=Hello%20Aryan`}
              className="canvas-email-btn"
            >
              <Mail size={14} strokeWidth={2} aria-hidden="true" />
              <span>Email me</span>
            </a>
          </div>
          <a href="#work" className="canvas-scroll-arrow" aria-label="Scroll to case studies">
            <ArrowDown size={20} strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  )
}
