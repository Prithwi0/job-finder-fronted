import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Briefcase,
  FileText,
  TrendingUp,
  Users,
  UploadCloud,
  Sparkles,
} from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import { CandidateCard } from '../components/CandidateCard'
import { useAppData } from '../context/AppDataContext'

export function Dashboard() {
  const { resumes, jobs, candidates } = useAppData()

  const totalResumes = resumes.length
  const totalJobs = jobs.length
  const top = [...candidates]
    .sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0))
    .slice(0, 3)

  const topSkills = useMemo(() => {
    const counts = {}
    for (const r of resumes) {
      const skills = r?.extracted?.skills
      if (!Array.isArray(skills)) continue
      for (const s of skills) {
        const key = String(s ?? '').trim()
        if (!key) continue
        counts[key] = (counts[key] ?? 0) + 1
      }
    }

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7)
      .map(([skill, count]) => ({ skill, count }))
  }, [resumes])

  const rankingChart = useMemo(() => {
    return [...candidates]
      .sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0))
      .slice(0, 8)
      .map((c) => ({
        name: c.name ?? c.candidateName ?? c.candidate_name ?? 'Candidate',
        score: Number(c.score) || 0,
      }))
  }, [candidates])

  const stats = [
    {
      label: 'Total resumes',
      value: totalResumes,
      icon: FileText,
      gradient: 'from-sky-500 to-indigo-600',
      sub: 'In this workspace session',
    },
    {
      label: 'Job descriptions',
      value: totalJobs,
      icon: Briefcase,
      gradient: 'from-violet-500 to-fuchsia-600',
      sub: 'Saved roles',
    },
    {
      label: 'Top candidates',
      value: candidates.length ? Math.min(3, candidates.length) : 0,
      icon: Users,
      gradient: 'from-emerald-500 to-teal-600',
      sub: 'From last match results',
    },
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Dashboard
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Overview of your hiring pipeline. Upload resumes, define roles, and
          review AI-ranked matches.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-lg"
          >
            <div
              className={`absolute -right-6 -top-6 h-32 w-32 rounded-full bg-gradient-to-br ${s.gradient} opacity-10 blur-2xl transition group-hover:opacity-20`}
            />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{s.label}</p>
                <p className="mt-2 text-4xl font-bold tabular-nums text-slate-900">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{s.sub}</p>
              </div>
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.gradient} text-white shadow-lg`}
              >
                <s.icon className="h-6 w-6" aria-hidden />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Insights & top matches
              </h2>
              <p className="text-sm text-slate-500">
                See skill signals and ranked candidates at a glance.
              </p>
            </div>
            <TrendingUp className="hidden h-8 w-8 text-indigo-200 sm:block" />
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Top skills distribution
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Based on extracted resume skills.
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50">
                  <Sparkles className="h-5 w-5 text-indigo-600" aria-hidden />
                </div>
              </div>
              <div className="mt-4 h-64">
                {topSkills.length ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={topSkills}
                      layout="vertical"
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis
                        type="category"
                        dataKey="skill"
                        width={140}
                        tick={{ fill: '#64748b', fontSize: 12 }}
                      />
                      <Tooltip />
                      <Bar dataKey="count" radius={[10, 10, 10, 10]} fill="#4f46e5" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-4 text-center">
                    <UploadCloud className="h-6 w-6 text-slate-300" aria-hidden />
                    <p className="mt-2 text-sm font-semibold text-slate-700">
                      No skills extracted yet
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Upload a resume to power skill analytics.
                    </p>
                    <Link
                      to="/resumes"
                      className="mt-3 inline-flex rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                    >
                      Upload Resume
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Candidate ranking chart
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Top scores from the latest run.
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50">
                  <TrendingUp className="h-5 w-5 text-violet-600" aria-hidden />
                </div>
              </div>
              <div className="mt-4 h-64">
                {rankingChart.length ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={rankingChart}
                      layout="vertical"
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={160}
                        tick={{ fill: '#64748b', fontSize: 12 }}
                      />
                      <Tooltip />
                      <Bar dataKey="score" radius={[10, 10, 10, 10]} fill="#7c3aed" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-4 text-center">
                    <p className="text-sm font-semibold text-slate-700">
                      No match run yet
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Run matching to see ranked candidates.
                    </p>
                    <Link
                      to="/results"
                      className="mt-3 inline-flex rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                    >
                      Run AI Matching
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-base font-semibold text-slate-900">
              Top candidates
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Highest match scores from your latest run.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {top.length ? (
              top.map((c, i) => (
                <CandidateCard
                  key={c.id ?? c.name ?? i}
                  rank={i + 1}
                  name={c.name ?? c.candidateName ?? 'Candidate'}
                  score={c.score ?? 0}
                  subtitle={c.title ?? c.role}
                  highlight={i === 0}
                  skillsMatch={c.skillsMatch ?? c.skills_match ?? []}
                  missingSkills={c.missingSkills ?? c.missing_skills ?? []}
                />
              ))
            ) : (
              <p className="col-span-full rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-10 text-center text-sm text-slate-500">
                No matches yet. Add a job and run matching from the Results
                page.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-xl shadow-indigo-500/20">
          <div>
            <p className="text-sm font-medium text-indigo-100">Quick actions</p>
            <p className="mt-2 text-lg font-semibold">
              Keep your pipeline moving
            </p>
          </div>
          <ul className="mt-6 space-y-2 text-sm">
            <li>
              <Link
                to="/resumes"
                className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2.5 text-white backdrop-blur transition hover:bg-white/20"
              >
                Upload resumes
                <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
            <li>
              <Link
                to="/jobs"
                className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2.5 text-white backdrop-blur transition hover:bg-white/20"
              >
                Add job description
                <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
            <li>
              <Link
                to="/results"
                className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2.5 text-white backdrop-blur transition hover:bg-white/20"
              >
                View match results
                <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
