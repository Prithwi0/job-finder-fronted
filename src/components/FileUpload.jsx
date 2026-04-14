import { useCallback, useRef, useState } from 'react'
import { FileText, UploadCloud } from 'lucide-react'

const ACCEPT = '.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document'

export function FileUpload({
  onFiles,
  disabled = false,
  multiple = true,
}) {
  const inputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = useCallback(
    (fileList) => {
      if (!fileList?.length || disabled) return
      const files = Array.from(fileList).filter(
        (f) =>
          f.type === 'application/pdf' ||
          f.name.toLowerCase().endsWith('.pdf') ||
          f.name.toLowerCase().endsWith('.docx') ||
          f.type ===
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      )
      if (files.length) onFiles(multiple ? files : [files[0]])
    },
    [disabled, multiple, onFiles],
  )

  const onDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  const onDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const onDragLeave = () => setDragOver(false)

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      className={`
        relative rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200
        ${
          dragOver
            ? 'border-indigo-500 bg-indigo-50/80 shadow-md'
            : 'border-slate-200 bg-white shadow-sm hover:border-slate-300 hover:shadow'
        }
        ${disabled ? 'pointer-events-none opacity-60' : 'cursor-pointer'}
      `}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          inputRef.current?.click()
        }
      }}
      onClick={() => !disabled && inputRef.current?.click()}
    >
      <input
        id="resume-file-input"
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        multiple={multiple}
        className="sr-only"
        onChange={(e) => handleFiles(e.target.files)}
        disabled={disabled}
      />
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25">
        <UploadCloud className="h-7 w-7" aria-hidden />
      </div>
      <p className="mt-4 text-base font-semibold text-slate-900">
        Drop resumes here or click to browse
      </p>
      <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-slate-500">
        <FileText className="h-4 w-4" aria-hidden />
        PDF or DOCX · up to your server limit
      </p>
    </div>
  )
}
