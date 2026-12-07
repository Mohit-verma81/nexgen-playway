import { useRef, useState } from 'react'
import { Pencil, Image as ImageIcon, Video, Loader2 } from 'lucide-react'

const isVideoSrc = (src = '', typeHint = '') =>
  typeHint === 'video' || /\.(mp4|webm|mov)(\?.*)?$/i.test(src)

export default function MediaField({
  label = 'Media',
  value = '',
  mediaType = 'auto',
  accept = 'image/*,video/mp4,video/webm,video/quicktime',
  hint = 'Recommended: JPG, PNG or WebP (max 10 MB)',
  onChange,
  onToast,
}) {
  const fileInputRef = useRef(null)
  const [uploading, setUploading] = useState(false)

  const showVideo =
    mediaType === 'video' || (mediaType === 'auto' && isVideoSrc(value))

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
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
        onToast?.(data.error || 'Upload failed')
        return
      }

      const detectedType = file.type.startsWith('video/') ? 'video' : 'image'
      onChange(data.url, detectedType)
      onToast?.(`Selected ${file.name} — click "Save Changes" to publish on website.`)
    } catch {
      onToast?.('Error uploading media file')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-[#334155]">{label}</label>

      <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5">
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          aria-label={`Change ${label}`}
          className="group relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 flex items-center justify-center cursor-pointer"
        >
          {value ? (
            showVideo ? (
              <video
                src={value}
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={value}
                alt={label}
                className="h-full w-full object-cover"
              />
            )
          ) : showVideo ? (
            <Video size={20} className="text-slate-400" />
          ) : (
            <ImageIcon size={20} className="text-slate-400" />
          )}
          <span className="absolute inset-0 flex items-center justify-center bg-slate-900/35 opacity-0 group-hover:opacity-100 transition text-white">
            <Pencil size={15} />
          </span>
        </button>

        <div className="min-w-0 flex-1 space-y-1">
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] disabled:opacity-60 cursor-pointer transition"
          >
            {uploading ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <Pencil size={13} />
            )}
            <span>
              {uploading
                ? 'Uploading...'
                : showVideo
                  ? 'Change Video'
                  : 'Change Image'}
            </span>
          </button>
          {hint && <p className="text-[11px] text-[#64748B] leading-snug">{hint}</p>}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  )
}
