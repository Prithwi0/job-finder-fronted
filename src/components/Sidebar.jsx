import { NavLink } from 'react-router-dom'
import {
  Briefcase,
  FileUp,
  LayoutDashboard,
  ListChecks,
  Sparkles,
} from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/resumes', label: 'Resumes', icon: FileUp },
  { to: '/jobs', label: 'Job descriptions', icon: Briefcase },
  { to: '/results', label: 'Match results', icon: ListChecks },
]

export function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`
          fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity lg:hidden
          ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}
        `}
        aria-hidden={!open}
        onClick={onClose}
      />
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200/80 bg-white shadow-xl transition-transform duration-200 ease-out lg:static lg:z-0 lg:translate-x-0 lg:shadow-none
          ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
            <Sparkles className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Talent
            </p>
            <p className="font-semibold text-slate-900">Match Console</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {links.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150
                  ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-100'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0 opacity-90" aria-hidden />
                {item.label}
              </NavLink>
            )
          })}
        </nav>
        <div className="border-t border-slate-100 p-4">
          <p className="text-xs leading-relaxed text-slate-500">
            AI resume screening powered by your backend. Configure{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-[10px] text-slate-700">
              VITE_API_BASE_URL
            </code>{' '}
            for production.
          </p>
        </div>
      </aside>
    </>
  )
}
