import { extracurriculars, experience, profile, skills } from '../data/profile'
type ResumeSectionProps = {
  compact?: boolean
}
export function ResumeSection({ compact = false }: ResumeSectionProps) {
  return (
    <section
      id={compact ? 'resume' : undefined}
      className={compact ? 'scroll-section section-block resume-scroll' : 'resume-section'}
      aria-labelledby={compact ? 'home-resume-title' : 'resume-title'}
    >
      {compact ? (
        <div className="section-heading-row" data-reveal>
          <h2 id="home-resume-title" className="section-title">Resume</h2>
        </div>
      ) : (
        <div className="page-intro site-grid resume-page-intro" data-reveal>
          <div className="page-title-block">
            <h1 id="resume-title" className="page-title">Resume</h1>
          </div>
        </div>
      )}
      <div className="resume-clean">
        <aside className="resume-summary-column">
          <p className="eyebrow resume-summary-kicker">Profile</p>
          <p className="resume-summary-label">Business analytics<br />Data science<br />Marketing analytics</p>
          <div className="resume-contact-list">
            <a href={'mailto:' + profile.email}>{profile.email} <span aria-hidden="true">&#8599;</span></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">&#8599;</span></a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">&#8599;</span></a>
            <a href={profile.resumePath} target="_blank" rel="noreferrer">View resume <span aria-hidden="true">&#8599;</span></a>
          </div>
        </aside>
        <div className="resume-main-column">
          <section className="resume-clean-section" data-reveal>
            <div className="resume-section-heading"><span>Experience</span></div>
            <div className="reveal-stagger">
              {experience.map((entry) => (
                <article className="resume-entry" key={entry.company + entry.role} data-reveal-item>
                  <div className="resume-entry-meta">
                    <h2>{entry.role}</h2>
                    <p className="resume-entry-company">{entry.company}<br />{entry.location}</p>
                    <p className="resume-entry-date">{entry.dates}</p>
                  </div>
                  <ul>{entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </article>
              ))}
            </div>
          </section>
          <section className="resume-clean-section" data-reveal>
            <div className="resume-section-heading"><span>Education</span></div>
            <article className="resume-entry resume-entry-single" data-reveal-item>
              <div className="resume-entry-meta">
                <h2>Bachelor of Science (Business Analytics)</h2>
                <p>National University of Singapore</p>
                <p className="resume-entry-date">Aug 2023 - Present</p>
              </div>
              <p>Relevant coursework: Deep Learning, Natural Language Processing, Anomaly Detection, Statistical Modeling, Data Analytics, and Business Digital Transformation.</p>
              <p className="resume-extra">Extra-curriculars: {extracurriculars.join(' / ')}</p>
            </article>
          </section>
          <section className="resume-clean-section" data-reveal>
            <div className="resume-section-heading"><span>Skills</span></div>
            <div className="skill-list">
              {skills.map(([label, value]) => <p key={label}><strong>{label}</strong><span>{value}</span></p>)}
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
function Resume() {
  return (
    <section className="page" aria-labelledby="resume-title">
      <ResumeSection />
    </section>
  )
}
export default Resume
