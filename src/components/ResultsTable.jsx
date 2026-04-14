import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, Sparkles, Trophy } from 'lucide-react'
import { SkillTags } from './SkillTags'
import { ScoreBar } from './ScoreBar'

function toStringArray(val) {
  if (!val) return []
  if (Array.isArray(val)) return val.filter(Boolean).map(String)
  if (typeof val === 'string') return val ? [val] : []
  return []
}

function getCandidateName(row, fallbackIdx) {
  return (
    row?.name ??
    row?.candidateName ??
    row?.candidate_name ??
    `Candidate ${fallbackIdx + 1}`
  )
}

function getScore(row) {
  const s = row?.score ?? row?.matchScore ?? row?.match_score
  return s == null ? null : Number(s)
}

function normalizeExplanation(row) {
  const exp =
    row?.explanation ??
    row?.aiExplanation ??
    row?.reason ??
    row?.ai_reason ??
    row?.whySelected ??
    row?.why_selected ??
    ''

  // Sometimes the backend may return structured parts
  const why =
    row?.whySelected ??
    row?.why_selected ??
    row?.why ??
    row?.why_selected_reason ??
    (typeof exp === 'object' ? exp?.why : '') ??
    ''

  const skillMatchPct =
    row?.skillMatchPercent ??
    row?.skillsMatchPercent ??
    row?.skill_match_percent ??
    row?.skill_match_pct ??
    null

  const experienceMatchPct =
    row?.experienceMatchPercent ??
    row?.experience_match_percent ??
    row?.experience_match_pct ??
    null

  const rawText =
    typeof exp === 'string'
      ? exp
      : typeof exp?.text === 'string'
        ? exp.text
        : ''

  return {
    whySelected: why || rawText,
    skillMatchPct,
    experienceMatchPct,
  }
}

function ScoreCell({ row, isTop }) {
  return (
    <div className="flex items-center gap-3">
      <ScoreBar
        score={getScore(row) ?? 0}
        size="sm"
        showRing={true}
        showLabel={false}
      />
      {isTop && (
        <div className="hidden items-center gap-2 rounded-xl bg-indigo-50 px-3 py-2 ring-1 ring-indigo-100 sm:flex">
          <Trophy className="h-4 w-4 text-amber-500" aria-hidden />
          <span className="text-xs font-semibold text-indigo-700">
            Top match
          </span>
        </div>
      )}
    </div>
  )
}

function renderSkillText(values) {
  const arr = toStringArray(values)
  if (!arr.length) return '—'
  return arr.join(', ')
}

export function ResultsTable({
  rows = [],
  loading = false,
  running = false,
  onRunMatching,
}) {
  const [sortDir, setSortDir] = useState('desc')
  const [openId, setOpenId] = useState(null)

  const sorted = useMemo(() => {
    const list = Array.isArray(rows) ? rows : []
    return [...list].sort((a, b) => {
      const sa = getScore(a) ?? 0
      const sb = getScore(b) ?? 0
      return sortDir === 'desc' ? sb - sa : sa - sb
    })
  }, [rows, sortDir])

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center shadow-sm">
        <div className="mx-auto flex max-w-md flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50">
            <Sparkles className="h-6 w-6 text-indigo-600" aria-hidden />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Processing resumes
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Fetching match results…
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (!sorted.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-10 text-center shadow-sm">
        <div className="mx-auto flex max-w-md flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-indigo-50">
            <Sparkles className="h-7 w-7 text-indigo-600" aria-hidden />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900">
              No match results yet
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Upload resumes, add a job role, then run AI matching to
              generate ranked candidates.
            </p>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/resumes"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-700"
            >
              Upload Resume
            </Link>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              Add Job
            </Link>
            {onRunMatching && (
              <button
                type="button"
                onClick={onRunMatching}
                disabled={running}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-violet-700 disabled:opacity-60"
              >
                {running ? 'Processing…' : '🚀 Run Matching'}
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80">
              <th className="px-4 py-3 font-semibold text-slate-700">
                Candidate name
              </th>
              <th className="px-4 py-3 font-semibold text-slate-700">
                <button
                  type="button"
                  onClick={() =>
                    setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))
                  }
                  className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-slate-700 transition hover:bg-white/70"
                  aria-label="Sort by match score"
                >
                  Match score (%)
                  <span className="inline-flex items-center text-slate-500">
                    {sortDir === 'desc' ? (
                      <ChevronDown className="h-4 w-4" aria-hidden />
                    ) : (
                      <ChevronUp className="h-4 w-4" aria-hidden />
                    )}
                  </span>
                </button>
              </th>
              <th className="px-4 py-3 font-semibold text-slate-700">
                Skills matched
              </th>
              <th className="px-4 py-3 font-semibold text-slate-700">
                Missing skills
              </th>
              <th className="w-12 px-2 py-3" />
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, idx) => {
              const id =
                row?.id ?? row?.name ?? row?.candidateName ?? String(idx)
              const isTop = idx < 3
              const expanded = openId === id

              const matched = toStringArray(
                row?.skillsMatch ?? row?.skills_match ?? row?.skills ?? [],
              )
              const missing = toStringArray(
                row?.missingSkills ?? row?.missing_skills ?? [],
              )
              const explanation = normalizeExplanation(row)

              const topBg =
                idx === 0
                  ? 'bg-amber-50/60'
                  : idx === 1
                    ? 'bg-slate-100/60'
                    : idx === 2
                      ? 'bg-orange-50/70'
                      : ''

              return (
                <>
                  <tr
                    key={String(id)}
                    className={[
                      'border-b border-slate-50 transition-colors',
                      isTop ? topBg : 'hover:bg-slate-50/80',
                    ].join(' ')}
                  >
                    <td className="px-4 py-3 font-medium text-slate-900">
                      <div className="flex items-center gap-3">
                        <span
                          className={[
                            'inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold',
                            idx === 0
                              ? 'bg-amber-100 text-amber-800'
                              : idx === 1
                                ? 'bg-slate-200 text-slate-800'
                                : idx === 2
                                  ? 'bg-orange-100 text-orange-900'
                                  : 'bg-slate-100 text-slate-600',
                          ].join(' ')}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate">
                            {getCandidateName(row, idx)}
                          </div>
                          {row?.title || row?.role ? (
                            <div className="mt-0.5 truncate text-xs text-slate-500">
                              {row.title ?? row.role}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <ScoreCell row={row} isTop={idx === 0} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="hidden lg:block">
                        <SkillTags
                          matched={matched}
                          missing={[]}
                          limit={4}
                          compact
                          showMissing={false}
                        />
                      </div>
                      <div className="lg:hidden text-slate-700">
                        <span className="font-medium">
                          {matched.length
                            ? matched.slice(0, 2).join(', ')
                            : '—'}
                        </span>
                        {matched.length > 2 ? (
                          <span className="ml-2 text-xs text-slate-500">
                            +{matched.length - 2}
                          </span>
                        ) : null}
                      </div>
                      <div className="sr-only">{renderSkillText(matched)}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="hidden lg:block">
                        <SkillTags
                          matched={[]}
                          missing={missing}
                          limit={4}
                          compact
                          showMatched={false}
                        />
                      </div>
                      <div className="lg:hidden text-slate-700">
                        <span className="font-medium">
                          {missing.length
                            ? missing.slice(0, 2).join(', ')
                            : '—'}
                        </span>
                        {missing.length > 2 ? (
                          <span className="ml-2 text-xs text-slate-500">
                            +{missing.length - 2}
                          </span>
                        ) : null}
                      </div>
                      <div className="sr-only">{renderSkillText(missing)}</div>
                    </td>
                    <td className="px-2 py-3">
                      <button
                        type="button"
                        onClick={() => setOpenId(expanded ? null : id)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                        aria-expanded={expanded}
                        aria-label={
                          expanded
                            ? 'Collapse AI explanation'
                            : 'Expand AI explanation'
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
                      <td colSpan={5} className="px-4 pb-5 pt-0">
                        <div className="mt-3 rounded-xl border border-slate-100 bg-white p-5 shadow-inner">
                          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <Sparkles
                                  className="h-4 w-4 text-indigo-600"
                                  aria-hidden
                                />
                                <p className="text-sm font-semibold text-slate-900">
                                  Why selected
                                </p>
                              </div>
                              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                                {explanation.whySelected || '—'}
                              </p>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2">
                              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                  Skill match %
                                </p>
                                <p className="mt-1 text-lg font-bold text-slate-900">
                                  {explanation.skillMatchPct != null
                                    ? `${Math.round(
                                        Number(explanation.skillMatchPct),
                                      )}%`
                                    : '—'}
                                </p>
                              </div>
                              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                  Experience match %
                                </p>
                                <p className="mt-1 text-lg font-bold text-slate-900">
                                  {explanation.experienceMatchPct != null
                                    ? `${Math.round(
                                        Number(explanation.experienceMatchPct),
                                      )}%`
                                    : '—'}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 rounded-xl border border-slate-100 bg-white p-4">
                            <p className="text-sm font-semibold text-slate-900">
                              Missing skills
                            </p>
                            <div className="mt-3">
                              {missing.length ? (
                                <SkillTags
                                  matched={[]}
                                  missing={missing}
                                  limit={8}
                                  compact
                                  showMatched={false}
                                />
                              ) : (
                                <p className="text-sm text-slate-500">
                                  No missing skills reported.
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

