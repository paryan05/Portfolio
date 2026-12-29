import { MapPin } from 'lucide-react'
import { siteMeta } from '../data/portfolioData'

export default function AboutSection() {
  const { about, domains, monogram } = siteMeta

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="profile-card">
            {about.portraitImage ? (
              <img
                src={about.portraitImage}
                alt={siteMeta.brand}
                className="profile-img"
              />
            ) : (
              <>
                <div className="profile-top">
                  <span className="profile-badge">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{siteMeta.availability}</span>
                  </span>
                  <span className="profile-loc">
                    <MapPin size={12} aria-hidden="true" />
                    <span>{siteMeta.location}</span>
                  </span>
                </div>

                <div className="profile-monogram-wrap" aria-hidden="true">
                  <span className="profile-monogram">{monogram}</span>
                </div>

                <div className="profile-foot">
                  <div className="profile-meta-row">
                    <div>
                      <span className="pm-val">4+ yrs</span>
                      <span className="pm-lbl">Experience</span>
                    </div>
                    <div>
                      <span className="pm-val">SaaS &amp; AI</span>
                      <span className="pm-lbl">Focus</span>
                    </div>
                  </div>
                  <p className="profile-stack">
                    Figma · Claude Code · Onlook · PostHog · React
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="about-content">
            <span className="section-eyebrow">{about.eyebrow}</span>
            <h2 className="about-headline">{about.headline}</h2>
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="about-copy">
                {paragraph}
              </p>
            ))}

            <div className="about-lists">
              <div>
                <h3 className="about-subhead">Experience</h3>
                <ul className="experience-list">
                  {about.experience.map((item) => (
                    <li key={item.period} className="experience-item">
                      <span className="exp-period">{item.period}</span>
                      <span className="exp-role">{item.role}</span>
                      <span className="exp-place">{item.place}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="about-subhead">Tools &amp; Focus</h3>
                <ul className="tooling-list">
                  {about.recognition.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="domains-strip">
          <span className="domains-label">Core domains</span>
          <div className="domains-grid">
            {domains.map((domain) => (
              <span key={domain} className="domain-item">
                {domain}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
