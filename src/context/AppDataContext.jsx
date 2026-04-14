import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import * as api from '../services/api'

const AppDataContext = createContext(null)

export function AppDataProvider({ children }) {
  const [resumes, setResumes] = useState([])
  const [jobs, setJobs] = useState([])
  const [candidates, setCandidates] = useState([])

  const addResume = useCallback((entry) => {
    const id =
      entry.id ??
      (typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`)
    setResumes((prev) => [
      {
        ...entry,
        id,
        filename: entry.filename ?? entry.name ?? 'Resume',
        uploadedAt: entry.uploadedAt ?? new Date().toISOString(),
        extracted: entry.extracted ?? entry.data ?? {},
      },
      ...prev,
    ])
  }, [])

  const addJob = useCallback((entry) => {
    const id =
      entry.id ??
      (typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `j-${Date.now()}-${Math.random().toString(36).slice(2)}`)
    setJobs((prev) => [
      {
        ...entry,
        id,
        description: entry.description ?? '',
        title: entry.title ?? entry.role ?? 'Untitled role',
        createdAt: entry.createdAt ?? new Date().toISOString(),
      },
      ...prev,
    ])
  }, [])

  const removeResume = useCallback((id) => {
    setResumes((prev) => prev.filter((r) => r.id !== id))
  }, [])

  const setMatchCandidates = useCallback((list) => {
    setCandidates(Array.isArray(list) ? list : [])
  }, [])

  useEffect(() => {
    let cancelled = false
    api
      .getMatchResults()
      .then((data) => {
        if (cancelled) return
        setMatchCandidates(api.normalizeCandidates(data))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [setMatchCandidates])

  const value = useMemo(
    () => ({
      resumes,
      jobs,
      candidates,
      addResume,
      addJob,
      removeResume,
      setMatchCandidates,
    }),
    [
      resumes,
      jobs,
      candidates,
      addResume,
      addJob,
      removeResume,
      setMatchCandidates,
    ],
  )

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components -- hook colocated with provider
export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider')
  return ctx
}
