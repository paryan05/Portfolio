# Portfolio

A light, clean, editorial creative portfolio built with React and Vite—tailored for designers, creative directors, and video editors.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customizing Content

All text, links, client names, showreel settings, and project case studies live in one file:

- `src/data/portfolioData.js`

### Adding Your Showreel & Media

Place images and video exports in `public/`:

- **Showreel video**: save as `public/reel.mp4` and set `siteMeta.showreel.videoSrc = '/reel.mp4'` (or paste a Vimeo/YouTube embed URL in `embedUrl`).
- **Portrait photo**: save as `public/portrait.jpg` and set `siteMeta.about.portraitImage = '/portrait.jpg'`.
- **Project covers & clips**: add `coverImage: '/projects/name.jpg'` and/or `videoUrl: '/projects/name.mp4'` on any item in `projects`.

## Design Notes

- Typography: `Instrument Serif`, `Inter`, and `IBM Plex Mono` (loaded from Google Fonts in `index.html`).
- Palette & spacing tokens: edit CSS variables at the top of `src/index.css`.
- Responsive layout with Grid / Index view toggle, category filters, keyboard-accessible case study modals (`Esc`, `←`, `→`), showreel lightbox, one-click email copy, and a client-side inquiry form with mailto handoff.
