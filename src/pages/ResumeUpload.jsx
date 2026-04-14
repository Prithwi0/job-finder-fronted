import { useState } from 'react'
import toast from 'react-hot-toast'
import { FileText, Trash2, Upload } from 'lucide-react'
import { FileUpload } from '../components/FileUpload'
import { InlineLoader } from '../components/Loader'
import { useAppData } from '../context/AppDataContext'
import * as api from '../services/api'

export function ResumeUpload() {
  const { resumes, addResume, removeResume } = useAppData()
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState(null)

  const handleFiles = async (files) => {
    setError(null)
    for (const file of files) {
      setUploading(true)
      setProgress(0)
      try {
        const data = await api.uploadResume(file, (p) => setProgress(p))
        const extracted =
          data.extracted ??
          data.parsed ??
          data.data ??
          data.extract ??
          {}
        const skills =
          extracted.skills ??
          data.skills ??
          data.skills_found ??
          (Array.isArray(extracted) ? extracted : [])
        const experience =
          extracted.experience ??
          extracted.summary ??
          data.experience ??
          ''

        addResume({
          id: data.id,
          filename: data.filename ?? file.name,
          extracted: { skills, experience, raw: extracted },
        })
        setPreview({
          filename: data.filename ?? file.name,
          skills: Array.isArray(skills) ? skills : [],
          experience: typeof experience === 'string' ? experience : '',
        })
        toast.success(`Uploaded ${file.name}`)
      } catch (e) {
        const msg =
          e.response?.data?.message ??
          e.response?.data?.error ??
          e.message ??
          'Upload failed'
        setError(msg)
        toast.error(msg)
      } finally {
        setUploading(false)
        setProgress(0)
      }
    }
  }

  const removeFromList = (id) => {
    removeResume(id)
    toast.success('Removed from list')
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Resume upload
        </h1>
        <p className="mt-2 text-slate-600">
          Drag and drop PDF or DOCX files. We extract skills and experience for
          matching.
        </p>
      </div>

      <FileUpload onFiles={handleFiles} disabled={uploading} />

      {uploading && (
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <InlineLoader />
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900">
                Uploading… {progress}%
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Uploaded files
        </h2>
        <ul className="mt-4 divide-y divide-slate-100">
          {resumes.length === 0 && !uploading && (
            <li className="py-8 text-center text-sm text-slate-500">
              No files uploaded in this session yet.
            </li>
          )}
          {resumes.map((r) => (
            <li
              key={r.id}
              className="flex items-center justify-between gap-4 py-4 first:pt-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-900">
                    {r.filename}
                  </p>
                  <p className="text-xs text-slate-500">
                    {r.uploadedAt
                      ? new Date(r.uploadedAt).toLocaleString()
                      : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeFromList(r.id)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                aria-label="Remove"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Extracted preview
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Latest successful upload. Shape depends on your API response.
        </p>
        {preview ? (
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                File
              </p>
              <p className="mt-1 font-medium text-slate-900">
                {preview.filename}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Skills
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {preview.skills.length ? (
                  preview.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800 ring-1 ring-indigo-100"
                    >
                      {s}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-slate-500">
                    No skills returned — adjust API mapping.
                  </span>
                )}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Experience
              </p>
              <p className="mt-2 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                {preview.experience || '—'}
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-8 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-10 text-center text-sm text-slate-500">
            Upload a resume to preview extracted skills and experience.
          </p>
        )}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={uploading}
          onClick={() =>
            document.getElementById('resume-file-input')?.click()
          }
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-700 disabled:opacity-50"
        >
          <Upload className="h-4 w-4" />
          Upload resume
        </button>
      </div>
    </div>
  )
}
