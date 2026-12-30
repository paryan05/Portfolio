import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import './CaseStudyShared.css'

/**
 * Accessible full-screen image lightbox with:
 * - focus trap (Tab / Shift+Tab stays inside dialog)
 * - focus restoration to the element that opened it
 * - Escape to close
 * - optional ArrowLeft / ArrowRight stepping when multiple items are supplied
 */
export default function CaseStudyLightbox({
  src,
  caption,
  items = null,
  activeIndex = -1,
  onClose,
  onNavigate = null,
}) {
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)
  const restoreRef = useRef(null)

  const hasGallery = Array.isArray(items) && items.length > 1 && activeIndex >= 0 && onNavigate

  useEffect(() => {
    restoreRef.current = document.activeElement
    closeBtnRef.current?.focus({ preventScroll: true })
    return () => {
      const el = restoreRef.current
      if (el && typeof el.focus === 'function' && document.contains(el)) {
        el.focus({ preventScroll: true })
      }
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
        return
      }
      if (hasGallery && e.key === 'ArrowRight') {
        e.preventDefault()
        onNavigate((activeIndex + 1) % items.length)
        return
      }
      if (hasGallery && e.key === 'ArrowLeft') {
        e.preventDefault()
        onNavigate((activeIndex - 1 + items.length) % items.length)
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        )
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [activeIndex, hasGallery, items, onClose, onNavigate])

  if (!src) return null

  return (
    <div
      ref={dialogRef}
      className="cs-lightbox-dialog"
      role="dialog"
      aria-modal="true"
      aria-label={caption || 'Image preview'}
      onClick={onClose}
    >
      <div className="cs-lightbox-top" onClick={(e) => e.stopPropagation()}>
        {hasGallery && (
          <span className="cs-lightbox-count" aria-live="polite">
            {activeIndex + 1} / {items.length}
          </span>
        )}
        <button
          ref={closeBtnRef}
          type="button"
          className="cs-lightbox-close"
          onClick={onClose}
          aria-label="Close image preview"
        >
          <X size={16} />
          <span>Close</span>
        </button>
      </div>

      {hasGallery && (
        <button
          type="button"
          className="cs-lightbox-nav is-prev"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((activeIndex - 1 + items.length) % items.length)
          }}
          aria-label="Previous image"
        >
          <ChevronLeft size={20} />
        </button>
      )}

      <img src={src} alt={caption || ''} onClick={(e) => e.stopPropagation()} />
      {caption && <p>{caption}</p>}

      {hasGallery && (
        <button
          type="button"
          className="cs-lightbox-nav is-next"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((activeIndex + 1) % items.length)
          }}
          aria-label="Next image"
        >
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  )
}
