import { asset } from '../utils/asset'

/**
 * Single source of truth for your portfolio content.
 * Edit names, links, showreel media, and project entries right here.
 */

export const siteMeta = {
  brand: 'Aryan Prajapati',
  monogram: 'AP',
  tagline: 'Product Designer · UX Analyst · AI Prototyper',
  availability: 'Open to full-time roles',
  location: 'Anand, IN',
  timeZone: 'Asia/Kolkata',
  email: 'aryanprajapati5505@gmail.com',
  phone: '+91 81283 51878',
  resumeUrl: asset('/Aryan-Prajapati-Resume.pdf'),
  resumeFileName: 'Aryan-Prajapati-Resume.pdf',
  heroKicker: 'Product Designer · Working Prototypes with AI',
  heroDescription:
    'One year of experience across design disciplines, crafting clear digital experiences and building working prototypes with AI.',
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
      'With one year of experience across design disciplines, I combine UX analysis with hands-on visual craft so digital products feel clear and approachable on the very first visit.',
      'Instead of stopping at static screens, I pair PostHog insights with AI prototyping tools like Claude Code, Onlook, and Figma Make to validate real interactions, edge cases, and responsive flows before engineering handoff.',
    ],
    portraitImage: '',
    portraitCaption: 'Drop your portrait into public/ and set portraitImage in portfolioData.js',
    experience: [
      {
        period: 'Jun 2026 - Present',
        role: 'Product Designer',
        place: 'CodeWinglet Pvt. Ltd.',
        note: 'TunnelQuiz: AI-powered assessment platform across Admin & Candidate flows.',
      },
      {
        period: 'Jan 2026 - Jun 2026',
        role: 'Intern UI/UX Designer',
        place: 'CodeWinglet Pvt. Ltd.',
        note: 'CRM Platform: Invoice lifecycle workflows & reusable Figma design system.',
      },
      {
        period: 'Jun 2025 - Jul 2025',
        role: 'Intern UI/UX Designer',
        place: 'Zidio Development',
        note: 'Online learning platform designed in Figma with interactive prototypes.',
      },
      {
        period: 'May 2025 - Jun 2025',
        role: 'Intern UI/UX Designer',
        place: 'ShadowFox',
        note: 'CSK fan website concept covering fixtures, squad, media, and shop.',
      },
    ],
    education: {
      degree: 'B.Tech, Computer Science & Design (CSD)',
      school: 'GCET, Anand',
      meta: '2022 - 2026 · CGPA 9.11',
    },
    recognition: [
      'Figma & Semantic Token Systems',
      'Claude Code, Onlook & Figma Make',
      'PostHog Funnel & Session Analysis',
      'Interactive HTML Prototypes',
    ],
  },
  domains: [
    'Product Design',
    'UX Analysis',
    'UI Design',
    'Design Systems',
    'Prototyping',
    'Visual Craft',
  ],
  clients: [
    'Product Design',
    'UX Analysis',
    'UI Design',
    'Design Systems',
    'Prototyping',
    'Visual Craft',
  ],
  socials: [
    { label: 'LinkedIn', handle: 'in/aryanprajapati5505', href: 'https://www.linkedin.com/in/aryanprajapati5505' },
    { label: 'Instagram', handle: '@_aryan_5505', href: 'https://www.instagram.com/_aryan_5505' },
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
    coverImage: asset('/projects/tunnelquiz/tq-dashboard.webp'),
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
      'Redesigning TunnelQuiz, an AI-proctored online assessment platform, for clarity, speed, and trust across admin workflows, analytics, mobile journeys, and three AI test-type UIs.',
    challenge:
      'The initial version of TunnelQuiz was shipped rapidly with AI-assisted coding, leaving inconsistent UI patterns, visual clutter, and multi-click flows (especially in the Grading Queue) that slowed down everyday tasks.',
    approach:
      'Paired PostHog analytics with Claude to find real friction points, stripped redundant UI chrome, built interactive HTML prototypes with Claude Code, Claude Design, Onlook, and Figma Make, and stress-tested extreme edge cases.',
    outcome:
      'Delivered one cohesive emerald-and-white design system spanning 5 rebuilt admin flows, 3 analytics dashboards, 3 AI test-type UIs, and a 15-step responsive mobile candidate flow.',
  },
  {
    id: 'tunnelquiz-ds',
    index: '02',
    title: 'TunnelQuiz Design System',
    subtitle: 'Part 2: Compact token and component system uniting admin SaaS and candidate flows',
    category: 'Product Design',
    year: '2026',
    client: 'Codewinglet · TunnelQuiz',
    role: 'Design System Developer · Product Designer',
    duration: 'Part 2 · The System',
    aspect: 'wide',
    fullCaseStudy: true,
    coverImage: asset('/projects/tunnelquiz/tq-ds-foundations.webp'),
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(145deg, #004d3c 0%, #007e65 56%, #2fbf94 100%)',
      ink: '#F7FBF9',
      accent: '#D1E8E3',
      tag: 'DESIGN SYSTEM',
    },
    deliverables: [
      '21 Foundation Guides',
      '50 Base Components',
      '18 Application Components',
      '19 Candidate-Side Components',
      'Pip Mascot (12 Moods)',
    ],
    summary:
      'A unified light-mode design system for TunnelQuiz that brings consistency, semantic color discipline, and reusable components across both admin and candidate experiences.',
    challenge:
      'Rapidly shipped screens lacked visual consistency, a structured color system, and reusable components, slowing down everyday development.',
    approach:
      'Built a compact 28px-default system separating brand emerald from semantic status tokens, with a dedicated Candidate-side group featuring Pip.',
    outcome:
      'Delivered one cohesive UI language across admin and candidate surfaces with 21 foundation guides and 87 documented component directories.',
  },
  {
    id: 'zidio-learning',
    index: '03',
    title: 'Zidio Learning',
    subtitle: 'End-to-end ed-tech platform design with 15 web screens & 45 reusable UI components',
    category: 'Product Design',
    year: '2025',
    client: 'Zidio Internship',
    role: 'UI/UX Design Intern',
    duration: 'Full-Screen Case Study',
    aspect: 'wide',
    fullCaseStudy: true,
    coverImage: asset('/projects/zidio/zidio-cover.webp'),
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(145deg, #4c1d95 0%, #6319c7 52%, #9333ea 100%)',
      ink: '#FAF5FF',
      accent: '#E9D5FF',
      tag: 'ED-TECH · UI/UX',
    },
    deliverables: [
      '15 Full Web Screens',
      '45 UI Component Exports',
      'Course & Lecture Flows',
      'Instructor Directory',
      'Learner Dashboard & Auth',
      'Typography & Color System',
    ],
    summary:
      'Designed a complete online learning platform during the Zidio Internship, covering landing, course catalog, enrollment details, video classrooms, instructor onboarding, learner dashboards, and empty states.',
    challenge:
      'Create an approachable, consistent web learning experience covering multiple user flows while keeping screens uncluttered and easy to scan.',
    approach:
      'Established a violet-and-lavender hierarchy paired with reusable headers, footers, course cards, instructor cards, filter fields, and form inputs.',
    outcome:
      'Delivered 15 cohesive web screens backed by 45 exported UI components and a complete typography scale.',
  },
  {
    id: 'csk-fansite',
    index: '04',
    title: 'CSK Fan Site',
    subtitle: 'IPL 2025 franchise hub with 11 desktop screens, match scorecards & player profiles',
    category: 'Product Design',
    year: '2025',
    client: 'Self-Initiated Concept',
    role: 'UI/UX Designer',
    duration: 'Full-Screen Case Study',
    aspect: 'wide',
    fullCaseStudy: true,
    coverImage: asset('/projects/csk/csk-cover.webp'),
    videoUrl: '',
    palette: {
      bg: 'linear-gradient(145deg, #002657 0%, #003980 52%, #0066b3 100%)',
      ink: '#FFFBEA',
      accent: '#FFCB05',
      tag: 'SPORTS · WEB CONCEPT',
    },
    deliverables: [
      'Home Landing Flow',
      'Match Center (14 Fixtures)',
      'Innings Scorecard UI',
      '24-Player Team Directory',
      'Dhoni & Jadeja Profiles',
      'News, Gallery, CSK TV & Shop',
    ],
    summary:
      'A desktop web concept for Chennai Super Kings fans during IPL 2025, uniting live fixtures, innings scorecards, a 24-player squad directory, lion-crested player profiles, editorial news, media hubs, and official merchandise.',
    challenge:
      'Sports franchise sites juggle high-chroma team branding, sponsor graphics, dense match statistics, rich photography, and merchandise inside one product without burying key matchday essentials.',
    approach:
      'Structured 11 desktop screens under a persistent 7-link yellow masthead, balancing Super Yellow and royal-blue color bands with open white surfaces for scorecards, jerseys, and reading flows.',
    outcome:
      'Delivered a cohesive 11-screen IPL 2025 fan experience alongside an honest self-audit flagging real QA, contrast, and responsive improvements for v2.',
  },
]

export const capabilities = [
  {
    number: '01',
    icon: 'layout',
    title: 'Product & UX Design',
    description:
      'Turning complex workflows into clear web and mobile interfaces, covering information architecture, wireframes, and real edge cases.',
    tags: ['User Flows', 'Wireframing', 'Web & Mobile UI', 'Edge Cases'],
  },
  {
    number: '02',
    icon: 'sparkles',
    title: 'AI-Powered Prototyping',
    description:
      'Building clickable HTML prototypes alongside design so teams can test real interactions and layouts before handoff.',
    tags: ['Claude Design', 'Claude Code', 'Onlook', 'Figma'],
  },
  {
    number: '03',
    icon: 'layers',
    title: 'Design Systems',
    description:
      'Creating reusable component libraries with variants, semantic color tokens, type scales, and WCAG-checked contrast.',
    tags: ['Semantic Tokens', 'Figma Variants', 'shadcn/ui', 'Accessibility'],
  },
  {
    number: '04',
    icon: 'chart',
    title: 'UX Research & Analytics',
    description:
      'Running competitive analysis, usability audits, and PostHog funnel reviews to find friction and prioritize practical fixes.',
    tags: ['PostHog', 'Competitive Analysis', 'Usability Audits', 'Journey Mapping'],
  },
]
