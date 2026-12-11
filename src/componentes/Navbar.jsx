import { NavLink } from 'react-router-dom'

const enlaces = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/productos', label: 'Catálogo' },
  { to: '/sobrenosotros', label: 'Sobre el demo' },
]

export default function Navbar() {
  return (
    <nav aria-label="Navegación principal">
      <ul className="nav-lista">
        {enlaces.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? 'nav-enlace nav-enlace-activo' : 'nav-enlace'
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
