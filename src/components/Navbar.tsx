import { NavLink } from 'react-router-dom'
import { Home, Gauge, Bell, Shield, BookOpen } from 'lucide-react'

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/dashboard', label: 'Dashboard', icon: Gauge },
  { to: '/alerts', label: 'Alerts', icon: Bell },
  { to: '/safety', label: 'Safety', icon: Shield },
  { to: '/sources', label: 'Credits', icon: BookOpen },
]

export default function Navbar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 safe-area-bottom">
      <div className="mx-auto max-w-lg px-2">
        <div className="flex items-center justify-around py-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-monsoon-400 scale-105'
                    : 'text-slate-500 hover:text-slate-300'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
