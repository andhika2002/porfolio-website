import { Route, Routes } from 'react-router-dom'
import ScrollReveal from './components/ScrollReveal'
import SiteNavigation from './components/SiteNavigation'
import Creative from './pages/Creative'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Resume from './pages/Resume'
import { profile } from './data/profile'
function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteNavigation />
      <div className="site-shell">
        <ScrollReveal />
        <main id="main-content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/creative" element={<Creative />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <span><span className="footer-signal" aria-hidden="true">●</span> © {new Date().getFullYear()} {profile.name}</span>
          <span>Business analytics · Data science · Marketing analytics</span>
        </footer>
      </div>
    </>
  )
}
export default App
