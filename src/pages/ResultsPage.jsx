import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { RefreshCw, Zap } from 'lucide-react'
import { ErrorBanner } from '../components/ErrorBanner'
import { Loader } from '../components/Loader'
import { ResultsTable } from '../components/ResultsTable'
import { useAppData } from '../context/AppDataContext'
import * as api from '../services/api'

export function ResultsPage() {
  const { candidates, setMatchCandidates, jobs } = useAppData()

  const [loading, setLoading] = useState(true)
  const [running, setRunning] = useState(false)
  const [error, setError] = useState(null)

  const loadResults = useCallback(async () => {
    setError(null)
    setLoading(true)
    try {
      const data = await api.getMatchResults()
      setMatchCandidates(api.normalizeCandidates(data))
    } catch (e) {
      const msg = api.getFriendlyApiError(e)
      setError(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }, [setMatchCandidates])

  useEffect(() => {
    loadResults()
  }, [loadResults])

  const runMatch = async () => {
    setError(null)
    setRunning(true)
    try {
      const latestJobId = jobs.length > 0 ? jobs[0].id : -1
      await api.runMatch(latestJobId)
      toast.success('Matching started — refreshing results')
      await loadResults()
    } catch (e) {
      const msg = api.getFriendlyApiError(e)
      setError(msg)
      toast.error(msg)
    } finally {
      setRunning(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Match results
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Candidates ranked by AI match score. Expand a row to see the “why”
            behind each match.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={loadResults}
            disabled={loading || running}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
              aria-hidden
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={runMatch}
            disabled={running || loading}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-violet-700 disabled:opacity-60"
          >
            {running ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Processing…
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" aria-hidden />
                🚀 Run AI Matching
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <ErrorBanner
          title="We couldn't complete the request"
          message={error}
          onRetry={loadResults}
          retryLabel="Try again"
        />
      )}

      {running && (
        <Loader
          label="Processing…"
          subLabel="AI is re-ranking candidates. This may take a moment."
          className="pt-2"
        />
      )}

      {loading ? (
        <Loader label="Fetching match results…" />
      ) : (
        <ResultsTable
          rows={candidates}
          loading={false}
          running={running}
          onRunMatching={runMatch}
        />
      )}
    </div>
  )
}

