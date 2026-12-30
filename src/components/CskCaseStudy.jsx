import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Maximize2 } from 'lucide-react'
import './TunnelQuizCaseStudy.css'
import './CskCaseStudy.css'
import './CaseStudyShared.css'
import CaseStudyMobileToc from './CaseStudyMobileToc'
import CaseStudyLightbox from './CaseStudyLightbox'
import { handleTabKeyDown } from '../utils/tabKeyboard'
import { asset } from '../utils/asset'

const SECTIONS = [
  { id: 'csk-overview', label: 'Overview' },
  { id: 'csk-challenge', label: 'Challenge' },
  { id: 'csk-architecture', label: 'Structure' },
  { id: 'csk-visual', label: 'Visual Identity' },
  { id: 'csk-matchday', label: 'Matchday' },
  { id: 'csk-squad', label: 'Squad' },
  { id: 'csk-media-shop', label: 'Media & Shop' },
  { id: 'csk-audit', label: 'Self-Audit' },
]

const CHALLENGES = [
  {
    title: 'All match info in one place',
    desc: 'Bring fixtures, standings, and innings scorecards together so fans do not jump across tabs.',
  },
  {
    title: 'Clear hierarchy over promo banners',
    desc: 'Keep scores, results, and match stories easy to read even alongside sponsor graphics.',
  },
  {
    title: 'Stronger squad presence',
    desc: 'Give players bold profile cards instead of plain stat tables.',
  },
  {
    title: 'Connected media and shop',
    desc: 'Make news, photo galleries, CSK TV, and jerseys feel like one club site.',
  },
]

const NAV_ITEMS = ['Home', 'News', 'Gallery', 'Shop', 'Match Center', 'Team', 'CSK TV']

const IA_LOOPS = [
  {
    name: 'Matchday Hub',
    screens: ['Home', 'Match Center', 'Match Insights'],
    note: '14 IPL 2025 fixtures and full innings scorecards.',
  },
  {
    name: 'Squad & Profiles',
    screens: ['Team (24)', 'MS Dhoni', 'Ravindra Jadeja'],
    note: 'Role-grouped roster and lion-crested bio cards.',
  },
  {
    name: 'Editorial & Media',
    screens: ['News Hub', 'Article', 'Gallery & CSK TV'],
    note: 'Match reviews, photography, and video series.',
  },
  {
    name: 'Club Store',
    screens: ['Promo Banner', 'Merchandise Shop'],
    note: 'Official jerseys, sneakers, and headwear.',
  },
]

const COLOR_PROPORTIONS = [
  { name: 'Canvas White', hex: '#FFFFFF', pct: 56, role: 'Scorecards & shop', border: true },
  { name: 'Royal Navy', hex: '#003980', pct: 20, role: 'Footer & headings' },
  { name: 'Super Yellow', hex: '#FFCB05', pct: 14, role: 'Masthead & CTAs' },
  { name: 'Action Blue', hex: '#0066B3', pct: 10, role: 'Frames & accents' },
]

const VISUAL_MOTIFS = [
  {
    title: 'Faceted texture',
    desc: 'Subtle geometric triangles inside fixture cards and headers.',
  },
  {
    title: 'Color-blocked bands',
    desc: 'Yellow and navy bands pace long scrolls between white sections.',
  },
  {
    title: 'Halftone & lion crest',
    desc: 'Dotted nav edges and an outlined lion behind player cutouts.',
  },
]

const MATCH_VIEWS = [
  {
    id: 'center',
    label: 'Match Center (14 Fixtures)',
    src: '/projects/csk/match-center.webp',
    caption: 'CSK Fan Site · Full IPL 2025 Match Center (14 Fixtures)',
    points: [
      'Full 14-match schedule (Mar 23 vs MI to May 25 vs GT)',
      'Team crests, scores with overs, and clear result line',
      'Venue badge paired with a yellow Matchcenter CTA',
    ],
  },
  {
    id: 'insights',
    label: 'Match Insights (Scorecard)',
    src: '/projects/csk/match-insights.webp',
    caption: 'CSK Fan Site · Match 3 Scorecard (CSK vs MI)',
    points: [
      'Pinned match summary card for quick context',
      'MI / CSK innings pill toggle',
      'Right-aligned batting and bowling stat columns',
    ],
  },
]

const PLAYER_PROFILES = [
  {
    id: 'dhoni',
    name: 'MS Dhoni',
    role: 'Wicket Keeper · Captain',
    born: 'July 7th, 1981',
    batting: 'Right Hand Batsman',
    bowling: 'None',
    src: '/projects/csk/player-dhoni.webp',
    caption: 'CSK Fan Site · Player Profile: MS Dhoni',
    note: 'Outlined gold lion behind cutout with navy bio details.',
  },
  {
    id: 'jadeja',
    name: 'Ravindra Jadeja',
    role: 'All Rounder',
    born: 'December 6th, 1988',
    batting: 'Left Hand Batsman',
    bowling: 'Slow left-arm orthodox',
    src: '/projects/csk/player-jadeja.webp',
    caption: 'CSK Fan Site · Player Profile: Ravindra Jadeja',
    note: 'Adds bowling style cleanly without shifting portrait alignment.',
  },
]

const AUDIT_ITEMS = [
  {
    tag: 'Labeling QA',
    title: 'Copied badges & truncated titles',
    desc: 'Bowlers still show "ALL ROUNDER" pills, and two shop titles cut off mid-word.',
  },
  {
    tag: 'Overflow',
    title: 'Clipped ticker & repeated thumbnails',
    desc: 'Top ticker clips on the right, and lower CSK TV rows repeat videos.',
  },
  {
    tag: 'Contrast',
    title: 'Yellow & blue text contrast',
    desc: 'White labels on #FFCB05 should switch to #002657 navy for WCAG AA.',
  },
  {
    tag: 'Scope',
    title: 'Desktop-only mockups',
    desc: 'Next step: responsive mobile scorecards plus Shop & News filters.',
  },
]

export default function CskCaseStudy({ onClose, onOpenNext }) {
  const scrollRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('csk-overview')
  const [lightbox, setLightbox] = useState(null)
  const [matchViewId, setMatchViewId] = useState('center')
  const [playerId, setPlayerId] = useState('dhoni')
  const [copiedHex, setCopiedHex] = useState('')

  const activeMatch = MATCH_VIEWS.find((m) => m.id === matchViewId) || MATCH_VIEWS[0]
  const activePlayer = PLAYER_PROFILES.find((p) => p.id === playerId) || PLAYER_PROFILES[0]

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
      className="ed-overlay csk-cs"
      role="dialog"
      aria-modal="true"
      aria-label="CSK Fan Site UI/UX case study"
    >
      <header className="cs-mobile-bar">
        <div className="cs-mobile-bar-inner">
          <button type="button" className="cs-mobile-back" onClick={onClose}>
            <ArrowLeft size={15} />
            <span>Home</span>
          </button>
          <span className="cs-mobile-title">CSK Fan Site</span>
          <span aria-hidden="true" />
        </div>
        <div className="cs-mobile-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <CaseStudyMobileToc
          sections={SECTIONS}
          activeSection={activeSection}
          onJump={jumpTo}
          className="csk-mobile-toc"
          label="Jump to CSK Fan Site section"
        />
      </header>

      <div className="csk-scroll" ref={scrollRef}>
        {/* Overview / Hero */}
        <section id="csk-overview" className="csk-hero">
          <div className="csk-container">
            <div className="cs-hero-top csk-hero-top">
              <button type="button" className="cs-hero-home" onClick={onClose}>
                ← Home
              </button>
            </div>

            <div className="csk-hero-copy ed-enter-lead">
              <h1 className="csk-title">CSK Fan Site</h1>
              <p className="csk-deck">
                Bringing fixtures, innings scorecards, a 24-player squad, news, CSK TV, and merch
                together for IPL 2025 fans under one yellow and navy site.
              </p>
            </div>

            <dl className="csk-meta ed-enter-support">
              <div>
                <dt>Role</dt>
                <dd>UI/UX Designer (Concept)</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>2025 · IPL Season</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>11 desktop screens · 7 nav links</dd>
              </div>
              <div>
                <dt>Canvas</dt>
                <dd>1728px desktop · Figma</dd>
              </div>
            </dl>

            {/* Layered 3-screen Hero Stage */}
            <div className="csk-hero-stage ed-enter-deco">
              <button
                type="button"
                className="csk-stage-side is-left"
                onClick={() =>
                  openShot(
                    asset('/projects/csk/match-insights.webp'),
                    'CSK Fan Site · Match 3 Scorecard (CSK vs MI)',
                  )
                }
                aria-label="Inspect Match Insights scorecard screen"
              >
                <img
                  src={asset('/projects/csk/match-insights.webp')}
                  alt="CSK vs MI innings scorecard preview"
                />
              </button>

              <button
                type="button"
                className="csk-stage-main"
                onClick={() =>
                  openShot(
                    asset('/projects/csk/home.webp'),
                    'CSK Fan Site · Full Home Page',
                  )
                }
                aria-label="Inspect full Home screen"
              >
                <div className="csk-chrome-bar" aria-hidden="true">
                  <span className="csk-dot" />
                  <span className="csk-dot" />
                  <span className="csk-dot" />
                  <span className="csk-url">whistlepodu.fan/home</span>
                </div>
                <img
                  src={asset('/projects/csk/csk-cover.webp')}
                  alt="CSK Fan Site hero banner featuring Noor Ahmad Mic'd Up"
                />
                <span className="csk-zoom-pill">
                  <Maximize2 size={12} aria-hidden="true" /> Full home
                </span>
              </button>

              <button
                type="button"
                className="csk-stage-side is-right"
                onClick={() =>
                  openShot(
                    asset('/projects/csk/player-dhoni.webp'),
                    'CSK Fan Site · Player Profile: MS Dhoni',
                  )
                }
                aria-label="Inspect MS Dhoni profile screen"
              >
                <img
                  src={asset('/projects/csk/player-dhoni.webp')}
                  alt="MS Dhoni player profile detail card preview"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Body with sticky left TOC */}
        <div className="csk-container csk-body-grid">
          <aside className="csk-toc-col" aria-label="Case study sections">
            <nav className="csk-toc">
              <button type="button" className="cs-toc-home" onClick={onClose}>
                ← Home
              </button>
              <span className="csk-toc-heading">Sections</span>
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

          <div className="csk-chapters">
            {/* Challenge */}
            <section id="csk-challenge" className="csk-band">
              <div className="csk-head">
                <h2>Why I designed a CSK fan website</h2>
                <p>
                  I wanted one IPL 2025 fan site with fixtures, scorecards, the full squad, news,
                  photos, CSK TV, and merch together, instead of jumping between separate tabs.
                </p>
              </div>

              <div className="csk-rule-grid">
                {CHALLENGES.map((item) => (
                  <article key={item.title} className="csk-rule-item">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* Structure */}
            <section id="csk-architecture" className="csk-band">
              <div className="csk-head">
                <h2>7 masthead links across 11 screens</h2>
              </div>

              <div className="csk-nav-map" aria-label="Global top navigation structure">
                <span className="csk-nav-map-label">Masthead</span>
                <div className="csk-nav-pills">
                  {NAV_ITEMS.map((item, i) => (
                    <span key={item} className={i === 0 ? 'is-home' : ''}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="csk-ia-grid">
                {IA_LOOPS.map((loop) => (
                  <article key={loop.name} className="csk-ia-col">
                    <h3>{loop.name}</h3>
                    <p>{loop.note}</p>
                    <ul className="csk-ia-list">
                      {loop.screens.map((sc) => (
                        <li key={sc}>{sc}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Visual Identity */}
            <section id="csk-visual" className="csk-band">
              <div className="csk-head">
                <h2>Yellow energy grounded in navy and white</h2>
                <p>Click any swatch to copy its hex value.</p>
              </div>

              <div className="csk-prop-wrap">
                <div className="csk-prop-bar" aria-hidden="true">
                  {COLOR_PROPORTIONS.map((c) => (
                    <span
                      key={c.hex}
                      className={`csk-prop-slice ${c.border ? 'has-border' : ''}`}
                      style={{ flex: `${c.pct} 0 0`, background: c.hex }}
                    />
                  ))}
                </div>

                <div className="csk-swatches">
                  {COLOR_PROPORTIONS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      className="csk-swatch-btn"
                      onClick={() => handleCopyHex(c.hex)}
                      aria-label={`Copy ${c.name} ${c.hex}`}
                    >
                      <span
                        className={`csk-swatch-dot ${c.border ? 'has-border' : ''}`}
                        style={{ background: c.hex }}
                        aria-hidden="true"
                      />
                      <span className="csk-swatch-meta">
                        <strong>
                          {c.pct}% {c.name}
                        </strong>
                        <span className="csk-swatch-role">{c.role}</span>
                        <span className="csk-swatch-hex">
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

              <div className="csk-motif-grid">
                {VISUAL_MOTIFS.map((m, idx) => (
                  <article key={m.title} className="csk-motif-card">
                    <div className={`csk-motif-swatch is-m${idx + 1}`} aria-hidden="true" />
                    <h3>{m.title}</h3>
                    <p>{m.desc}</p>
                  </article>
                ))}
              </div>

              <p className="csk-inline-note">
                <strong>Scope note:</strong> Colors are sampled directly from the Figma screens.
                This concept focuses on repeatable cards and visual rhythm across desktop layouts
                rather than a full token library.
              </p>
            </section>

            {/* Matchday Core */}
            <section id="csk-matchday" className="csk-band">
              <div className="csk-head">
                <h2>Home, 14 fixtures &amp; innings scorecards</h2>
                <p>Click any screen to open it full size.</p>
              </div>

              <div className="csk-ui-block">
                <h3 className="csk-subhead">Home landing page</h3>
                <div className="csk-home-split">
                  <figure className="csk-figure">
                    <button
                      type="button"
                      className="csk-plate csk-plate-crop-tall"
                      onClick={() =>
                        openShot(
                          asset('/projects/csk/home.webp'),
                          'CSK Fan Site · Full Home Page',
                        )
                      }
                      aria-label="Inspect full Home landing page"
                    >
                      <img
                        src={asset('/projects/csk/home.webp')}
                        alt="CSK Fan Site full home page showing ticker, hero carousel, fixtures, standings, and shop banner"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="csk-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> View full page
                      </span>
                    </button>
                  </figure>

                  <div className="csk-side-notes">
                    <article>
                      <h4>Ticker &amp; halftone masthead</h4>
                      <p>News ticker sits above the 7-link Super Yellow navigation bar.</p>
                    </article>
                    <article>
                      <h4>Hero carousel &amp; fixtures</h4>
                      <p>Featured CSK TV spotlight leads into horizontal IPL 2025 match cards.</p>
                    </article>
                    <article>
                      <h4>Photo &amp; standings bands</h4>
                      <p>
                        Yellow Gallery and navy Standings (ranks 1–5 with form dots) break up white
                        sections.
                      </p>
                    </article>
                    <article>
                      <h4>Players, shop &amp; partners</h4>
                      <p>
                        MS Dhoni stat carousel, Casual Collection banner, and partner logos lead to
                        the footer.
                      </p>
                    </article>
                  </div>
                </div>
              </div>

              <div className="csk-ui-block is-last">
                <div className="csk-block-head-row">
                  <h3 className="csk-subhead">Match center &amp; scorecard</h3>
                  <div className="csk-underline-tabs" role="tablist" aria-label="Matchday screens">
                    {MATCH_VIEWS.map((mv, idx) => (
                      <button
                        key={mv.id}
                        type="button"
                        role="tab"
                        aria-selected={matchViewId === mv.id}
                        tabIndex={matchViewId === mv.id ? 0 : -1}
                        className={matchViewId === mv.id ? 'is-active' : ''}
                        onClick={() => setMatchViewId(mv.id)}
                        onKeyDown={(e) =>
                          handleTabKeyDown(e, MATCH_VIEWS, idx, (next) => setMatchViewId(next.id))
                        }
                      >
                        {mv.label}
                      </button>
                    ))}
                  </div>
                </div>

                <figure className="csk-figure">
                  <button
                    type="button"
                    className="csk-plate csk-plate-crop-wide"
                    onClick={() => openShot(asset(activeMatch.src), activeMatch.caption)}
                  >
                    <img
                      src={asset(activeMatch.src)}
                      alt={activeMatch.caption}
                      loading="eager"
                      decoding="async"
                    />
                    <span className="csk-zoom-pill">
                      <Maximize2 size={12} aria-hidden="true" /> View full page
                    </span>
                  </button>
                </figure>

                <ul className="csk-key-points">
                  {activeMatch.points.map((pt) => (
                    <li key={pt}>
                      <Check size={14} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Squad & Profiles */}
            <section id="csk-squad" className="csk-band">
              <div className="csk-head">
                <h2>24 players grouped by role</h2>
              </div>

              <div className="csk-squad-grid">
                <figure className="csk-figure">
                  <button
                    type="button"
                    className="csk-plate csk-plate-crop-tall"
                    onClick={() =>
                      openShot(
                        asset('/projects/csk/team.webp'),
                        'CSK Fan Site · Team Squad Directory (24 Players)',
                      )
                    }
                    aria-label="Inspect full Team squad directory"
                  >
                    <img
                      src={asset('/projects/csk/team.webp')}
                      alt="CSK Team directory showing 24 players grouped by role"
                      loading="eager"
                      decoding="async"
                    />
                    <span className="csk-zoom-pill">
                      <Maximize2 size={12} aria-hidden="true" /> Full roster
                    </span>
                  </button>
                  <figcaption>
                    <strong>Squad directory</strong>
                    <span>24 players arranged into role sections under consistent blue frames.</span>
                  </figcaption>
                </figure>

                <div className="csk-player-showcase">
                  <div className="csk-player-tabs" role="tablist" aria-label="Player profiles">
                    {PLAYER_PROFILES.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        role="tab"
                        aria-selected={playerId === p.id}
                        tabIndex={playerId === p.id ? 0 : -1}
                        className={playerId === p.id ? 'is-active' : ''}
                        onClick={() => setPlayerId(p.id)}
                        onKeyDown={(e) =>
                          handleTabKeyDown(e, PLAYER_PROFILES, idx, (next) => setPlayerId(next.id))
                        }
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="csk-plate"
                    onClick={() => openShot(asset(activePlayer.src), activePlayer.caption)}
                  >
                    <img
                      src={asset(activePlayer.src)}
                      alt={activePlayer.caption}
                      loading="eager"
                      decoding="async"
                    />
                    <span className="csk-zoom-pill">
                      <Maximize2 size={12} aria-hidden="true" /> Inspect
                    </span>
                  </button>

                  <dl className="csk-player-facts">
                    <div>
                      <dt>Role</dt>
                      <dd>{activePlayer.role}</dd>
                    </div>
                    <div>
                      <dt>Born</dt>
                      <dd>{activePlayer.born}</dd>
                    </div>
                    <div>
                      <dt>Batting</dt>
                      <dd>{activePlayer.batting}</dd>
                    </div>
                    <div>
                      <dt>Bowling</dt>
                      <dd>{activePlayer.bowling}</dd>
                    </div>
                  </dl>
                  <p className="csk-inline-cap">{activePlayer.note}</p>
                </div>
              </div>
            </section>

            {/* News, Media & Merch */}
            <section id="csk-media-shop" className="csk-band">
              <div className="csk-head">
                <h2>Stories, galleries &amp; merchandise</h2>
              </div>

              <div className="csk-ui-block">
                <h3 className="csk-subhead">News hub &amp; article reader</h3>
                <div className="csk-pair-grid">
                  <figure className="csk-figure">
                    <button
                      type="button"
                      className="csk-plate csk-plate-crop-card"
                      onClick={() =>
                        openShot(asset('/projects/csk/news.webp'), 'CSK Fan Site · News Hub')
                      }
                    >
                      <img
                        src={asset('/projects/csk/news.webp')}
                        alt="CSK News hub with featured story, sidebar, and article grid"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="csk-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> Inspect
                      </span>
                    </button>
                    <figcaption>
                      <strong>News hub</strong>
                      <span>
                        Featured match review beside a 4-item recent news rail and 3×3 story grid.
                      </span>
                    </figcaption>
                  </figure>

                  <figure className="csk-figure">
                    <button
                      type="button"
                      className="csk-plate csk-plate-crop-card"
                      onClick={() =>
                        openShot(
                          asset('/projects/csk/news-article.webp'),
                          'CSK Fan Site · Match Review Article Reader',
                        )
                      }
                    >
                      <img
                        src={asset('/projects/csk/news-article.webp')}
                        alt="CSK News article reading layout"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="csk-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> Inspect
                      </span>
                    </button>
                    <figcaption>
                      <strong>Article reader</strong>
                      <span>
                        Back link, yellow hashtag pills, and single-column reading width.
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </div>

              <div className="csk-ui-block">
                <h3 className="csk-subhead">Photo gallery &amp; CSK TV</h3>
                <div className="csk-pair-grid">
                  <figure className="csk-figure">
                    <button
                      type="button"
                      className="csk-plate csk-plate-crop-card"
                      onClick={() =>
                        openShot(
                          asset('/projects/csk/gallery.webp'),
                          'CSK Fan Site · Photo Gallery',
                        )
                      }
                    >
                      <img
                        src={asset('/projects/csk/gallery.webp')}
                        alt="CSK asymmetric photo gallery framed in royal blue"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="csk-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> Inspect
                      </span>
                    </button>
                    <figcaption>
                      <strong>Photo gallery</strong>
                      <span>Varied column spans across 5 rows give match photography pacing.</span>
                    </figcaption>
                  </figure>

                  <figure className="csk-figure">
                    <button
                      type="button"
                      className="csk-plate csk-plate-crop-card"
                      onClick={() =>
                        openShot(asset('/projects/csk/csk-tv.webp'), 'CSK Fan Site · CSK TV Video Hub')
                      }
                    >
                      <img
                        src={asset('/projects/csk/csk-tv.webp')}
                        alt="CSK TV asymmetric video hub with play overlays"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="csk-zoom-pill">
                        <Maximize2 size={12} aria-hidden="true" /> Inspect
                      </span>
                    </button>
                    <figcaption>
                      <strong>CSK TV</strong>
                      <span>
                        Mic&rsquo;d Up, Super Kings Conversation, and Lions Up Close series with
                        play overlays.
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </div>

              <div className="csk-ui-block is-last">
                <h3 className="csk-subhead">Merchandise store</h3>
                <figure className="csk-figure">
                  <button
                    type="button"
                    className="csk-plate csk-plate-crop-wide"
                    onClick={() =>
                      openShot(
                        asset('/projects/csk/shop.webp'),
                        'CSK Fan Site · CSK Merchandise Shop',
                      )
                    }
                  >
                    <img
                      src={asset('/projects/csk/shop.webp')}
                      alt="CSK Merchandise storefront 3 by 3 product grid"
                      loading="eager"
                      decoding="async"
                    />
                    <span className="csk-zoom-pill">
                      <Maximize2 size={12} aria-hidden="true" /> View full shop
                    </span>
                  </button>
                  <figcaption>
                    <strong>9-product 3×3 storefront</strong>
                    <span>
                      Replica jerseys, sneakers, bucket hats, and caps with INR pricing
                      (₹699–₹3,699) and yellow Buy Now buttons.
                    </span>
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Self-Audit & Footer */}
            <section id="csk-audit" className="csk-band csk-band-last">
              <div className="csk-head">
                <h2>Self-audit: what worked and what to fix next</h2>
              </div>

              <div className="csk-rule-grid">
                {AUDIT_ITEMS.map((item) => (
                  <article key={item.title} className="csk-rule-item">
                    <span className="csk-small-label">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>

              <footer className="csk-footer">
                <button type="button" className="csk-footer-link" onClick={onClose}>
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Back to portfolio</span>
                </button>
                {onOpenNext && (
                  <button type="button" className="csk-footer-link is-next" onClick={onOpenNext}>
                    <span>Next: TunnelQuiz</span>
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
