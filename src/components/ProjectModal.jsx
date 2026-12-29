import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

export default function ProjectModal({ project, onClose, onNavigate }) {
  useEffect(() => {
    if (!project) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNavigate(1)
      if (event.key === 'ArrowLeft') onNavigate(-1)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose, onNavigate])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-topbar">
          <span className="mono" style={{ color: 'var(--ink-muted)' }}>
            Case Study {project.index} · {project.category}
          </span>
          <button type="button" className="modal-close" onClick={onClose}>
            <span>Close</span>
            <X size={14} />
          </button>
        </div>

        <div className="modal-body">
          <span className="mono" style={{ color: 'var(--accent)' }}>
            {project.palette.tag}
          </span>
          <h2 id="project-modal-title" className="modal-project-title">
            {project.title}
          </h2>
          <p className="modal-subtitle">{project.summary}</p>

          <div className="modal-facts">
            <div>
              <span className="fact-label mono">Client</span>
              <span className="fact-value">{project.client}</span>
            </div>
            <div>
              <span className="fact-label mono">Role</span>
              <span className="fact-value">{project.role}</span>
            </div>
            <div>
              <span className="fact-label mono">Format</span>
              <span className="fact-value">{project.duration}</span>
            </div>
            <div>
              <span className="fact-label mono">Year</span>
              <span className="fact-value">{project.year}</span>
            </div>
          </div>

          <div className="modal-hero-visual">
            {project.videoUrl ? (
              <video src={project.videoUrl} controls playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : project.coverImage ? (
              <img src={project.coverImage} alt={project.title} className="project-cover-img" />
            ) : (
              <div
                className="project-poster"
                style={{
                  background: project.palette.bg,
                  color: project.palette.ink,
                }}
              >
                <span className="project-poster-frame" aria-hidden="true" />
                <div className="project-poster-top mono">
                  <span>{project.client}</span>
                  <span>{project.duration}</span>
                </div>
                <span className="project-poster-title" style={{ fontSize: 'clamp(2.6rem, 6vw, 4.8rem)' }}>
                  {project.title}
                </span>
              </div>
            )}
          </div>

          <div className="modal-narrative">
            <div className="narrative-block">
              <h4 className="mono">01 / The Brief</h4>
              <p>{project.challenge}</p>
            </div>
            <div className="narrative-block">
              <h4 className="mono">02 / Approach</h4>
              <p>{project.approach}</p>
            </div>
            <div className="narrative-block">
              <h4 className="mono">03 / Outcome</h4>
              <p>{project.outcome}</p>
            </div>
          </div>

          <div style={{ marginBottom: '1.8rem' }}>
            <span className="mono" style={{ display: 'block', color: 'var(--ink-muted)', marginBottom: '0.65rem' }}>
              Deliverables
            </span>
            <div className="tag-row">
              {project.deliverables.map((item) => (
                <span key={item} className="tag-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-footer-nav">
            <button type="button" className="modal-nav-btn" onClick={() => onNavigate(-1)}>
              <ArrowLeft size={15} />
              <span>Previous Project</span>
            </button>
            <button type="button" className="modal-nav-btn" onClick={() => onNavigate(1)}>
              <span>Next Project</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
