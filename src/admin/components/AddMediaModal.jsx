import { useRef, useState } from 'react'
import { Upload, X, Loader2 } from 'lucide-react'

const titleFromFilename = (name = '') =>
  name
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim() || 'New Media'

export default function AddMediaModal({
  open,
  heading = 'Add Photo or Video',
  accept = 'image/*,video/mp4,video/webm,video/quicktime',
  hint = 'Supports multiple files (JPG, PNG, WebP, MP4)',
  showCategory = false,
  categories = ['Campus', 'Classroom', 'Activity', 'Celebration'],
  defaultCategory = 'Campus',
  onClose,
  onAddItems,
  onToast,
}) {
  const fileInputRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(defaultCategory)

  if (!open) return null

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return

    setUploading(true)
    const added = []
    try {
      for (const file of files) {
        const dataBase64 = await new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(String(reader.result || ''))
          reader.onerror = () => reject(new Error('Failed to read file'))
          reader.readAsDataURL(file)
        })

        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            filename: file.name,
            mimeType: file.type,
            dataBase64,
          }),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || !data.ok || !data.url) {
          onToast?.(data.error || `Failed to upload ${file.name}`)
          continue
        }

        added.push({
          src: data.url,
          type: file.type.startsWith('video/') ? 'video' : 'image',
          title: title.trim() || titleFromFilename(file.name),
          category,
        })
      }

      if (added.length > 0) {
        onAddItems(added)
        onToast?.(
          `Added ${added.length} item${added.length > 1 ? 's' : ''} — click "Save Changes" to publish on website.`
        )
        setTitle('')
        onClose()
      }
    } catch {
      onToast?.('Error uploading selected file(s)')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={heading}
        className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-fredoka text-xl font-semibold text-[#1E293B]">{heading}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-2.5">
          {showCategory && (
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1">
              Title (optional)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Annual Day Dance"
              className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
            />
          </div>
        </div>

        <div>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blue-300 bg-[#EFF6FF]/60 px-4 py-6 text-center hover:bg-[#EFF6FF] transition cursor-pointer disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 size={24} className="animate-spin text-[#2563EB]" />
            ) : (
              <Upload size={24} className="text-[#2563EB]" />
            )}
            <span className="text-sm font-semibold text-[#1E40AF]">
              {uploading ? 'Uploading files...' : 'Choose Photo or Video from Computer'}
            </span>
            <span className="text-xs text-[#536274]">{hint}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={accept}
            onChange={handleFiles}
            className="hidden"
          />
        </div>
      </div>
    </div>
  )
}
