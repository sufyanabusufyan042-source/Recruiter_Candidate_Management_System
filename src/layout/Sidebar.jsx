import { NavLink } from 'react-router-dom'
import './Sidebar.css'

/**
 * NOTE: This is a minimal placeholder sidebar so Dashboard and
 * Candidate Details pages are reachable and testable in isolation.
 * Ownership of the final Sidebar/Header belongs to Aoun
 * (feature/aoun-candidate-list) — replace this file when his
 * layout branch is merged, keeping the same nav links/routes.
 */
const links = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/candidates', label: 'Candidates', icon: '🧑‍💼' },
  { to: '/candidates/add', label: 'Add Candidate', icon: '➕' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">Candidate<span>MS</span></div>
      <nav className="sidebar__nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
          >
            <span className="sidebar__icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
