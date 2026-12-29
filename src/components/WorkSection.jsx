import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { categories, projects } from '../data/portfolioData'
import { asset } from '../utils/asset'

export default function WorkSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [viewMode, setViewMode] = useState('grid')

  const counts = useMemo(() => {
    const map = { All: projects.length }
    for (const cat of categories) {
      if (cat !== 'All') {
        map[cat] = projects.filter((p) => p.category === cat).length
      }
    }
    return map
  }, [])

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects
    return projects.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  const featured = viewMode === 'grid' ? filtered.find((p) => p.fullCaseStudy) : null
  const gridRest = featured ? filtered.filter((p) => p.id !== featured.id) : filtered

  return (
    <section id="work" className="section work-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Selected work · 2024–2026</span>
            <h2 className="section-title">Featured projects</h2>
          </div>

          <div className="view-toggle" role="group" aria-label="Switch layout view">
            <button
              type="button"
              className={`toggle-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
            >
              <LayoutGrid size={14} aria-hidden="true" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              className={`toggle-btn ${viewMode === 'index' ? 'is-active' : ''}`}
              onClick={() => setViewMode('index')}
              aria-pressed={viewMode === 'index'}
            >
              <List size={14} aria-hidden="true" />
              <span>Index</span>
            </button>
          </div>
        </div>

        <div className="work-controls">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by discipline">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <span className="filter-count">{counts[category]}</span>
              </button>
            ))}
          </div>
          <span className="work-count">
            {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        {viewMode === 'grid' ? (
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
                      src={asset('/projects/tunnelquiz/tq-official-icon.png')}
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
                      {project.coverImage ? (
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="project-cover-img"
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

                    <div className="project-meta">
                      <div className="project-meta-text">
                        <div className="project-heading">
                          <span className="project-index">{project.index}</span>
                          <h3 className="project-title">{project.title}</h3>
                        </div>
                        <p className="project-subtitle">{project.subtitle}</p>
                      </div>

                      <div className="project-action">
                        <span className="project-category">{project.category}</span>
                        <span className="project-arrow-btn" aria-hidden="true">
                          <ArrowUpRight size={15} />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="projects-index" role="table" aria-label="Projects index">
            <div className="index-row is-head" role="row">
              <span>No.</span>
              <span>Project</span>
              <span className="index-category">Discipline</span>
              <span className="index-client">Client</span>
              <span>Year</span>
              <span />
            </div>
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                className="index-row"
                onClick={() => onSelectProject(project)}
              >
                <span className="index-num">{project.index}</span>
                <span className="index-title">
                  {project.title}
                  <span className="index-sub">{project.subtitle}</span>
                </span>
                <span className="index-cell index-category">{project.category}</span>
                <span className="index-cell index-client">{project.client}</span>
                <span className="index-cell index-year">{project.year}</span>
                <span className="project-arrow-btn is-sm" aria-hidden="true">
                  <ArrowUpRight size={14} />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
