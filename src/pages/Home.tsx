import { Link } from 'react-router-dom'
import { CreativeSection } from './Creative'
import { ProjectsSection } from './Projects'
import { ResumeSection } from './Resume'
import { profile } from '../data/profile'
function Home() {
  return (
    <div className="page page-home">
      <section id="home" className="site-grid hero-section" aria-labelledby="home-title">
        <p className="hero-kicker">Business analytics</p>
        <p className="hero-location">NUS / Singapore</p>
        <h1 id="home-title" className="hero-name">
          <span className="hero-name-first">HAKEEM</span>{' '}
          <span className="hero-name-last">ANDHIKA</span>
        </h1>
        <p className="hero-disciplines">
          <span>Analytical thinking.</span>
          <span>Technical precision.</span>
          <span>Creative perspective.</span>
        </p>
        <div className="hero-introduction">
          <span className="hero-intro-index" aria-hidden="true">01 /</span>
          <p className="hero-description">{profile.positioning}</p>
        </div>
        <a className="hero-scroll-link" href="#projects">
          Selected work <span aria-hidden="true">↓</span>
        </a>
        <div className="hero-actions">
          <Link className="text-link" to="/resume">Read resume <span aria-hidden="true">↗</span></Link>
          <a className="text-link" href={'mailto:' + profile.email}>Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <ProjectsSection compact />
      <ResumeSection compact />
      <CreativeSection compact />
    </div>
  )
}
export default Home
