import { Sparkles } from 'lucide-react'
import { SkillTags } from './SkillTags'
import { ScoreBar } from './ScoreBar'

export function CandidateCard({
  rank,
  name,
  score,
  subtitle,
  highlight = false,
  skillsMatch = [],
  missingSkills = [],
}) {
  return (
    <div
      className={`
        group relative overflow-hidden rounded-2xl border p-5 transition-all duration-200
        ${
          highlight
            ? 'border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-violet-50 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-100'
            : 'border-slate-100 bg-white shadow-sm hover:shadow-md'
        }
      `}
    >
      {highlight && (
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-indigo-600/10 px-2 py-0.5 text-xs font-semibold text-indigo-700">
          <Sparkles className="h-3 w-3" aria-hidden />
          Top match
        </div>
      )}
      <div className="flex items-start gap-4">
        <div
          className={`
            flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white
            ${
              rank === 1
                ? 'bg-gradient-to-br from-amber-400 to-orange-500'
                : rank === 2
                  ? 'bg-gradient-to-br from-slate-400 to-slate-600'
                  : 'bg-gradient-to-br from-amber-700 to-amber-900'
            }
          `}
        >
          #{rank}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-slate-900 group-hover:text-indigo-700">
            {name}
          </h3>
          {subtitle && (
            <p className="mt-0.5 truncate text-sm text-slate-500">{subtitle}</p>
          )}

          <div className="mt-3">
            <ScoreBar score={score ?? 0} size="sm" showRing={true} showLabel={false} />
          </div>

          {(skillsMatch?.length || missingSkills?.length) && (
            <div className="mt-3">
              <SkillTags
                matched={skillsMatch}
                missing={missingSkills}
                limit={3}
                compact
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
