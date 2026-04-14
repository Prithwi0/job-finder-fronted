import { Loader2 } from 'lucide-react'

export function Loader({
  className = '',
  label = 'Loading',
  subLabel,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 py-12 ${className}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-indigo-50 shadow-sm">
        <Loader2 className="h-7 w-7 animate-spin text-indigo-600" aria-hidden />
      </div>
      <div className="text-center">
        <span className="block text-sm font-semibold text-slate-800">{label}</span>
        {subLabel && (
          <span className="mt-1 block text-sm text-slate-500">{subLabel}</span>
        )}
      </div>
    </div>
  )
}

export function InlineLoader({ className = '' }) {
  return (
    <Loader2
      className={`h-5 w-5 animate-spin text-indigo-600 ${className}`}
      aria-hidden
    />
  )
}
