import { AlertTriangle, RotateCcw } from 'lucide-react'

export function ErrorBanner({
  title = 'Something went wrong',
  message,
  onRetry,
  retryLabel = 'Retry',
  className = '',
}) {
  return (
    <div
      className={[
        'rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-4 text-amber-900 shadow-sm',
        className,
      ].join(' ')}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100">
          <AlertTriangle className="h-5 w-5 text-amber-700" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{title}</p>
          {message && (
            <p className="mt-1 text-sm leading-relaxed text-amber-900/90">
              {message}
            </p>
          )}
          {onRetry && (
            <div className="mt-3">
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-4 py-2.5 text-sm font-semibold text-amber-900 shadow-sm transition hover:bg-amber-50 active:scale-[0.99]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                {retryLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

