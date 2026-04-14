import axios from 'axios'

const baseURL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? '/api'

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 120000,
})

/**
 * POST /resume/upload — multipart form field `file`
 */
export async function uploadResume(file, onUploadProgress) {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post('/resume/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (e.total && onUploadProgress) {
        onUploadProgress(Math.round((e.loaded * 100) / e.total))
      }
    },
  })
  return data
}

/**
 * POST /job/add — body: { description }
 */
export async function addJob(description) {
  const { data } = await api.post('/job/add', { description })
  return data
}

/**
 * POST /match/run
 */
export async function runMatch(job_id = -1, description = null) {
  const payload = {}
  if (description) payload.description = description
  else payload.job_id = job_id
  const { data } = await api.post('/match/run', payload)
  return data
}

/**
 * GET /match/results
 */
export async function getMatchResults() {
  const { data } = await api.get('/match/results')
  return data
}

/** Normalize various API shapes to a candidate array */
export function normalizeCandidates(payload) {
  if (!payload) return []
  if (Array.isArray(payload)) return payload
  return (
    payload.candidates ??
    payload.results ??
    payload.matches ??
    payload.data ??
    []
  )
}

export function isRetryableApiError(err) {
  const status = err?.response?.status
  if (status == null) return true // network / CORS / timeout
  return status >= 500 && status <= 599
}

/**
 * Convert Axios errors into user-friendly messages.
 * Keep UI copy consistent across the app.
 */
export function getFriendlyApiError(err) {
  const status = err?.response?.status

  if (status === 502 || status === 503 || status === 504) {
    return 'Server is busy. Please try again.'
  }
  if (status === 500) {
    return 'Something went wrong on the server. Please try again.'
  }
  if (status === 401) {
    return 'Your session may have expired. Please refresh and try again.'
  }
  if (status === 404) {
    return 'Requested resource was not found.'
  }

  const networkError = !err?.response
  if (networkError) {
    // Common axios shapes: "Network Error", timeout, DNS, CORS
    return 'Network error. Please check your connection and try again.'
  }

  // Fallback to backend-provided message if present
  return (
    err?.response?.data?.message ??
    err?.response?.data?.error ??
    err?.message ??
    'Request failed. Please try again.'
  )
}

