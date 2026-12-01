import {
  BookOpen,
  CalendarDays,
  Feather,
  LayoutDashboard,
  LogOut,
  Map,
  MessageSquare,
  Settings2,
  Trees,
} from 'lucide-react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { setToken } from '../lib/api'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/bookings', label: 'Bookings', icon: CalendarDays },
  { to: '/enquiries', label: 'Enquiries', icon: MessageSquare },
  { to: '/services', label: 'Services', icon: Map },
  { to: '/articles', label: 'Articles', icon: BookOpen },
  { to: '/content', label: 'Site content', icon: Feather },
  { to: '/systems', label: 'Field systems', icon: Trees },
]

export function AdminLayout() {
  const navigate = useNavigate()

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <strong>WildPath</strong>
          <span>Control desk</span>
        </div>
        <nav className="nav-list" aria-label="Admin">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => (isActive ? 'active' : undefined)}>
              <link.icon size={16} aria-hidden="true" />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <a className="btn btn-ghost btn-sm" href="http://127.0.0.1:5173" target="_blank" rel="noreferrer">
            Open public site
          </a>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setToken(null)
              navigate('/login')
            }}
          >
            <LogOut size={14} aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
