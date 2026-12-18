import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/resep', label: 'Resep' },
  { to: '/tentang', label: 'Tentang' },
]

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-kunyit text-arang'
        : 'text-white/85 hover:bg-white/10 hover:text-white'
    }`

  return (
    <header className="bg-daun">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link to="/" className="font-display text-xl font-bold text-white">
          Resep Nusantara
        </Link>
        <ul className="flex gap-1">
          {links.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} className={linkClass}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
