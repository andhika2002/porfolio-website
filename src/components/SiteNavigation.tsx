import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'creative', label: 'Creative' },
]

function SiteNavigation() {
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('home')
  const [isOpen, setIsOpen] = useState(false)
  const navigationRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const isSectionPage = links.some(({ id }) => id !== 'home' && location.pathname === '/' + id)
  const currentSection = isSectionPage ? location.pathname.slice(1) : activeSection

  useEffect(() => {
    const id = location.hash.slice(1)
    if (!links.some((link) => link.id === id)) return
    // On a cross-page visit, native fragment scrolling can run before React mounts the sections.
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname, location.hash])

  useLayoutEffect(() => {
    const labels = navigationRef.current?.querySelectorAll<HTMLElement>('.line-nav-label')
    // Measure actual type, including font/zoom changes, rather than character counts.
    const observer = new ResizeObserver((entries) => {
      entries.forEach(({ target }) => {
        const label = target as HTMLElement
        if (!label.offsetWidth) return
        label.parentElement?.style.setProperty('--label-width', `${label.offsetWidth}px`)
        label.parentElement?.style.setProperty('--line-expanded', `${16 + label.offsetWidth * 0.4}px`)
      })
    })
    labels?.forEach((label) => observer.observe(label))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isSectionPage) return
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))
    if (!sections.length) return

    let frame = 0
    const updateSection = () => {
      frame = 0
      // Track a reading line: reliable for tall sections and either scroll direction.
      const readingLine = window.innerHeight * 0.3
      let current = sections[0].id
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= readingLine) current = section.id
      })
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1].id
      }
      setActiveSection(current)
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateSection)
    }
    const observer = new ResizeObserver(scheduleUpdate)
    sections.forEach((section) => observer.observe(section))
    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [isSectionPage, location.pathname])

  useEffect(() => {
    if (!isOpen) return
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !navigationRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }
    const media = window.matchMedia('(max-width: 767px), (hover: none), (pointer: coarse)')
    const closeOnModeChange = () => setIsOpen(false)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    media.addEventListener('change', closeOnModeChange)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
      media.removeEventListener('change', closeOnModeChange)
    }
  }, [isOpen])

  const closeAfterSelection = () => {
    if (isOpen) toggleRef.current?.focus()
    setIsOpen(false)
  }

  return (
    <nav
      ref={navigationRef}
      className={'line-navigation' + (isOpen ? ' is-open' : '')}
      aria-label="Primary navigation"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
    >
      <button
        ref={toggleRef}
        className="line-nav-toggle"
        type="button"
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={isOpen}
        aria-controls="line-nav-links"
        onClick={() => setIsOpen((open) => !open)}
      >
        {[...links, { id: 'pdf' }].map(({ id }) => (
          <span key={id} className={currentSection === id ? 'is-active' : undefined} aria-hidden="true" />
        ))}
      </button>
      <ul className="line-nav-list" id="line-nav-links">
        {links.map(({ id, label }) => (
          <li key={id}>
            <a
              className={'line-nav-link' + (currentSection === id ? ' is-active' : '')}
              href={(location.pathname === '/' ? '' : '/') + '#' + id}
              aria-current={currentSection === id ? 'location' : undefined}
              onClick={closeAfterSelection}
            >
              <span className="line-nav-stroke" aria-hidden="true" />
              <span className="line-nav-label">{label}</span>
            </a>
          </li>
        ))}
        <li>
          <a
            className="line-nav-link"
            href={profile.resumePath}
            target="_blank"
            rel="noreferrer"
            aria-label="Resume PDF (opens in a new tab)"
            onClick={closeAfterSelection}
          >
            <span className="line-nav-stroke" aria-hidden="true" />
            <span className="line-nav-label">Resume PDF</span>
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default SiteNavigation
