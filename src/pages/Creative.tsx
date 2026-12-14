import { useState } from 'react'
import { creativeWorks } from '../data/profile'
type CreativeSectionProps = {
  compact?: boolean
}
export function CreativeSection({ compact = false }: CreativeSectionProps) {
  const [expandedWork, setExpandedWork] = useState<string | null>(null)
  return (
    <section
      id={compact ? 'creative' : undefined}
      className={compact ? 'scroll-section section-block creative-scroll' : 'creative-page'}
      aria-labelledby={compact ? 'home-creative-title' : 'creative-title'}
    >
      {compact ? (
        <div className="section-heading-row" data-reveal>
          <h2 id="home-creative-title" className="section-title">Creative</h2>
        </div>
      ) : (
        <div className="page-intro site-grid" data-reveal>
          <div className="page-title-block">
            <h1 id="creative-title" className="page-title">Creative</h1>
          </div>
        </div>
      )}
      <div className="artwork-gallery reveal-stagger" role="list" aria-label="Creative artwork gallery">
        {creativeWorks.map((work) => {
          const isExpanded = expandedWork === work.id
          return (
            <article className="artwork-card" key={work.id} data-reveal-item role="listitem">
              <div className="artwork-card-media">
                <img src={work.image} alt={work.alt} width={work.width} height={work.height} />
              </div>
              <div className="artwork-card-copy">
                <div className="artwork-card-heading">
                  <span className="artwork-number">{work.index}</span>
                  <h3>{work.title}</h3>
                </div>
                <p>{work.description}</p>
                <button
                  className="artwork-read-more"
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={work.id + '-details'}
                  onClick={() => setExpandedWork(isExpanded ? null : work.id)}
                >
                  <span>{isExpanded ? 'Close' : 'Read more'}</span>
                  <span aria-hidden="true">{isExpanded ? '↙' : '↗'}</span>
                </button>
                <p className={'artwork-details' + (isExpanded ? ' is-open' : '')} id={work.id + '-details'} aria-hidden={!isExpanded}>
                  {work.details}
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
function Creative() {
  return (
    <section className="page" aria-labelledby="creative-title">
      <CreativeSection />
    </section>
  )
}
export default Creative
