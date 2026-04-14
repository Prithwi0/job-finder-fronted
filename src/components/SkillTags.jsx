import { CheckCircle2, XCircle } from 'lucide-react'

function toStringArray(val) {
  if (!val) return []
  if (Array.isArray(val)) return val.filter(Boolean).map(String)
  if (typeof val === 'string') return val ? [val] : []
  return []
}

export function SkillTags({
  matched = [],
  missing = [],
  limit = 5,
  compact = false,
  showMatched = true,
  showMissing = true,
}) {
  const matchedArr = toStringArray(matched)
  const missingArr = toStringArray(missing)

  const matchedPreview = matchedArr.slice(0, limit)
  const missingPreview = missingArr.slice(0, limit)
  const moreMatched = Math.max(0, matchedArr.length - matchedPreview.length)
  const moreMissing = Math.max(0, missingArr.length - missingPreview.length)

  const Chip = ({ children, className }) => (
    <span
      className={[
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium',
        className,
        compact ? 'py-0.5' : '',
      ].join(' ')}
    >
      {children}
    </span>
  )

  return (
    <div className="space-y-2">
      {showMatched && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700/90">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
            Matched
          </span>
          {matchedPreview.length ? (
            matchedPreview.map((s) => (
              <Chip
                key={s}
                className="bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
              >
                {s}
              </Chip>
            ))
          ) : (
            <span className="text-xs text-slate-400">—</span>
          )}
          {moreMatched > 0 && (
            <span className="text-xs font-medium text-slate-500">
              +{moreMatched}
            </span>
          )}
        </div>
      )}

      {showMissing && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700/90">
            <XCircle className="h-3.5 w-3.5" aria-hidden />
            Missing
          </span>
          {missingPreview.length ? (
            missingPreview.map((s) => (
              <Chip
                key={s}
                className="bg-rose-50 text-rose-800 ring-1 ring-rose-200"
              >
                {s}
              </Chip>
            ))
          ) : (
            <span className="text-xs text-slate-400">—</span>
          )}
          {moreMissing > 0 && (
            <span className="text-xs font-medium text-slate-500">
              +{moreMissing}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

