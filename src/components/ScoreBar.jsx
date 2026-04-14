import { useMemo } from 'react'

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n))
}

function scoreToTier(score) {
  const s = clamp(Number(score) || 0, 0, 100)
  if (s >= 80) return 'good'
  if (s >= 60) return 'mid'
  return 'low'
}

const TIER_STYLES = {
  good: {
    ring: 'stroke-emerald-500',
    barFrom: 'from-emerald-500',
    barTo: 'to-teal-500',
    text: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  mid: {
    ring: 'stroke-amber-500',
    barFrom: 'from-amber-500',
    barTo: 'to-orange-500',
    text: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  low: {
    ring: 'stroke-rose-500',
    barFrom: 'from-rose-500',
    barTo: 'to-pink-500',
    text: 'text-rose-700',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
  },
}

/**
 * Premium score visualization:
 * - Small circular ring (SVG) with color coding
 * - Inline progress bar (Tailwind gradient)
 */
export function ScoreBar({
  score,
  size = 'md', // md | sm
  showLabel = true,
  showRing = true,
}) {
  const percent = useMemo(() => clamp(Number(score) || 0, 0, 100), [score])
  const tier = useMemo(() => scoreToTier(percent), [percent])
  const styles = TIER_STYLES[tier]

  const ring = useMemo(() => {
    const radius = size === 'sm' ? 16 : 18
    const stroke = size === 'sm' ? 3.4 : 3.8
    const normalizedRadius = radius - stroke * 0.5
    const circumference = 2 * Math.PI * normalizedRadius
    const offset = circumference - (percent / 100) * circumference
    return { radius, stroke, circumference, offset }
  }, [percent, size])

  return (
    <div
      className={[
        'inline-flex w-full items-center gap-3 rounded-xl border bg-white/60 px-3 py-2.5 shadow-sm',
        styles.border,
        size === 'sm' ? 'py-2' : '',
      ].join(' ')}
    >
      {showRing && (
        <div className="relative flex h-10 w-10 items-center justify-center">
          <svg
            height={ring.radius * 2}
            width={ring.radius * 2}
            viewBox={`0 0 ${ring.radius * 2} ${ring.radius * 2}`}
            className="-rotate-90"
            aria-hidden
          >
            <circle
              stroke="rgba(148,163,184,0.25)"
              fill="transparent"
              strokeWidth={ring.stroke}
              r={ring.radius - ring.stroke * 0.5}
              cx={ring.radius}
              cy={ring.radius}
            />
            <circle
              className={styles.ring}
              strokeLinecap="round"
              fill="transparent"
              strokeWidth={ring.stroke}
              strokeDasharray={ring.circumference}
              strokeDashoffset={ring.offset}
              r={ring.radius - ring.stroke * 0.5}
              cx={ring.radius}
              cy={ring.radius}
            />
          </svg>
          <div className={`absolute text-xs font-semibold ${styles.text}`}>
            {Math.round(percent)}%
          </div>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          {showLabel ? (
            <span className={`truncate text-sm font-semibold ${styles.text}`}>
              Match score
            </span>
          ) : (
            <span />
          )}
          <span className={`text-xs font-semibold ${styles.text}`}>
            {Math.round(percent)}%
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className={[
              'h-full bg-gradient-to-r',
              styles.barFrom,
              styles.barTo,
              'transition-[width] duration-500 ease-out',
            ].join(' ')}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  )
}

