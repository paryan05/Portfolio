import { asset } from '../utils/asset'

/**
 * Single source of truth for your portfolio content.
 * Edit names, links, showreel media, and project entries right here.
 */

export const siteMeta = {
  brand: 'Aryan P.',
  monogram: 'AP',
  tagline: 'Product Designer · UX Analyst · AI Prototyper',
  availability: 'Open to full-time roles',
  location: 'Bengaluru, IN',
  timeZone: 'Asia/Kolkata',
  email: 'aryanprajapati5505@gmail.com',
  phone: '+91 00000 00000',
  heroKicker: 'Product Designer · SaaS Tools & AI Prototypes',
  heroDescription:
    'Designing clear mobile apps, SaaS workflows, and marketing sites — and shipping working HTML prototypes with AI.',
  showreel: {
    label: 'REEL / 2026',
    title: 'Selected Interface & Interaction Highlights',
    duration: '01:48',
    resolution: '4K · 24 FPS',
    videoSrc: '',
    embedUrl: '',
    posterImage: '',
    chapters: [
      { time: '00:00', label: 'TunnelQuiz Admin Redesign' },
      { time: '00:24', label: 'Analytics Suite (3 Views)' },
      { time: '00:58', label: 'AI Chat & Video Test UIs' },
      { time: '01:26', label: 'Interactive Mobile Prototype' },
    ],
  },
  about: {
    eyebrow: 'About',
    headline: 'Turning complex workflows into calm, shippable interfaces.',
    paragraphs: [
      'Over the last four years I’ve worked across mobile apps, B2B SaaS platforms, and marketing sites — combining UX analysis with hands-on visual craft so products feel obvious on the very first visit.',
      'Instead of stopping at static screens, I pair PostHog insights with AI prototyping tools like Claude Code, Onlook, and Figma Make to validate real interactions, edge cases, and responsive flows before engineering handoff.',
    ],
    portraitImage: '',
    portraitCaption: 'Drop your portrait into public/ and set portraitImage in portfolioData.js',
    experience: [
      { period: '2024 — Present', role: 'Product Designer & UX Analyst', place: 'TunnelQuiz · Codewinglet' },
      { period: '2022 — 2024', role: 'Product & UI Designer', place: 'SaaS & Mobile Products' },
      { period: '2021 — 2022', role: 'Visual & Web Designer', place: 'Independent Practice' },
    ],
    recognition: [
      'Figma & Untitled UI Token Systems',
      'Claude Code, Onlook & Figma Make',
      'PostHog Funnel & Session Analysis',
      'Responsive Web & Mobile Prototypes',
    ],
  },
  domains: [
    'B2B SaaS',
    'AI Products',
    'Assessment Tech',
    'Mobile Apps',
    'Design Systems',
    'Analytics UIs',
  ],
  clients: [
    'B2B SaaS',
    'AI Products',
    'Assessment Tech',
    'Mobile Apps',
    'Design Systems',
    'Analytics UIs',
  ],
  socials: [
    { label: 'LinkedIn', handle: 'in/aryan', href: 'https://linkedin.com' },
    { label: 'Behance', handle: 'behance.net', href: 'https://behance.net' },
    { label: 'Dribbble', handle: 'dribbble.com', href: 'https://dribbble.com' },
    { label: 'X / Twitter', handle: '@aryan', href: 'https://x.com' },
  ],
}

export const categories = [
  'All',
  'Product Design',
  'Video Editing',
  'Brand Identity',
  'Art Direction',
  'Motion Design',
]

/**
 * Each project supports an optional `coverImage` (e.g. '/projects/01.jpg')
 * and optional `videoUrl` inside the case-study drawer.
 * When empty, a bespoke CSS editorial poster card is rendered.
 */
export const projects = [
  {
    id: 'tunnelquiz',
    index: '01',
    title: 'TunnelQuiz',
    subtitle: 'Full admin redesign, analytics suite, 3 AI test UIs & mobile candidate flow',
    category: 'Product Design',
    year: '2026',
    client: 'Codewinglet · TunnelQuiz',
    role: 'Product Designer · UX Analyst',
    duration: 'Full-Screen Case Study',
    aspect: 'wide',
    fullCaseStudy: true,
    coverImage: asset('/projects/tunnelquiz/tq-dashboard.png'),
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(145deg, #023047 0%, #006a55 52%, #007e65 100%)',
      ink: '#F7FBF9',
      accent: '#C9EDE3',
      tag: 'SAAS · UX REDESIGN',
    },
    deliverables: [
      'Admin UX Audit & Flows',
      'Grading Queue Redesign',
      'Analytics Suite (3 Views)',
      'AI Chat / Video / Coding UIs',
      '15-Step Mobile Flow',
      'Brand & Token System',
    ],
    summary:
      'Redesigning TunnelQuiz — an AI-proctored online assessment platform — for clarity, speed, and trust across admin workflows, analytics, mobile journeys, and three AI test-type UIs.',
    challenge:
      'The initial version of TunnelQuiz was shipped rapidly with AI-assisted coding, leaving inconsistent UI patterns, visual clutter, and multi-click flows (especially in the Grading Queue) that slowed down everyday tasks.',
    approach:
      'Paired PostHog analytics with Claude to find real friction points, stripped redundant UI chrome, built interactive HTML prototypes with Claude Code, Claude Design, Onlook, and Figma Make, and stress-tested extreme edge cases.',
    outcome:
      'Delivered one cohesive emerald-and-white design system spanning 5 rebuilt admin flows, 3 analytics dashboards, 3 AI test-type UIs, and a 15-step responsive mobile candidate flow.',
  },
  {
    id: 'quiet-hours',
    index: '02',
    title: 'Quiet Hours',
    subtitle: 'Short-form documentary edit & sound design',
    category: 'Video Editing',
    year: '2026',
    client: 'Solstice Films',
    role: 'Lead Editor · Sound Rhythm',
    duration: '06:14 Film',
    aspect: 'wide',
    coverImage: '',
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(145deg, #252321 0%, #4b3d33 52%, #b88a68 100%)',
      ink: '#F7F4EF',
      accent: '#E2B48D',
      tag: '35MM / GRADE 04',
    },
    deliverables: ['Offline & Online Edit', 'Pacing & Sound Design', 'Color Reference', 'Social Cutdowns'],
    summary:
      'An intimate portrait of three nocturnal ceramicists shaped around ambient workshop audio, measured dissolves, and unhurried pacing.',
    challenge:
      'With over twelve hours of handheld documentary footage across three cities, the film needed a unifying emotional cadence without leaning on voiceover narration.',
    approach:
      'We anchored every transition on tactile diegetic sound—kiln hums, wheel friction, brush strokes—building a three-act arc from dusk setup through first morning light.',
    outcome:
      'Premiered across three independent film nights and reached 180K organic views during launch week with a 74% average completion rate.',
  },
  {
    id: 'kanso-monograph',
    index: '03',
    title: 'Kanso Monograph',
    subtitle: 'Editorial identity system & print lookbook',
    category: 'Brand Identity',
    year: '2026',
    client: 'Kanso Architecture',
    role: 'Creative Direction · Design',
    duration: '128-Page Edition',
    aspect: 'tall',
    coverImage: '',
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(160deg, #E6DFD3 0%, #CFC4B2 60%, #9E9281 100%)',
      ink: '#1A1816',
      accent: '#8D3F2A',
      tag: 'EDITION 02 / PRINT',
    },
    deliverables: ['Identity System', 'Typography Hierarchy', 'Print Monograph', 'Digital Archive'],
    summary:
      'A calm, architectural identity and linen-bound retrospective uniting five years of concrete, timber, and daylight studies.',
    challenge:
      'The studio’s previous branding felt overly technical and distracted from the warmth and stillness of their physical spaces.',
    approach:
      'Paired a crisp neo-grotesque grid with italic serif project plates, generous inner margins, and uncoated cotton stocks that mirror raw plaster.',
    outcome:
      'First print run of 1,500 copies sold out in six weeks and established the visual foundation for Kanso’s international press kit.',
  },
  {
    id: 'monolith-launch',
    index: '04',
    title: 'Monolith M-01',
    subtitle: 'Product launch film & kinetic title system',
    category: 'Motion Design',
    year: '2025',
    client: 'Monolith Audio',
    role: 'Motion Direction · Editing',
    duration: '01:30 Launch Film',
    aspect: 'standard',
    coverImage: '',
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(135deg, #1E2428 0%, #3E4D54 55%, #C76F48 100%)',
      ink: '#F6F3EE',
      accent: '#F0A47E',
      tag: 'MOTION / 60 FPS',
    },
    deliverables: ['Launch Film Edit', 'Kinetic Typography', '3D Title Cards', 'OOH Motion Loops'],
    summary:
      'Precision-edited launch visuals for a brushed-aluminum studio monitor, translating acoustic clarity into geometric motion.',
    challenge:
      'Technical audio hardware often defaults to dark clichés. Monolith wanted an editorial, sunlit industrial mood with crisp typographic energy.',
    approach:
      'Synchronized micro-movements to transient drum stems, letting clean typographic specs enter on exact beats and breathe over macro product frames.',
    outcome:
      'Rolled out globally across web, flagship retail screens, and keynote presentations during the product’s sold-out first drop.',
  },
  {
    id: 'atelier-verve',
    index: '05',
    title: 'Autumn Light',
    subtitle: 'Campaign art direction & lookbook series',
    category: 'Art Direction',
    year: '2025',
    client: 'Atelier Verve',
    role: 'Art Director · Designer',
    duration: 'Seasonal Campaign',
    aspect: 'standard',
    coverImage: '',
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(155deg, #DDD3C9 0%, #B89B87 58%, #6D5144 100%)',
      ink: '#1C1917',
      accent: '#F7F4EF',
      tag: 'CAMPAIGN / AW25',
    },
    deliverables: ['Visual Treatment', 'On-Set Art Direction', 'Editorial Layout', 'Teaser Reels'],
    summary:
      'A tactile autumn campaign framed around late-afternoon window shadows, film stills, and vertical motion vignettes.',
    challenge:
      'Bridge the gap between traditional luxury lookbook photography and fast-moving social formats without losing cohesion.',
    approach:
      'Designed print spreads and 9:16 teaser cuts side by side from a unified contact-sheet grid so stills and motion felt cut from the same reel.',
    outcome:
      'Increased campaign engagement by 2.4× across owned channels and secured placements in two international design journals.',
  },
  {
    id: 'kinetic-radio',
    index: '06',
    title: 'Kinetic Radio',
    subtitle: 'Music visualizer & event recap edit',
    category: 'Video Editing',
    year: '2025',
    client: 'Third Press',
    role: 'Editor · Visual Artist',
    duration: '03:42 Recap + Loops',
    aspect: 'wide',
    coverImage: '',
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(140deg, #B84A2E 0%, #863120 48%, #211C19 100%)',
      ink: '#F8F4EE',
      accent: '#F3D7B6',
      tag: 'LIVE CUT / SUPER 8',
    },
    deliverables: ['Multi-Cam Recap Edit', 'Stage Projection Loops', 'Poster Series', 'Title Package'],
    summary:
      'An energetic multi-camera recap blending crisp digital footage with scanned Super 8 bursts for an independent listening night.',
    challenge:
      'Capture the spontaneous warmth of a packed underground room while delivering a cohesive recap within 48 hours of the event.',
    approach:
      'Pre-built modular match-cut sequences and vintage frame mattes ahead of show night, enabling rapid turnaround without sacrificing craft.',
    outcome:
      'Delivered the final film in 36 hours; the following edition sold out all 600 tickets within four hours of announcement.',
  },
  {
    id: 'kora-botanics',
    index: '07',
    title: 'Kora Botanics',
    subtitle: 'Packaging direction & digital launch kit',
    category: 'Brand Identity',
    year: '2024',
    client: 'Kora Botanics',
    role: 'Lead Brand Designer',
    duration: 'Full Rebrand',
    aspect: 'tall',
    coverImage: '',
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(155deg, #D9DDD0 0%, #AAB39C 55%, #5E6853 100%)',
      ink: '#171915',
      accent: '#F7F4EF',
      tag: 'IDENTITY / PACKAGING',
    },
    deliverables: ['Packaging System', 'Label Typography', 'Art Direction Guide', 'Motion Stamps'],
    summary:
      'Botanical restraint expressed through apothecary typography, subtle embossed cartons, and slow-motion product vignettes.',
    challenge:
      'Stand out in a saturated skincare aisle using strictly minimal ink, recyclable stock, and zero loud gradients.',
    approach:
      'Created a modular typographic label system inspired by archival herbarium index cards, paired with tactile macro motion clips.',
    outcome:
      'Launched in 18 concept stores across three regions and lifted direct-to-consumer conversion by 31%.',
  },
]

export const capabilities = [
  {
    number: '01',
    icon: 'layout',
    title: 'Product & UX Design',
    description:
      'Auditing messy flows, flattening multi-click admin journeys, and designing clear web and mobile interfaces that handle real-world edge cases.',
    tags: ['UX Audits', 'User Flows', 'SaaS Dashboards', 'Mobile UI'],
  },
  {
    number: '02',
    icon: 'sparkles',
    title: 'Interactive AI Prototyping',
    description:
      'Going beyond static slides by building clickable, testable HTML and React prototypes directly with modern AI coding and design tools.',
    tags: ['Claude Code', 'Onlook', 'Figma Make', 'React & CSS'],
  },
  {
    number: '03',
    icon: 'layers',
    title: 'Design Systems & Tokens',
    description:
      'Structuring semantic color tokens, typographic scales, and accessible component libraries that keep growing product teams aligned.',
    tags: ['Token Systems', 'Untitled UI', 'Component QA', 'Contrast Audits'],
  },
  {
    number: '04',
    icon: 'chart',
    title: 'Analytics & UX Research',
    description:
      'Pairing PostHog funnel tracking with AI-assisted pattern analysis to pinpoint drop-offs, verify redesigns, and back decisions with signal.',
    tags: ['PostHog', 'Funnel Audits', 'Heuristic Review', 'UX Copy'],
  },
]
