import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollReveal() {
  const location = useLocation()

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-item]'),
    )

    nodes.forEach((node) => node.classList.add('reveal-ready'))

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduceMotion = motionPreference.matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting)
        })
      },
      { threshold: 0, rootMargin: '-3% 0px -6% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))

    const handleMotionChange = () => {
      observer.disconnect()
      if (motionPreference.matches) {
        nodes.forEach((node) => node.classList.add('is-visible'))
      } else {
        nodes.forEach((node) => observer.observe(node))
      }
    }
    motionPreference.addEventListener('change', handleMotionChange)

    return () => {
      observer.disconnect()
      motionPreference.removeEventListener('change', handleMotionChange)
      nodes.forEach((node) => node.classList.remove('reveal-ready', 'is-visible'))
    }
  }, [location.pathname])

  return null
}

export default ScrollReveal
