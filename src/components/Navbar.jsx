import { Menu, Sparkles } from 'lucide-react'

export function Navbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden">
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        aria-label="Open navigation menu"
      >
        <Menu className="h-6 w-6" />
      </button>
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md">
          <Sparkles className="h-4 w-4" aria-hidden />
        </div>
        <span className="font-semibold text-slate-900">Match Console</span>
      </div>
      <div className="w-10" aria-hidden />
    </header>
  )
}
