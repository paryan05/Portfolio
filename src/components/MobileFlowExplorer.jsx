import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react'
import { asset } from '../utils/asset'
import './MobileFlowExplorer.css'

const TESTS = [
  {
    id: 'mcq',
    n: '01',
    navIndex: 10, // 11 MCQ test
    name: 'MCQ test',
    short: 'MCQ',
    subtitle: 'Single-choice & ring timer',
    autoAction: /^start test$/i,
    note: 'Tap options A–D, flag questions for review, jump with the question grid, and watch the ring timer tick live.',
    points: [
      'Large tap targets reduce mis-taps on narrow screens.',
      'Marks and negative-scoring pills stay visible above the stem.',
      'Sticky bottom bar pairs Previous, 1 / 20 grid, and Next.',
    ],
  },
  {
    id: 'written',
    n: '02',
    navIndex: 11, // 12 Written test
    name: 'Written test',
    short: 'Written',
    subtitle: 'Short & long responses',
    autoAction: /^start test$/i,
    note: 'Type directly into the answer field, watch the live character counter update, and step through prompts.',
    points: [
      'Single-column prompt keeps context visible while typing.',
      'Inline character limit (0 / 80) sets clear length expectations.',
      'Matches the exact timer and question switcher from MCQ.',
    ],
  },
  {
    id: 'ai-chat',
    n: '03',
    navIndex: 12, // 13 AI chat test
    name: 'AI chat test',
    short: 'AI Chat',
    subtitle: 'Conversational interview',
    autoAction: /^start test$/i,
    note: 'Tap “Start AI Interview” inside the phone to launch the live conversational thread with automatic timer pause.',
    points: [
      'Live status badge switches between Responding and Waiting.',
      'Reference icon stays pinned next to the timer to eliminate tab switching.',
      'Timer pauses automatically during AI turn generation.',
    ],
  },
  {
    id: 'ai-video',
    n: '04',
    navIndex: 13, // 14 AI video test
    name: 'AI video test',
    short: 'AI Video',
    subtitle: 'Spoken interview & live orb',
    autoAction: /^try sample/i,
    note: 'Tap “Start sample test” inside the phone to preview the live AI orb, floating REC self-view, captions, and guide.',
    points: [
      'Expressive orb with Listening state anchors candidate attention.',
      'Floating self-preview confirms framing without crowding the prompt.',
      'Compact pill bar groups Mic, Camera, Captions, and Transcript.',
    ],
  },
]

const EMBED_STYLE_ID = 'tq-portfolio-embed-style'

function injectEmbedChromeCleanup(doc) {
  if (!doc || !doc.head) return
  if (!doc.getElementById(EMBED_STYLE_ID)) {
    const style = doc.createElement('style')
    style.id = EMBED_STYLE_ID
    style.textContent = `
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        overflow: hidden !important;
        width: 100% !important;
        height: 100% !important;
      }
      #dc-root, #dc-root > .sc-host, #dc-root > .sc-host > div {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        padding: 0 !important;
        margin: 0 !important;
        width: 100% !important;
        height: 100% !important;
        min-height: 0 !important;
        border: none !important;
        box-shadow: none !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
      }
      nav {
        display: none !important;
      }
      div:has(> #dev) {
        zoom: 1 !important;
      }
      #dev {
        margin: 0 !important;
        flex-shrink: 0 !important;
        zoom: 1 !important;
        box-shadow: rgb(11, 12, 14) 0px 0px 0px 1px, rgba(255, 255, 255, 0.22) 0px 0px 0px 1px inset !important;
      }
      #dev * {
        scrollbar-width: none;
      }
    `
    doc.head.appendChild(style)
  }

  // Clear html/body/ancestor backgrounds, padding, shadows & prototype auto-zoom around #dev
  doc.documentElement.style.setProperty('background', 'transparent', 'important')
  doc.documentElement.style.setProperty('background-color', 'transparent', 'important')
  doc.documentElement.style.setProperty('background-image', 'none', 'important')

  const dev = doc.getElementById('dev')
  if (dev) {
    let cur = dev.parentElement
    while (cur && cur !== doc.documentElement) {
      cur.style.setProperty('background', 'transparent', 'important')
      cur.style.setProperty('background-color', 'transparent', 'important')
      cur.style.setProperty('background-image', 'none', 'important')
      cur.style.setProperty('box-shadow', 'none', 'important')
      cur.style.setProperty('padding', '0', 'important')
      cur.style.setProperty('margin', '0', 'important')
      cur.style.setProperty('border', 'none', 'important')
      cur.style.setProperty('filter', 'none', 'important')
      cur.style.setProperty('zoom', '1', 'important')
      cur = cur.parentElement
    }
    // Keep dev wrapper flush & exact 421×880 inside the 452×912 iframe
    if (dev.parentElement) {
      dev.parentElement.style.setProperty('zoom', '1', 'important')
    }
    dev.style.setProperty('zoom', '1', 'important')
    dev.style.setProperty(
      'box-shadow',
      'rgb(11, 12, 14) 0px 0px 0px 1px, rgba(255, 255, 255, 0.22) 0px 0px 0px 1px inset',
      'important'
    )
  }
}

export default function MobileFlowExplorer() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const [switching, setSwitching] = useState(false)
  const slotRef = useRef(null)
  const iframeRef = useRef(null)
  const navTimerRef = useRef(null)
  const actionTimerRef = useRef(null)

  const active = TESTS[activeIdx]

  // Defer mounting the 3.9 MB interactive prototype iframe until scrolled nearby
  useEffect(() => {
    const el = slotRef.current
    if (!el || shouldLoad) return undefined
    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px', threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [shouldLoad])

  const navigatePrototype = useCallback((test) => {
    const iframe = iframeRef.current
    if (!iframe) return
    let doc
    try {
      doc = iframe.contentDocument
    } catch {
      return
    }
    if (!doc) return

    injectEmbedChromeCleanup(doc)

    if (navTimerRef.current) clearTimeout(navTimerRef.current)
    if (actionTimerRef.current) clearTimeout(actionTimerRef.current)

    // Keep switching subtle while prototype swaps view
    setSwitching(true)

    const navBtns = [...doc.querySelectorAll('nav button')]
    const targetBtn = navBtns[test.navIndex]
    if (targetBtn) {
      targetBtn.click()
    }

    actionTimerRef.current = setTimeout(() => {
      try {
        if (test.autoAction) {
          const actionBtn = [...doc.querySelectorAll('#dev button')].find((b) =>
            test.autoAction.test(b.innerText.trim())
          )
          if (actionBtn) actionBtn.click()
        }
        doc.querySelectorAll('#dev *').forEach((el) => {
          if (el.scrollTop > 0) el.scrollTop = 0
        })
      } catch {}

      navTimerRef.current = setTimeout(() => {
        setSwitching(false)
      }, 120)
    }, 180)
  }, [])

  const handleIframeLoad = useCallback(() => {
    const iframe = iframeRef.current
    if (!iframe) return
    let doc
    try {
      doc = iframe.contentDocument
    } catch {
      return
    }
    if (!doc) return

    // Poll briefly until the standalone prototype mounts #dev and its nav buttons
    let attempts = 0
    const waitMount = () => {
      attempts += 1
      const hasDev = Boolean(doc.getElementById('dev'))
      const navCount = doc.querySelectorAll('nav button').length
      if (hasDev && navCount >= 14) {
        injectEmbedChromeCleanup(doc)
        navigatePrototype(TESTS[activeIdx])
        setReady(true)
        return
      }
      if (attempts < 40) {
        setTimeout(waitMount, 100)
      } else {
        injectEmbedChromeCleanup(doc)
        setReady(true)
      }
    }
    waitMount()
  }, [activeIdx, navigatePrototype])

  // Switch prototype view whenever active test changes (after initial mount)
  useEffect(() => {
    if (!ready) return
    navigatePrototype(TESTS[activeIdx])
  }, [activeIdx, ready, navigatePrototype])

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current)
      if (actionTimerRef.current) clearTimeout(actionTimerRef.current)
    }
  }, [])

  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveIdx((idx + 1) % TESTS.length)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveIdx((idx - 1 + TESTS.length) % TESTS.length)
    }
  }

  return (
    <div className="mfe">
      {/* Clean compact editorial header bar */}
      <div className="mfe-head">
        <div className="mfe-head-copy">
          <span className="mono ed-label">Interactive candidate flow</span>
          <h2 className="mfe-title">Four mobile test types, live inside the phone.</h2>
        </div>

        <a
          href={asset('/projects/tunnelquiz/mobile-prototype.html?v=2')}
          target="_blank"
          rel="noreferrer"
          className="mfe-proto-link"
        >
          <span>Open full prototype</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {/* Unified architectural frame: left 4-test index + detail | right live interactive iPhone */}
      <div className="mfe-frame">
        <div className="mfe-panel">
          <span className="mfe-group-label">Assessment formats</span>

          <div className="mfe-list" role="tablist" aria-label="4 interactive mobile test types">
            {TESTS.map((test, idx) => {
              const isOn = idx === activeIdx
              return (
                <button
                  key={test.id}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  className={`mfe-row ${isOn ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span className="mfe-row-n">{test.n}</span>
                  <span className="mfe-row-copy">
                    <span className="mfe-row-name">{test.name}</span>
                    <span className="mfe-row-sub">{test.subtitle}</span>
                  </span>
                  <span className="mfe-row-short" aria-hidden="true">{test.short}</span>
                </button>
              )
            })}
          </div>

          <div className="mfe-detail" role="tabpanel" aria-label={active.name}>
            <span className="mfe-counter">
              {active.n} / 04 <span aria-hidden="true">·</span> {active.name}
            </span>
            <p className="mfe-note">{active.note}</p>
            <ul className="mfe-points">
              {active.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>

            <div className="mfe-controls">
              <div className="mfe-stepper">
                <button
                  type="button"
                  className="mfe-icon-btn"
                  onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                  disabled={activeIdx === 0}
                  aria-label="Previous test type"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  className="mfe-icon-btn"
                  onClick={() => setActiveIdx((i) => (i + 1) % TESTS.length)}
                  disabled={activeIdx === TESTS.length - 1}
                  aria-label="Next test type"
                >
                  <ArrowRight size={15} />
                </button>
              </div>

              <button
                type="button"
                className="mfe-reset-btn"
                onClick={() => navigatePrototype(active)}
                disabled={!ready}
                aria-label={`Reset interactive ${active.name}`}
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Quiet studio stage hosting the live interactive iPhone prototype */}
        <div className="mfe-canvas">
          <div ref={slotRef} className="mfe-phone-slot" data-ready={ready} data-switching={switching}>
            {!ready && (
              <div className="mfe-loading" aria-live="polite">
                <span className="mfe-loading-dot" aria-hidden="true" />
                <span>{shouldLoad ? 'Loading live mobile prototype…' : 'Interactive prototype loads as you scroll'}</span>
              </div>
            )}
            {shouldLoad && (
              <iframe
                ref={iframeRef}
                title={`Interactive TunnelQuiz mobile ${active.name}`}
                src={asset('/projects/tunnelquiz/mobile-prototype.html?v=2')}
                className="mfe-iframe"
                onLoad={handleIframeLoad}
                loading="lazy"
                allow="camera; microphone"
              />
            )}
          </div>
          <span className="mfe-canvas-hint">Interactive · Try directly inside the phone</span>
        </div>
      </div>
    </div>
  )
}
