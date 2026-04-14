import { Fragment, useState } from 'react'
import { ChevronDown, ChevronUp, Trophy } from 'lucide-react'

function asList(val) {
  if (Array.isArray(val)) return val
  if (typeof val === 'string') return val ? [val] : []
  return []
}

export function RankingTable({ rows = [], loading = false }) {
  const [openId, setOpenId] = useState(null)

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center text-slate-500 shadow-sm">
        Loading rankings…
      </div>
    )
  }

  if (!rows.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-12 text-center">
        <Trophy className="mx-auto h-10 w-10 text-slate-300" aria-hidden />
        <p className="mt-3 font-medium text-slate-700">No match results yet</p>
        <p className="mt-1 text-sm text-slate-500">
          Upload resumes, add a job, then run matching.
        </p>
      </div>
    )
  }

  const sorted = [...rows].sort(
    (a, b) => (Number(b.score) || 0) - (Number(a.score) || 0),
  )

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80">
              <th className="px-4 py-3 font-semibold text-slate-700">Rank</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Name</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Score</th>
              <th className="px-4 py-3 font-semibold text-slate-700">
                Skills match
              </th>
              <th className="px-4 py-3 font-semibold text-slate-700">
                Missing skills
              </th>
              <th className="w-12 px-2 py-3" />
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, idx) => {
              const id = row.id ?? row.name ?? String(idx)
              const isTop = idx < 3
              const expanded = openId === id
              const skills = asList(row.skillsMatch ?? row.skills_match)
              const missing = asList(row.missingSkills ?? row.missing_skills)
              const explanation =
                row.explanation ?? row.aiExplanation ?? row.reason ?? ''

              return (
                <Fragment key={String(id)}>
                  <tr
                    className={`
                      border-b border-slate-50 transition-colors
                      ${isTop ? 'bg-indigo-50/40' : 'hover:bg-slate-50/80'}
                    `}
                  >
                    <td className="px-4 py-3">
                      <span
                        className={`
                          inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold
                          ${
                            idx === 0
                              ? 'bg-amber-100 text-amber-800'
                              : idx === 1
                                ? 'bg-slate-200 text-slate-800'
                                : idx === 2
                                  ? 'bg-orange-100 text-orange-900'
                                  : 'bg-slate-100 text-slate-600'
                          }
                        `}
                      >
                        {idx + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      <div className="flex items-center gap-2">
                        {row.name ?? row.candidateName ?? '—'}
                        {isTop && (
                          <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold tabular-nums text-indigo-700">
                        {row.score != null ? `${Number(row.score)}%` : '—'}
                      </span>
                    </td>
                    <td className="max-w-[200px] px-4 py-3 text-slate-600">
                      <span className="line-clamp-2">
                        {skills.length ? skills.join(', ') : '—'}
                      </span>
                    </td>
                    <td className="max-w-[200px] px-4 py-3 text-slate-600">
                      <span className="line-clamp-2">
                        {missing.length ? missing.join(', ') : '—'}
                      </span>
                    </td>
                    <td className="px-2 py-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenId(expanded ? null : id)
                        }
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                        aria-expanded={expanded}
                        aria-label={
                          expanded ? 'Collapse explanation' : 'Expand explanation'
                        }
                      >
                        {expanded ? (
                          <ChevronUp className="h-5 w-5" />
                        ) : (
                          <ChevronDown className="h-5 w-5" />
                        )}
                      </button>
                    </td>
                  </tr>
                  {expanded && (
                    <tr className="bg-slate-50/90">
                      <td colSpan={6} className="px-4 pb-4 pt-0">
                        <div className="rounded-xl border border-slate-100 bg-white p-4 text-sm text-slate-700 shadow-inner">
                          <p className="font-semibold text-slate-900">
                            AI explanation
                          </p>
                          <p className="mt-2 leading-relaxed">
                            {explanation ||
                              'No explanation was returned for this candidate.'}
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
