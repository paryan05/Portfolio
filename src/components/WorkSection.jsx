import { ArrowRight } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { asset } from '../utils/asset'

export default function WorkSection({ onSelectProject }) {
  const featured = projects.find((p) => p.fullCaseStudy)
  const gridRest = featured ? projects.filter((p) => p.id !== featured.id) : projects

  return (
    <section id="work" className="section work-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Selected work · 2025–2026</span>
            <h2 className="section-title">Featured projects</h2>
          </div>
        </div>

        <div className="work-grid-wrap">
          {featured && (
            <button
              type="button"
              className="featured-card"
              onClick={() => onSelectProject(featured)}
            >
              <div className="featured-media">
                <div className="featured-browser">
                  <div className="featured-browser-bar" aria-hidden="true">
                    <span className="fb-dot" />
                    <span className="fb-dot" />
                    <span className="fb-dot" />
                    <span className="fb-url">app.tunnelquiz.com/dashboard</span>
                  </div>
                  <img
                    src={featured.coverImage}
                    alt={`${featured.title} dashboard preview`}
                    className="featured-img"
                  />
                </div>
              </div>

              <div className="featured-body">
                <div className="featured-brand-row">
                  <img
                    src={asset('/projects/tunnelquiz/tq-official-icon.webp')}
                    alt=""
                    className="featured-icon"
                    aria-hidden="true"
                  />
                  <span className="featured-kicker">Full case study · {featured.year}</span>
                </div>

                <h3 className="featured-title">{featured.title}</h3>
                <p className="featured-desc">{featured.subtitle}</p>

                <div className="featured-cta">
                  <span>Read case study</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </div>
              </div>
            </button>
          )}

          {gridRest.length > 0 && (
            <div className="projects-grid">
              {gridRest.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-card"
                  onClick={() => onSelectProject(project)}
                >
                  <div className="project-visual">
                    <div className="project-visual-frame">
                      {project.coverImage ? (
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="project-cover-img"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div
                          className="project-poster"
                          style={{
                            background: project.palette.bg,
                            color: project.palette.ink,
                          }}
                        >
                          <div className="project-poster-top">
                            <span>{project.palette.tag}</span>
                            <span>{project.year}</span>
                          </div>
                          <div className="project-poster-foot">
                            <span className="project-poster-title">{project.title}</span>
                            <span className="project-poster-idx">{project.index}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="project-meta">
                    <div className="project-meta-top">
                      <span className="project-index">
                        {project.index} · {project.year}
                      </span>
                      <span className="project-tag">{project.palette.tag}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>

                    <div className="project-foot">
                      <span>Read case study</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
