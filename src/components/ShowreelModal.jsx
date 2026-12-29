import { useEffect } from 'react'
import { Film, X } from 'lucide-react'
import { siteMeta } from '../data/portfolioData'

export default function ShowreelModal({ isOpen, onClose }) {
  const { showreel } = siteMeta

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showreel-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-topbar">
          <span id="showreel-modal-title" className="mono" style={{ color: 'var(--ink-muted)' }}>
            {showreel.label} · {showreel.resolution} · {showreel.duration}
          </span>
          <button type="button" className="modal-close" onClick={onClose}>
            <span>Close</span>
            <X size={14} />
          </button>
        </div>

        <div className="modal-body">
          <div className="reel-modal-stage">
            {showreel.videoSrc ? (
              <video
                src={showreel.videoSrc}
                poster={showreel.posterImage || undefined}
                controls
                autoPlay
                playsInline
              />
            ) : showreel.embedUrl ? (
              <iframe
                src={showreel.embedUrl}
                title={showreel.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="reel-placeholder-note">
                <Film size={32} strokeWidth={1.35} style={{ margin: '0 auto', opacity: 0.8 }} />
                <h3>{showreel.title}</h3>
                <p>
                  Ready for your reel. Drop your exported file at <code>public/reel.mp4</code> and
                  set <code>videoSrc: &apos;/reel.mp4&apos;</code> in{' '}
                  <code>src/data/portfolioData.js</code> (or add a Vimeo/YouTube{' '}
                  <code>embedUrl</code>).
                </p>
              </div>
            )}
          </div>

          <div className="chapter-list">
            {showreel.chapters.map((chapter) => (
              <div key={chapter.time} className="chapter-item">
                <span className="chapter-time mono">{chapter.time}</span>
                <span className="chapter-label">{chapter.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
