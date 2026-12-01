import { Link, useLocation } from 'react-router-dom'

const tools = [
  { to: '/adventures#path-weaver-title', label: 'Path Weaver' },
  { to: '/birding#dawn-index-title', label: 'Dawn Index' },
  { to: '/conservation#habitat-pulse-title', label: 'Habitat Pulse' },
  { to: '/services', label: 'Book services' },
]

export function FieldTools() {
  const { pathname } = useLocation()
  if (pathname === '/') return null

  return (
    <div className="field-tools" aria-label="Field tools">
      <div className="container field-tools-inner">
        <span>Field tools</span>
        <div>
          {tools.map((tool) => (
            <Link key={tool.to} to={tool.to}>
              {tool.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
