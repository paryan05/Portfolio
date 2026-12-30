import { BarChart3, Layers, LayoutTemplate, Sparkles } from 'lucide-react'
import { capabilities } from '../data/portfolioData'

const ICONS = {
  layout: LayoutTemplate,
  sparkles: Sparkles,
  layers: Layers,
  chart: BarChart3,
}

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section section-tinted">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">What I do</span>
            <h2 className="section-title">Capabilities &amp; craft</h2>
          </div>
          <span className="section-aside cap-aside-desktop">Audit → Prototype → Ship</span>
          <span className="cap-aside-mobile">Swipe to explore →</span>
        </div>

        <div className="capabilities-grid">
          {capabilities.map((cap) => {
            const Icon = ICONS[cap.icon] || LayoutTemplate
            return (
              <article key={cap.number} className="capability-card">
                <div className="cap-top">
                  <span className="cap-icon-box" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="cap-num">{cap.number}</span>
                </div>

                <h3 className="cap-title">{cap.title}</h3>
                <p className="cap-desc">{cap.description}</p>

                <div className="tag-row">
                  {cap.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
