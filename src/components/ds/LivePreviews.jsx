import { useMemo, useState } from 'react'
import {
  ArrowDown,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Heart,
  Home,
  LayoutGrid,
  Mail,
  Maximize2,
  MoreHorizontal,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { handleTabKeyDown } from '../../utils/tabKeyboard'
import { Pip as PipMascot } from './PipMascot'
import { TqBadge, TqButton, TqEmptyState, TqField } from './tq-ui'

/* ---------------- Contrast ratio helper (WCAG 2.1) ---------------- */
function hexToLum(hex) {
  const clean = hex.replace('#', '')
  const rgb = [0, 2, 4].map((i) => {
    const c = parseInt(clean.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
}

function getContrast(hex) {
  const lum = hexToLum(hex)
  const vsWhite = 1.05 / (lum + 0.05)
  const vsBlack = (lum + 0.05) / (hexToLum('#202020') + 0.05)
  const ratio = lum > 0.36 ? vsBlack : vsWhite
  return {
    ratio: ratio >= 10 ? ratio.toFixed(1) : ratio.toFixed(2),
    darkText: lum > 0.36,
  }
}

/* ---------------- Exact 87 real component dirs from G:\Cw\saffron-skylark\components\ ---------------- */
const ALL_COMPONENTS = [
  // 50 Base
  ...([
    'activity-feeds', 'activity-gauges', 'alerts', 'audio-players', 'avatars',
    'badge-groups', 'badges', 'breadcrumbs', 'button-groups', 'buttons',
    'calendars', 'carousels', 'checkboxes', 'color-pickers', 'content-dividers',
    'context-menus', 'credit-cards', 'date-pickers', 'drawers', 'dropdowns',
    'empty-states', 'featured-icons', 'file-uploaders', 'filter-bars', 'illustrations',
    'inline-ctas', 'inputs', 'line-and-bar-charts', 'metrics', 'multi-select',
    'progress-indicators', 'qr-codes', 'question-grids', 'radio-buttons', 'radio-groups',
    'rating-badge-and-stars', 'rich-text-editors', 'select', 'sidebar-nav-items', 'sliders',
    'social-buttons', 'tabs', 'tags', 'textareas', 'timers',
    'toggles', 'tooltips', 'utility-buttons', 'verification-code-inputs', 'video-players',
  ].map((slug) => ({ slug, group: 'Base', label: slug.replace(/-/g, ' ') }))),
  // 18 Application
  ...([
    'card-headers', 'code-snippets', 'command-menus', 'data-modals', 'header-navigations',
    'loading-indicators', 'modals', 'notifications', 'page-headers', 'paginations',
    'pie-charts', 'progress-steps', 'radar-charts', 'section-footers', 'section-headers',
    'sidebar-navigations', 'tables', 'tree-views',
  ].map((slug) => ({ slug, group: 'Application', label: slug.replace(/-/g, ' ') }))),
  // 19 Candidate
  ...([
    'accessibility-settings', 'auth-shell', 'calculators', 'camera-previews', 'candidate-status',
    'code-editors', 'face-capture', 'interview-ready', 'interviewer-headers', 'media-docks',
    'messaging', 'page-loaders', 'pip-mascots', 'proctoring-status', 'question-cards',
    'question-palette', 'test-headers', 'test-intro', 'test-states',
  ].map((slug) => ({ slug, group: 'Candidate', label: slug.replace(/-/g, ' ') }))),
]

/* ---------------- Exact tokens from G:\Cw\saffron-skylark\tokens\ ---------------- */
const COLOR_SCALES = [
  {
    name: 'Brand',
    count: '12 colors',
    desc: 'Interactive emerald palette for actions, selection, and focus states. Never status or pass/fail.',
    steps: [
      ['25', '#F5FAF9'], ['50', '#EBF5F3'], ['100', '#D1E8E3'], ['200', '#A8D3CB'],
      ['300', '#75B9AC'], ['400', '#389A87'], ['500', '#007E65'], ['600', '#026E59'],
      ['700', '#045C4B'], ['800', '#064B3D'], ['900', '#083C32'], ['950', '#092D26'],
    ],
  },
  {
    name: 'Gray',
    count: '12 colors',
    desc: 'Supporting neutrals for backgrounds, borders, dividers, icons, and secondary text.',
    steps: [
      ['25', '#FCFCFC'], ['50', '#F7F7F7'], ['100', '#CFCFCF'], ['200', '#B8B8B8'],
      ['300', '#979797'], ['400', '#838383'], ['500', '#646464'], ['600', '#5B5B5B'],
      ['700', '#474747'], ['800', '#373737'], ['900', '#2A2A2A'], ['950', '#1C1C1C'],
    ],
  },
  {
    name: 'Success',
    count: '12 colors',
    desc: 'Positive confirmation and published states, visually distinct from brand emerald.',
    steps: [
      ['25', '#F6FBF8'], ['50', '#ECF8F1'], ['100', '#D5EEDE'], ['200', '#B0E0C1'],
      ['300', '#81CD9D'], ['400', '#49B772'], ['500', '#16A34A'], ['600', '#158E41'],
      ['700', '#137638'], ['800', '#12602F'], ['900', '#114C27'], ['950', '#10371E'],
    ],
  },
  {
    name: 'Warning',
    count: '12 colors',
    desc: 'Caution, approaching deadlines, and pending review alerts across admin and exam flows.',
    steps: [
      ['25', '#FEF9F5'], ['50', '#FCF3EB'], ['100', '#F9E4D2'], ['200', '#F3CCA9'],
      ['300', '#ECAD77'], ['400', '#E4893A'], ['500', '#DC6803'], ['600', '#BF5B04'],
      ['700', '#9E4D06'], ['800', '#7F3F08'], ['900', '#643309'], ['950', '#47260A'],
    ],
  },
  {
    name: 'Error',
    count: '12 colors',
    desc: 'Destructive actions, validation errors, overdue badges, and blocked camera notices.',
    steps: [
      ['25', '#FDF7F6'], ['50', '#FCEEED'], ['100', '#F8D9D7'], ['200', '#F2B8B3'],
      ['300', '#EA8E87'], ['400', '#E15B51'], ['500', '#D92D20'], ['600', '#BC291D'],
      ['700', '#9C231A'], ['800', '#7D1F17'], ['900', '#631A15'], ['950', '#461612'],
    ],
  },
  {
    name: 'Info',
    count: '12 colors',
    desc: 'Neutral informational cues, links, saved indicators, and helper banners.',
    steps: [
      ['25', '#F6F9FE'], ['50', '#ECF4FE'], ['100', '#D5E5FC'], ['200', '#AFCEFA'],
      ['300', '#81B2F6'], ['400', '#488FF3'], ['500', '#1570EF'], ['600', '#1462CF'],
      ['700', '#1352AB'], ['800', '#114389'], ['900', '#10376C'], ['950', '#0F294C'],
    ],
  },
  {
    name: 'Purple',
    count: '12 colors',
    desc: 'Category accents, chart series, and compliance tags without competing with brand emerald.',
    steps: [
      ['25', '#FAF8FF'], ['50', '#F4F2FE'], ['100', '#E7E1FE'], ['200', '#D2C7FD'],
      ['300', '#B7A6FB'], ['400', '#977EFA'], ['500', '#7A5AF8'], ['600', '#6B4FD7'],
      ['700', '#5943B2'], ['800', '#49378E'], ['900', '#3B2D70'], ['950', '#2C234F'],
    ],
  },
]

const CONTROL_SCALES = [
  { id: 'xs', label: 'XS', height: 24, icon: 14, text: 12, pad: 8, token: '--control-xs', note: 'Dense pills & tags' },
  { id: 'sm', label: 'SM (Default)', height: 28, icon: 14, text: 13, pad: 12, token: '--control-sm', note: 'Default compact density' },
  { id: 'md', label: 'MD', height: 32, icon: 16, text: 14, pad: 14, token: '--control-md', note: 'Toolbar & filter bars' },
  { id: 'lg', label: 'LG', height: 36, icon: 18, text: 15, pad: 18, token: '--control-lg', note: 'Focused forms & dialogs' },
  { id: 'xl', label: 'XL', height: 40, icon: 20, text: 16, pad: 22, token: '--control-xl', note: 'Primary candidate CTAs' },
]

const SPACING_BARS = [
  { px: 0, h: 2 }, { px: 2, h: 4 }, { px: 4, h: 7 }, { px: 6, h: 10 },
  { px: 8, h: 14 }, { px: 10, h: 18 }, { px: 12, h: 22 }, { px: 14, h: 26 },
  { px: 16, h: 31 }, { px: 20, h: 38 }, { px: 24, h: 46 }, { px: 32, h: 58 },
  { px: 40, h: 70 }, { px: 48, h: 82 }, { px: 64, h: 98 }, { px: 80, h: 112 },
  { px: 96, h: 126 },
]

const VARIABLE_ROWS = [
  { group: 'Surface', name: '--surface-default', hex: '#FFFFFF' },
  { group: 'Surface', name: '--surface-selected', hex: '#F5FAF9' },
  { group: 'Text', name: '--text-primary', hex: '#202020' },
  { group: 'Text', name: '--text-secondary', hex: '#4D4D4D' },
  { group: 'Action', name: '--action-primary', hex: '#007E65' },
  { group: 'Status', name: '--status-success-fg', hex: '#137638' },
  { group: 'Status', name: '--status-error-fg', hex: '#9C231A' },
]

/* ---------------- 1. ORIGINAL TUNNELQUIZ HERO (interactive Pip mascot stage) ---------------- */
export function InfinifyHeroCard({ logoSrc, onClose }) {
  return (
    <div className="ds-pro-hero">
      {onClose && (
        <div className="cs-hero-top ds-hero-top">
          <button type="button" className="cs-hero-home" onClick={onClose}>
            ← Home
          </button>
        </div>
      )}
      <div className="ds-pro-hero-inner">
        {/* Left editorial column */}
        <div className="ds-pro-hero-copy ds-enter">
          <div className="ds-pro-eyebrow">
            <img src={logoSrc} alt="TunnelQuiz" className="ds-pro-logo" />
            <span className="ds-pro-divider" aria-hidden="true" />
            <span className="ds-pro-kicker">Part 2: The System</span>
          </div>

          <h1 className="ds-pro-title">
            One compact system uniting admin &amp; candidate flows.
          </h1>

          <p className="ds-pro-lead">
            A light-mode design system built for developers, designers, and QA teams. Semantic
            tokens, 87 reusable components, and a 28px default control scale.
          </p>
        </div>

        {/* Right open interactive Pip mascot stage */}
        <div className="ds-hero-pip-stage ds-pip-scope ds-enter ds-enter-delay">
          <div className="ds-hero-pip-halo" aria-hidden="true" />
          <div className="ds-hero-pip-figure">
            <PipMascot
              mood="wave"
              size={220}
              say="Hi, I'm Pip!"
              follow
              label="Pip, the interactive TunnelQuiz mascot"
            />
          </div>
        </div>
      </div>

      <div className="ds-pro-meta ds-enter ds-enter-delay-2">
        <div>
          <span>Companion</span>
          <strong>Part 2: The System (TunnelQuiz)</strong>
        </div>
        <div>
          <span>Role</span>
          <strong>Design system developer, product designer</strong>
        </div>
        <div>
          <span>Coverage</span>
          <strong>87 components · 21 foundation guides</strong>
        </div>
      </div>
    </div>
  )
}

/* ---------------- 2. ORIGINAL TUNNELQUIZ SYSTEM BRIDGE (replaces copied Figma cursors) ---------------- */
export function FigmaSelectionCanvas({ logoSrc }) {
  const AUDIENCES = [
    {
      role: 'Developers',
      count: '87',
      unit: 'components',
      desc: 'Consistent props, semantic CSS variables, and shared control heights across admin and exam views.',
    },
    {
      role: 'Designers',
      count: '21',
      unit: 'guides',
      desc: 'One source for color roles, Manrope type scales, 2px spacing rules, and flat hairline elevation.',
    },
    {
      role: 'QA teams',
      count: 'AA',
      unit: 'contrast',
      desc: 'Predictable states (default, hover, focus, invalid, disabled) and clear status icons on every control.',
    },
  ]

  return (
    <div className="tq-audience-strip">
      {AUDIENCES.map((a, i) => (
        <div key={a.role} className="tq-audience-item ds-reveal" style={{ '--stagger': `${i * 70}ms` }}>
          <div className="tq-audience-top">
            <span className="tq-audience-role">{a.role}</span>
            <span className="tq-audience-stat">
              <strong>{a.count}</strong>
              <small>{a.unit}</small>
            </span>
          </div>
          <p>{a.desc}</p>
        </div>
      ))}
      <div className="tq-audience-brand-row" aria-hidden="true">
        <img src={logoSrc} alt="" className="tq-audience-logo" />
        <span className="tq-audience-sep" />
        <code>50 Base · 18 Application · 19 Candidate</code>
      </div>
    </div>
  )
}

/* ---------------- 3. FOUNDATIONS 3x2 GRID (no copied tilted sticker) ---------------- */
export function WhatsInsideGrid() {
  return (
    <div className="inf-inside-wrap">
      <div className="inf-inside-grid">
        <article className="inf-inside-card tq-card">
          <div className="inf-inside-art">
            <div className="inf-art-ramp">
              <span style={{ background: '#D1E8E3' }} />
              <span style={{ background: '#75B9AC' }} />
              <span style={{ background: '#007E65' }} />
              <span style={{ background: '#045C4B' }} />
            </div>
            <div className="inf-art-token">
              <i />
              <span>--action-primary</span>
            </div>
          </div>
          <h3>Color system</h3>
          <p>Raw palettes mapped to semantic roles for actions, borders, and statuses.</p>
        </article>

        <article className="inf-inside-card tq-card">
          <div className="inf-inside-art is-type">
            <span className="inf-art-ghost" aria-hidden="true">Aa</span>
            <strong className="inf-art-font">Manrope</strong>
            <div className="inf-art-weights">
              <b>Bold</b><span>Medium</span><small>Regular</small>
            </div>
          </div>
          <h3>Typography</h3>
          <p>Manrope UI scale (10px to 36px) paired with JetBrains Mono.</p>
        </article>

        <article className="inf-inside-card tq-card">
          <div className="inf-inside-art is-spacing">
            <div className="inf-art-bars">
              <span className="inf-dim-top">4px</span>
              <div className="inf-sp-stack"><i /><i /><i /></div>
              <span className="inf-dim-left">8px</span>
              <span className="inf-dim-bot">64px</span>
            </div>
          </div>
          <h3>Spacing &amp; Radius</h3>
          <p>Even 2px grid steps and consistent radii keep dense screens balanced.</p>
        </article>

        <article className="inf-inside-card tq-card">
          <div className="inf-inside-art is-icons">
            <div className="inf-icon-tile"><BookOpen size={18} aria-hidden="true" /></div>
            <div className="inf-icon-tile is-active"><Heart size={18} aria-hidden="true" /></div>
            <div className="inf-icon-tile"><Maximize2 size={18} aria-hidden="true" /></div>
          </div>
          <h3>Icons</h3>
          <p>Crisp stroke icons scaled strictly to control height (12px, 16px, 20px).</p>
        </article>

        <article className="inf-inside-card tq-card">
          <div className="inf-inside-art is-grid-sys">
            <div className="inf-grid-frame is-desk">
              <small>Desktop</small>
              <div>{Array.from({ length: 8 }).map((_, i) => <i key={i} />)}</div>
            </div>
            <div className="inf-grid-frame is-mob">
              <small>Mobile</small>
              <div>{Array.from({ length: 4 }).map((_, i) => <i key={i} />)}</div>
            </div>
          </div>
          <h3>Control grid</h3>
          <p>28px default height aligns buttons, inputs, and selects on one baseline.</p>
        </article>

        <article className="inf-inside-card tq-card">
          <div className="inf-inside-art is-shadow">
            <span className="inf-shadow-back" aria-hidden="true">Aa</span>
            <span className="inf-shadow-front">Aa</span>
          </div>
          <h3>Flat UI &amp; Elevation</h3>
          <p>Hairline borders on inline cards; elevation reserved strictly for overlays.</p>
        </article>
      </div>
    </div>
  )
}

/* ---------------- 4. STATIC SEMANTIC TOKENS PREVIEW (7 key tokens from theme.css) ---------------- */
export function VariablesTableCard() {
  return (
    <div className="inf-vars-stage is-clean">
      <div className="inf-vars-window">
        <div className="inf-vars-top is-clean">
          <span className="inf-vars-select">tokens/theme.css</span>
        </div>

        <div className="inf-vars-table">
          <div className="inf-vars-row is-real is-head">
            <span>Token</span>
            <span>Color code</span>
          </div>
          {VARIABLE_ROWS.map((r) => (
            <div key={r.name} className="inf-vars-row is-real">
              <code className="inf-vars-token">{r.name}</code>
              <span className="inf-vars-val">
                <i style={{ background: r.hex }} />
                <code>{r.hex}</code>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------------- 5. REDESIGNED EDITORIAL TYPOGRAPHY SPECIMEN ---------------- */
const MANROPE_WEIGHTS = [
  { label: 'Regular', value: 400 },
  { label: 'Medium', value: 500 },
  { label: 'SemiBold', value: 600 },
  { label: 'Bold', value: 700 },
]

export function TypographyDarkBand() {
  const [weight, setWeight] = useState(500)

  return (
    <div className="tq-type-redesign">
      <div className="inf-center-head" style={{ marginBottom: '1.75rem' }}>
        <span className="inf-pill-light">Foundations</span>
        <h2 className="inf-h2">Typography</h2>
        <p className="inf-sub">
          Two focused typefaces built for compact 28px controls, readable tables, and tabular data.
        </p>
      </div>

      <div className="tq-type-cards">
        {/* Manrope primary specimen */}
        <article className="tq-spec-card">
          <div className="tq-spec-card-head">
            <div>
              <h3>Manrope</h3>
              <span>Primary interface typeface</span>
            </div>
            <span className="tq-type-chip">Application UI</span>
          </div>

          <div className="tq-spec-hero-row">
            <span className="tq-spec-aa" style={{ fontWeight: weight }}>Aa</span>
            <div className="tq-weight-pills" role="tablist" aria-label="Manrope font weight">
              {MANROPE_WEIGHTS.map((w, idx) => (
                <button
                  key={w.value}
                  type="button"
                  role="tab"
                  aria-selected={weight === w.value}
                  tabIndex={weight === w.value ? 0 : -1}
                  className={`tq-weight-btn ${weight === w.value ? 'is-active' : ''}`}
                  style={{ fontWeight: w.value }}
                  onClick={() => setWeight(w.value)}
                  onKeyDown={(e) =>
                    handleTabKeyDown(e, MANROPE_WEIGHTS, idx, (next) => setWeight(next.value))
                  }
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tq-glyph-block" style={{ fontWeight: weight }}>
            <div>ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
            <div>abcdefghijklmnopqrstuvwxyz</div>
            <div className="tq-glyph-sym">0123456789 &nbsp; !@#$%^&amp;*()-_=+[]&#123;&#125;;:&apos;&quot;,./?</div>
          </div>

          <div className="tq-spec-card-foot">
            <code>Scale 10px to 36px</code>
            <code>14/20 in 28px controls</code>
          </div>
        </article>

        {/* JetBrains Mono companion specimen */}
        <article className="tq-spec-card is-mono">
          <div className="tq-spec-card-head">
            <div>
              <h3>JetBrains Mono</h3>
              <span>Tabular numbers &amp; code</span>
            </div>
            <span className="tq-type-chip is-muted">Mono</span>
          </div>

          <div className="tq-mono-display">04:20</div>

          <div className="tq-mono-samples">
            <div><span>Numerals</span><code>0123456789</code></div>
            <div><span>Score</span><code>92 / 100</code></div>
            <div><span>Token</span><code>--control-sm: 28px</code></div>
          </div>

          <div className="tq-spec-card-foot">
            <code>Weights 400 · 500 · 600</code>
            <code>tabular-nums</code>
          </div>
        </article>
      </div>
    </div>
  )
}

/* ---------------- 6. COMPACT COLOR SYSTEM (Brand ramp + 5 semantic swatches) ---------------- */
const SEMANTIC_CORE = [
  { name: 'Success', hex: '#16A34A', role: 'Published & passed' },
  { name: 'Warning', hex: '#DC6803', role: 'Due soon & caution' },
  { name: 'Error', hex: '#D92D20', role: 'Overdue & validation' },
  { name: 'Info', hex: '#1570EF', role: 'Auto-saved & links' },
  { name: 'Purple', hex: '#7A5AF8', role: 'Categories & charts' },
]

export function ColorSystemSheet() {
  const [copied, setCopied] = useState('')
  const brand = COLOR_SCALES[0]

  const copyHex = (hex) => {
    setCopied(hex)
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {})
    }
    setTimeout(() => setCopied((prev) => (prev === hex ? '' : prev)), 1400)
  }

  return (
    <div className="inf-color-sheet is-compact">
      <div className="inf-color-row">
        <div className="inf-color-head">
          <h3>Brand emerald</h3>
          <span className="inf-count-pill">Primary scale</span>
        </div>
        <div className="inf-swatches-strip">
          {brand.steps.map(([step, hex]) => {
            const c = getContrast(hex)
            return (
              <button
                key={step}
                type="button"
                className="inf-swatch-cell"
                onClick={() => copyHex(hex)}
                title={`Copy Brand ${step} (${hex})`}
              >
                <span className="inf-swatch-block" style={{ background: hex }}>
                  <span className={`inf-swatch-ratio ${c.darkText ? 'is-dark' : 'is-light'}`}>
                    {c.ratio}
                  </span>
                </span>
                <strong className="inf-swatch-step">{step}</strong>
                <code className="inf-swatch-hex">{copied === hex ? 'Copied' : hex}</code>
              </button>
            )
          })}
        </div>
      </div>

      <div className="inf-color-row">
        <div className="inf-color-head">
          <h3>Semantic &amp; status</h3>
          <span className="inf-count-pill">Never brand emerald</span>
        </div>
        <div className="tq-sem-strip">
          {SEMANTIC_CORE.map((st) => {
            const c = getContrast(st.hex)
            return (
              <button
                key={st.name}
                type="button"
                className="tq-sem-chip"
                onClick={() => copyHex(st.hex)}
                title={`Copy ${st.name} (${st.hex})`}
              >
                <span className="tq-sem-bar" style={{ background: st.hex }}>
                  <span className={`inf-swatch-ratio ${c.darkText ? 'is-dark' : 'is-light'}`}>
                    {c.ratio}
                  </span>
                </span>
                <div className="tq-sem-meta">
                  <strong>{st.name}</strong>
                  <code>{copied === st.hex ? 'Copied' : st.hex}</code>
                  <small>{st.role}</small>
                </div>
              </button>
            )
          })}
        </div>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${copied} to clipboard` : ''}
      </span>
    </div>
  )
}

/* ---------------- 7. SPEC-SHEET SPACING & RADIUS ---------------- */
const SPACING_TOKENS = [
  { px: 4, token: '--space-4', use: 'Tight icon-to-label gap' },
  { px: 8, token: '--space-8', use: 'Control groups & chip gap' },
  { px: 12, token: '--space-12', use: 'Compact field padding' },
  { px: 16, token: '--space-16', use: 'Default card padding', highlight: true },
  { px: 20, token: '--space-20', use: 'Drawer & modal inset' },
  { px: 24, token: '--space-24', use: 'Section sub-block gap' },
  { px: 32, token: '--space-32', use: 'Panel separation' },
  { px: 48, token: '--space-48', use: 'Compact section rhythm' },
  { px: 64, token: '--space-64', use: 'Page section spacing' },
]

const RADIUS_TOKENS = [
  { r: 4, label: '4px', token: '--radius-xs', use: 'Small tags & inline code' },
  { r: 6, label: '6px', token: '--radius-sm', use: 'XS 24px controls' },
  { r: 8, label: '8px', token: '--radius-md', use: 'Default buttons & inputs', highlight: true },
  { r: 12, label: '12px', token: '--radius-lg', use: 'Cards, menus & panels' },
  { r: 16, label: '16px', token: '--radius-xl', use: 'Modals & large containers' },
  { r: 999, label: 'Full', token: '--radius-full', use: 'Status pills & avatars' },
]

export function SpacingAndControlBand() {
  return (
    <div className="tq-sp-light">
      <div className="inf-center-head" style={{ marginBottom: '2rem' }}>
        <span className="inf-pill-light">Foundations</span>
        <h2 className="inf-h2">Spacing &amp; Radius</h2>
        <p className="inf-sub">
          An even 2px grid and restrained corner scale keep dense admin and candidate UIs crisp.
        </p>
      </div>

      <div className="tq-spec-grid">
        {/* Left: True 1:1 spacing ruler with real usage notes */}
        <div className="tq-spec-panel">
          <div className="tq-spec-panel-head">
            <h3>Spacing</h3>
            <code>4px base · 2px half-step</code>
          </div>

          <div className="tq-sr-list" role="list" aria-label="Spacing tokens">
            {SPACING_TOKENS.map((item) => (
              <div
                key={item.token}
                role="listitem"
                className={`tq-sr-row ${item.highlight ? 'is-highlight' : ''}`}
              >
                <span className="tq-sr-block-cell" aria-hidden="true">
                  <i style={{ width: `${item.px}px` }} />
                </span>
                <code className="tq-sr-token">{item.token}</code>
                <span className="tq-sr-val">{item.px}px</span>
                <span className="tq-sr-use">{item.use}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Architectural corner-arc gallery */}
        <div className="tq-spec-panel">
          <div className="tq-spec-panel-head">
            <h3>Border radius</h3>
            <code>tokens/layout.css</code>
          </div>

          <div className="tq-rc-list" role="list" aria-label="Border radius tokens">
            {RADIUS_TOKENS.map((item) => (
              <div
                key={item.token}
                role="listitem"
                className={`tq-rc-row ${item.highlight ? 'is-highlight' : ''}`}
              >
                <span className="tq-rc-preview" aria-hidden="true">
                  <i
                    className={item.r === 999 ? 'is-full' : ''}
                    style={
                      item.r === 999
                        ? undefined
                        : { borderTopLeftRadius: `${item.r * 1.4}px` }
                    }
                  />
                </span>
                <div className="tq-rc-meta">
                  <div className="tq-rc-top">
                    <strong>{item.label}</strong>
                    <code>{item.token}</code>
                  </div>
                  <span>{item.use}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- 8. DARK BAND: BASE COMPONENTS 5x2 BENTO GRID ---------------- */
export function BaseComponentsGrid({ onJumpLab }) {
  return (
    <div className="inf-dark-inner">
      <h2 className="inf-dark-h2">Base Components</h2>
      <p className="inf-dark-sub">
        50 shared building blocks rendered from real TunnelQuiz variants, tokens, and states.
      </p>

      <div className="inf-comp-grid">
        <button type="button" className="inf-comp-tile" onClick={() => onJumpLab?.('button')}>
          <div className="inf-comp-art">
            <TqButton variant="primary" size="sm" leftIcon={Sparkles}>Button</TqButton>
          </div>
          <strong>Buttons</strong>
          <span>6 variants: primary, secondary, outline, ghost, destructive, link.</span>
        </button>

        <button type="button" className="inf-comp-tile" onClick={() => onJumpLab?.('input')}>
          <div className="inf-comp-art">
            <div className="inf-mini-field">
              <small>Label</small>
              <div><Search size={11} /> Placeholder</div>
            </div>
          </div>
          <strong>Input fields</strong>
          <span>Field label, leading icons, error &amp; success feedback.</span>
        </button>

        <button type="button" className="inf-comp-tile" onClick={() => onJumpLab?.('badge')}>
          <div className="inf-comp-art">
            <TqBadge tone="success" variant="soft" size="md" icon>Published</TqBadge>
          </div>
          <strong>Badges</strong>
          <span>5 semantic tones × 3 variants with WCAG 1.4.1 icons.</span>
        </button>

        <div className="inf-comp-tile is-static">
          <div className="inf-comp-art">
            <div className="inf-mini-avatars">
              <span>AP</span><span className="is-e">TQ</span><span className="is-d">QA</span>
            </div>
          </div>
          <strong>Avatars</strong>
          <span>Initials, photos, and presence dots.</span>
        </div>

        <div className="inf-comp-tile is-static">
          <div className="inf-comp-art">
            <div className="inf-mini-crumb">
              <Home size={11} /> <ChevronRight size={10} /> <span>Tests</span> <ChevronRight size={10} /> <b>MCQ</b>
            </div>
          </div>
          <strong>Breadcrumbs</strong>
          <span>Clear orientation inside nested flows.</span>
        </div>

        <div className="inf-comp-tile is-static">
          <div className="inf-comp-art">
            <TqBadge tone="info" variant="outline" size="md" onRemove={() => {}}>Filter</TqBadge>
          </div>
          <strong>Removable tags</strong>
          <span>Dismissible filters and selected values.</span>
        </div>

        <div className="inf-comp-tile is-static">
          <div className="inf-comp-art">
            <div className="inf-mini-pages">
              <span className="is-on">1</span><span>2</span><span>3</span><small>...</small><span>12</span>
            </div>
          </div>
          <strong>Pagination</strong>
          <span>Predictable navigation for large tables.</span>
        </div>

        <div className="inf-comp-tile is-static">
          <div className="inf-comp-art">
            <div className="inf-mini-toggles">
              <span className="inf-mini-check"><Check size={10} strokeWidth={3} /></span>
              <span className="inf-mini-radio"><i /></span>
              <span className="inf-mini-switch"><i /></span>
            </div>
          </div>
          <strong>Checks &amp; toggles</strong>
          <span>Crisp binary and group selection states.</span>
        </div>

        <div className="inf-comp-tile is-static">
          <div className="inf-comp-art">
            <div className="inf-mini-tip"><span>Plain tooltip</span><i /></div>
          </div>
          <strong>Tooltips</strong>
          <span>Lightweight hints on hover or focus.</span>
        </div>

        <div className="inf-comp-tile is-more">
          <strong>...and 40+ more components</strong>
        </div>
      </div>
    </div>
  )
}

/* ---------------- 9. INFINIFY-STYLE COMPONENT MATRIX USING REAL TqButton / TqBadge / TqField ---------------- */
const COMP_TABS = [
  { id: 'button', label: 'Buttons (6 variants)' },
  { id: 'badge', label: 'Badges (5 tones)' },
  { id: 'input', label: 'Inputs & Field' },
]

const BUTTON_VARIANTS = ['primary', 'secondary', 'outline', 'ghost', 'destructive', 'link']
const BUTTON_STATES = ['default', 'hover', 'active', 'focus', 'loading', 'disabled']
const BADGE_TONES = [
  { id: 'neutral', label: 'Neutral', sample: 'Draft' },
  { id: 'info', label: 'Info', sample: 'Auto-saved' },
  { id: 'success', label: 'Success', sample: 'Published' },
  { id: 'warning', label: 'Warning', sample: 'Due soon' },
  { id: 'error', label: 'Error', sample: 'Overdue' },
]
const BADGE_VARIANTS = ['soft', 'outline', 'solid']
const INPUT_STATES = [
  { id: 'default', label: 'Default' },
  { id: 'focus', label: 'Focus' },
  { id: 'invalid', label: 'Invalid' },
  { id: 'success', label: 'Success' },
  { id: 'readonly', label: 'Read-only' },
  { id: 'disabled', label: 'Disabled' },
]

export function InfinifyComponentLab({ activeComp, onCompChange }) {
  const [internalComp, setInternalComp] = useState('button')
  const comp = activeComp || internalComp
  const setComp = onCompChange || setInternalComp

  const [sizeId, setSizeId] = useState('sm')
  const [variant, setVariant] = useState('primary')
  const [state, setState] = useState('default')
  const [showIcon, setShowIcon] = useState(true)
  const [tone, setTone] = useState('success')
  const [badgeVariant, setBadgeVariant] = useState('soft')
  const [inputVal, setInputVal] = useState('candidate@tunnelquiz.com')

  const curTone = BADGE_TONES.find((t) => t.id === tone) || BADGE_TONES[2]

  const switchComp = (next) => {
    setComp(next)
    setState('default')
  }

  const inputSize = sizeId === 'xs' ? 'sm' : sizeId === 'xl' ? 'lg' : sizeId

  return (
    <div className="inf-lab-wrap">
      <div className="inf-lab-switcher" role="tablist" aria-label="Component showcase tabs">
        {COMP_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={comp === t.id}
            className={`inf-lab-tab ${comp === t.id ? 'is-active' : ''}`}
            onClick={() => switchComp(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Live zoomed preview rendered with REAL TunnelQuiz primitives */}
      <div className="inf-zoom-stage">
        {comp === 'button' && (
          <TqButton
            variant={variant}
            size={sizeId}
            loading={state === 'loading'}
            disabled={state === 'disabled'}
            forceState={state === 'loading' ? '' : state}
            leftIcon={showIcon ? (variant === 'destructive' ? Trash2 : Sparkles) : undefined}
          >
            {state === 'loading' ? 'Saving...' : variant === 'destructive' ? 'Delete test' : 'Publish test'}
          </TqButton>
        )}

        {comp === 'badge' && (
          <div style={{ transform: 'scale(1.35)' }}>
            <TqBadge tone={tone} variant={badgeVariant} size={sizeId === 'xs' ? 'sm' : sizeId === 'sm' ? 'md' : 'lg'} icon={showIcon}>
              {curTone.sample}
            </TqBadge>
          </div>
        )}

        {comp === 'input' && (
          <div className="inf-zoom-field">
            <TqField
              label="Candidate email"
              required
              size={inputSize}
              leading={showIcon ? <Mail size={15} /> : undefined}
              forceState={state === 'success' ? '' : state}
              error={state === 'invalid' ? 'Enter a valid work email before sending the invite.' : undefined}
              success={state === 'success' ? 'Verified domain for assessment invites.' : undefined}
              description={state !== 'invalid' && state !== 'success' ? 'Matches button height on every toolbar row.' : undefined}
              inputProps={{
                type: 'email',
                value: inputVal,
                readOnly: state === 'readonly',
                disabled: state === 'disabled',
                placeholder: 'name@company.com',
                onChange: (e) => setInputVal(e.target.value),
              }}
            />
          </div>
        )}
      </div>

      <div className="inf-matrix-layout">
        <div className="inf-matrix-panel tq-card">
          <h3>
            {comp === 'button' ? 'Button variations (button.tsx)' : comp === 'badge' ? 'Badge tones & variants (badge.tsx)' : 'Field & Input states (field.tsx / input.tsx)'}
          </h3>
          <p>
            Rendered with the exact TunnelQuiz tokens, variants, and states. Click any cell to inspect live above.
          </p>

          {comp === 'button' && (
            <div className="inf-matrix-scroll">
              <table className="inf-matrix-table">
                <thead>
                  <tr>
                    <th />
                    {BUTTON_VARIANTS.map((v) => <th key={v}>{v}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {BUTTON_STATES.map((st) => (
                    <tr key={st}>
                      <td className="inf-row-lbl">{st}</td>
                      {BUTTON_VARIANTS.map((v) => {
                        const active = variant === v && state === st
                        return (
                          <td key={`${v}-${st}`}>
                            <TqButton
                              variant={v}
                              size="sm"
                              loading={st === 'loading'}
                              disabled={st === 'disabled'}
                              forceState={st === 'loading' ? '' : st}
                              className={active ? 'is-cell-selected' : ''}
                              onClick={() => { setVariant(v); setState(st) }}
                            >
                              Label
                            </TqButton>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {comp === 'badge' && (
            <div className="inf-matrix-scroll">
              <table className="inf-matrix-table">
                <thead>
                  <tr>
                    <th />
                    {BADGE_VARIANTS.map((bv) => <th key={bv}>{bv}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {BADGE_TONES.map((t) => (
                    <tr key={t.id}>
                      <td className="inf-row-lbl">{t.label}</td>
                      {BADGE_VARIANTS.map((bv) => (
                        <td key={`${t.id}-${bv}`}>
                          <button
                            type="button"
                            className={`inf-badge-cell ${tone === t.id && badgeVariant === bv ? 'is-cell-selected' : ''}`}
                            onClick={() => { setTone(t.id); setBadgeVariant(bv) }}
                          >
                            <TqBadge tone={t.id} variant={bv} size="md" icon={showIcon}>
                              {t.sample}
                            </TqBadge>
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {comp === 'input' && (
            <div className="inf-input-matrix">
              {INPUT_STATES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className={`inf-input-row-btn ${state === st.id ? 'is-cell-selected' : ''}`}
                  onClick={() => setState(st.id)}
                >
                  <span className="inf-row-lbl">{st.label}</span>
                  <div className="inf-input-row-preview">
                    <TqField
                      size="sm"
                      leading={<Mail size={14} />}
                      forceState={st.id === 'success' ? '' : st.id}
                      error={st.id === 'invalid' ? 'Required email address.' : undefined}
                      success={st.id === 'success' ? 'Valid format.' : undefined}
                      inputProps={{
                        type: 'text',
                        readOnly: true,
                        disabled: st.id === 'disabled',
                        value: st.id === 'default' ? '' : 'candidate@tunnelquiz.com',
                        placeholder: 'name@company.com',
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <aside className="inf-props-panel" aria-label="Interactive component properties panel">
          <div className="inf-props-head">
            <strong>{comp === 'button' ? 'Button' : comp === 'badge' ? 'Badge' : 'Input'}</strong>
            <span>code/components/ui/{comp === 'button' ? 'button' : comp === 'badge' ? 'badge' : 'input'}.tsx</span>
          </div>

          <div className="inf-prop-row">
            <label htmlFor="prop-size">Size</label>
            <select id="prop-size" value={sizeId} onChange={(e) => setSizeId(e.target.value)}>
              {CONTROL_SCALES.map((s) => (
                <option key={s.id} value={s.id}>{s.label} ({s.height}px)</option>
              ))}
            </select>
          </div>

          {comp === 'button' && (
            <>
              <div className="inf-prop-row">
                <label htmlFor="prop-variant">Variant</label>
                <select id="prop-variant" value={variant} onChange={(e) => setVariant(e.target.value)}>
                  {BUTTON_VARIANTS.map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <div className="inf-prop-row">
                <label htmlFor="prop-state">State</label>
                <select id="prop-state" value={state} onChange={(e) => setState(e.target.value)}>
                  {BUTTON_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </>
          )}

          {comp === 'badge' && (
            <>
              <div className="inf-prop-row">
                <label htmlFor="prop-tone">Tone</label>
                <select id="prop-tone" value={tone} onChange={(e) => setTone(e.target.value)}>
                  {BADGE_TONES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
                </select>
              </div>
              <div className="inf-prop-row">
                <label htmlFor="prop-style">Variant</label>
                <select id="prop-style" value={badgeVariant} onChange={(e) => setBadgeVariant(e.target.value)}>
                  {BADGE_VARIANTS.map((bv) => <option key={bv} value={bv}>{bv}</option>)}
                </select>
              </div>
            </>
          )}

          {comp === 'input' && (
            <div className="inf-prop-row">
              <label htmlFor="prop-in-state">State</label>
              <select id="prop-in-state" value={state} onChange={(e) => setState(e.target.value)}>
                {INPUT_STATES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          )}

          <div className="inf-prop-row is-toggle">
            <span>Show icon</span>
            <button
              type="button"
              role="switch"
              aria-checked={showIcon}
              className={`inf-figma-switch ${showIcon ? 'is-on' : ''}`}
              onClick={() => setShowIcon((v) => !v)}
            >
              <i />
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}

/* ---------------- 10. REAL 87-COMPONENT DIRECTORY EXPLORER ---------------- */
const DIR_FILTERS = [
  { id: 'All', count: 87 },
  { id: 'Base', count: 50 },
  { id: 'Application', count: 18 },
  { id: 'Candidate', count: 19 },
]

export function ComponentDirectoryExplorer() {
  const [group, setGroup] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_COMPONENTS.filter((c) => {
      if (group !== 'All' && c.group !== group) return false
      if (!q) return true
      return c.slug.includes(q) || c.label.includes(q) || c.group.toLowerCase().includes(q)
    })
  }, [group, query])

  return (
    <div className="inf-dir-wrap tq-card">
      <div className="inf-dir-bar">
        <div className="inf-dir-tabs" role="tablist" aria-label="Filter component group">
          {DIR_FILTERS.map((f) => (
            <TqButton
              key={f.id}
              variant={group === f.id ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setGroup(f.id)}
            >
              {f.id} ({f.count})
            </TqButton>
          ))}
        </div>

        <div className="inf-dir-search">
          <TqField
            size="sm"
            leading={<Search size={14} />}
            trailing={
              query ? (
                <button
                  type="button"
                  className="inf-clear-btn"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <X size={13} />
                </button>
              ) : null
            }
            inputProps={{
              type: 'search',
              value: query,
              placeholder: 'Search 87 components...',
              onChange: (e) => setQuery(e.target.value),
            }}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <TqEmptyState
          title="No matching components"
          description={`Nothing in ${group === 'All' ? 'the system' : group} matched "${query}".`}
          action={
            <TqButton variant="outline" size="sm" onClick={() => { setQuery(''); setGroup('All') }}>
              Reset filters
            </TqButton>
          }
        />
      ) : (
        <div className="inf-dir-grid">
          {filtered.map((item) => (
            <div key={`${item.group}-${item.slug}`} className="inf-dir-item">
              <span className="inf-dir-name">{item.label}</span>
              <TqBadge
                tone={item.group === 'Candidate' ? 'info' : item.group === 'Application' ? 'warning' : 'neutral'}
                variant="soft"
                size="sm"
              >
                {item.group}
              </TqBadge>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
