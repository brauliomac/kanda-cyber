import { NavLink, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Logo } from './Logo'
import { useGame } from '../store/gameStore'
import {
  IconHome,
  IconBook,
  IconShieldAlert,
  IconUsers,
  IconUser,
  IconBolt,
} from './icons'

const nav = [
  { to: '/', label: 'Início', icon: IconHome, end: true },
  { to: '/aprender', label: 'Aprender', icon: IconBook, end: false },
  { to: '/phishing', label: 'Phishing', icon: IconShieldAlert, end: false },
  { to: '/comunidade', label: 'Comunidade', icon: IconUsers, end: false },
  { to: '/perfil', label: 'Perfil', icon: IconUser, end: false },
]

export function Layout({ children }: { children: ReactNode }) {
  const { xp, current } = useGame()
  const location = useLocation()

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <NavLink to="/" className="brand">
            <Logo />
            <div className="brand-text">
              <strong>
                KANDA <span className="brand-accent">Cyber</span>
              </strong>
              <small>Cultura de cibersegurança</small>
            </div>
          </NavLink>
          <div className="topbar-stats">
            <span className="chip chip-gold pill-num" title="Os teus pontos">
              <IconBolt size={15} /> {xp} XP
            </span>
            <span className="chip" title="O teu nível">
              {current.emoji} {current.name}
            </span>
          </div>
        </div>
      </header>

      <main key={location.pathname}>{children}</main>

      <nav className="bottomnav">
        {nav.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => 'bn-item' + (isActive ? ' active' : '')}
          >
            <Icon size={22} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
