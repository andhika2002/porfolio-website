import { NavLink } from 'react-router-dom'

const links = [
  { to: '/creative', label: 'Creative Work' },
  { to: '/projects', label: 'Technical Projects' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
]

function SiteNavigation() {
  return (
    <nav aria-label="Primary navigation">
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? 'font-medium underline underline-offset-4'
                  : 'hover:underline hover:underline-offset-4'
              }
              to={to}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default SiteNavigation
