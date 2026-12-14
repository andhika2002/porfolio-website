import { useState } from 'react'
import { technicalProjects } from '../data/profile'
type ProjectsSectionProps = {
  compact?: boolean
}
export function ProjectsSection({ compact = false }: ProjectsSectionProps) {
  const [openProjects, setOpenProjects] = useState<Record<string, boolean>>({})
  const toggleProject = (slug: string) => {
    setOpenProjects((current) => ({ ...current, [slug]: !current[slug] }))
  }
  return (
    <section
      id={compact ? 'projects' : undefined}
      className={compact ? 'scroll-section section-block' : 'project-section'}
      aria-labelledby={compact ? 'home-projects-title' : 'projects-title'}
    >
      {compact ? (
        <div className="section-heading-row" data-reveal>
          <h2 id="home-projects-title" className="section-title">Projects</h2>
        </div>
      ) : (
        <div className="page-intro site-grid" data-reveal>
          <div className="page-title-block">
            <h1 id="projects-title" className="page-title">Projects</h1>
          </div>
        </div>
      )}
      <div className="project-list reveal-stagger">
        {technicalProjects.map((project, index) => {
          const isOpen = Boolean(openProjects[project.slug])
          const detailsId = project.slug + '-details'
          return (
            <article className="project-row project-detail-row work-row-link" id={project.slug} key={project.title} data-reveal-item>
              <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
              <div className="project-intro">
                <h2>{project.title}</h2>
                <p className="project-label">{project.label}</p>
                <p className="project-outcome">{project.outcome}</p>
              </div>
              <div className={'project-details' + (isOpen ? ' is-open' : '')}>
                <button
                  className="project-toggle"
                  type="button"
                  aria-label={(isOpen ? 'Hide' : 'Show') + ' details for ' + project.title}
                  aria-expanded={isOpen}
                  aria-controls={detailsId}
                  onClick={() => toggleProject(project.slug)}
                >
                  <span className="project-toggle-icon" aria-hidden="true" />
                  <span className="project-toggle-label">{isOpen ? 'Close details' : 'Read details'}</span>
                </button>
                <div className="project-details-panel" id={detailsId} aria-hidden={!isOpen}>
                  <ul className="project-bullets">
                    {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                </div>
              </div>
              <span className="work-meta">{project.dates}</span>
            </article>
          )
        })}
      </div>
    </section>
  )
}
function Projects() {
  return (
    <section className="page" aria-labelledby="projects-title">
      <ProjectsSection />
    </section>
  )
}
export default Projects
