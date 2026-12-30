import { Download, MapPin } from 'lucide-react'
import { siteMeta } from '../data/portfolioData'
import { asset } from '../utils/asset'

const CORE_TOOL_ICONS = [
  { name: 'Figma', src: '/icons/figma.svg' },
  { name: 'Claude', src: '/icons/claude.svg' },
  { name: 'Onlook', src: '/icons/onlook.svg' },
  { name: 'PostHog', src: '/icons/posthog.svg' },
]

export default function AboutSection() {
  const { about } = siteMeta

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          {about.portraitImage ? (
            <div className="profile-card">
              <img
                src={about.portraitImage}
                alt={siteMeta.brand}
                className="profile-img"
              />
            </div>
          ) : (
            <aside className="about-card" aria-label="Designer profile card">
              <div className="about-card-head">
                <div className="about-card-id">
                  <img
                    src={asset('/aryan-avatar.jpg')}
                    alt={siteMeta.brand}
                    className="about-card-avatar"
                  />
                  <div>
                    <strong className="about-card-name">{siteMeta.brand}</strong>
                    <span className="about-card-role">Product Designer</span>
                  </div>
                </div>
                <span className="about-card-loc">
                  <MapPin size={12} aria-hidden="true" />
                  <span>{siteMeta.location}</span>
                </span>
              </div>

              <div className="about-card-metrics">
                <div>
                  <strong>1 yr</strong>
                  <span>Design experience</span>
                </div>
                <div>
                  <strong>9.11</strong>
                  <span>CGPA · B.Tech CSD</span>
                </div>
              </div>

              {about.education && (
                <div className="about-card-edu">
                  <span className="about-card-lbl">Education</span>
                  <strong>{about.education.school}</strong>
                  <p>{about.education.degree} · 2022 to 2026</p>
                </div>
              )}

              <div className="about-card-tools">
                <span className="about-card-lbl">Daily stack</span>
                <div className="about-tool-row">
                  {CORE_TOOL_ICONS.map((tool) => (
                    <span key={tool.name} className="about-tool-chip">
                      <img src={asset(tool.src)} alt="" aria-hidden="true" />
                      <span>{tool.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="about-card-foot">
                <span className="about-card-status">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{siteMeta.availability}</span>
                </span>
              </div>
            </aside>
          )}

          <div className="about-content">
            <span className="section-eyebrow">{about.eyebrow}</span>
            <h2 className="about-headline">{about.headline}</h2>
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="about-copy">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Full-width spacious Experience ledger */}
        <div className="experience-band">
          <div className="experience-band-head">
            <h3 className="about-subhead" style={{ margin: 0 }}>Experience</h3>
            <a
              href={siteMeta.resumeUrl}
              download={siteMeta.resumeFileName}
              className="resume-download-btn"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download resume</span>
            </a>
          </div>

          <ul className="experience-ledger">
            {about.experience.map((item, idx) => (
              <li key={`${item.period}-${item.place}`} className="experience-row">
                <div className="exp-row-period">
                  {idx === 0 && <span className="status-dot" aria-hidden="true" />}
                  <span>{item.period}</span>
                </div>
                <div className="exp-row-main">
                  <div className="exp-row-title">
                    <span className="exp-role">{item.role}</span>
                    <span className="exp-sep" aria-hidden="true">·</span>
                    <span className="exp-place">{item.place}</span>
                  </div>
                  {item.note && <p className="exp-note">{item.note}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
