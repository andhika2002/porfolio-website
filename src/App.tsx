import { Link, Route, Routes } from 'react-router-dom'
import SiteNavigation from './components/SiteNavigation'
import About from './pages/About'
import Creative from './pages/Creative'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Resume from './pages/Resume'

function App() {
  return (
    <div className="mx-auto min-h-screen max-w-5xl px-6 py-8">
      <a
        className="sr-only focus:not-sr-only focus:mb-6 focus:inline-block"
        href="#main-content"
      >
        Skip to content
      </a>
      <header className="mb-12 flex flex-col gap-6 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <Link className="text-xl font-semibold tracking-tight" to="/">
          Personal portfolio
        </Link>
        <SiteNavigation />
      </header>
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/creative" element={<Creative />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
