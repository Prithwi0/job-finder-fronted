import { useState } from 'react'
import toast from 'react-hot-toast'
import { Briefcase, Send } from 'lucide-react'
import { useAppData } from '../context/AppDataContext'
import * as api from '../services/api'

export function JobDescription() {
  const { jobs, addJob } = useAppData()
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    const description = text.trim()
    if (!description) {
      toast.error('Enter a job description first.')
      return
    }
    setError(null)
    setLoading(true)
    try {
      const data = await api.addJob(description)
      const title =
        data.title ??
        data.role ??
        data.jobTitle ??
        description.slice(0, 72) + (description.length > 72 ? '…' : '')
      addJob({
        id: data.job_id ?? data.id,
        description,
        title,
      })
      setText('')
      toast.success('Job description saved')
    } catch (e) {
      const msg =
        e.response?.data?.message ??
        e.response?.data?.error ??
        e.message ??
        'Could not save job'
      setError(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Job description
        </h1>
        <p className="mt-2 text-slate-600">
          Paste the full role details. We use this to score candidates against
          your requirements.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
      >
        <label
          htmlFor="jd"
          className="text-sm font-semibold text-slate-800"
        >
          Role description
        </label>
        <textarea
          id="jd"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={14}
          placeholder="e.g. Senior Frontend Engineer — React, TypeScript, system design…"
          className="mt-3 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
        {error && (
          <p className="mt-3 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Saving…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Save job description
              </>
            )}
          </button>
          <span className="text-xs text-slate-500">
            POST <code className="rounded bg-slate-100 px-1">/job/add</code>
          </span>
        </div>
      </form>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-slate-900">
            Saved job roles
          </h2>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Stored in this session for quick reference. Sync with your API as
          needed.
        </p>
        <ul className="mt-6 space-y-3">
          {jobs.length === 0 && (
            <li className="rounded-xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-500">
              No job descriptions yet. Add one above.
            </li>
          )}
          {jobs.map((j) => (
            <li
              key={j.id}
              className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-indigo-100 hover:bg-white hover:shadow-sm"
            >
              <p className="font-medium text-slate-900">{j.title}</p>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                {j.description}
              </p>
              <p className="mt-3 text-xs text-slate-400">
                {j.createdAt
                  ? new Date(j.createdAt).toLocaleString()
                  : ''}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
