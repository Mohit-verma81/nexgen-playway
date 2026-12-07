import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { requireAdminSession } from '../_adminAuth.js'

const ALLOWED_EXT = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.svg',
  '.mp4',
  '.webm',
  '.mov',
])

const sanitizeFilename = (name) => {
  const base = path.basename(String(name || 'media-file'))
  return base.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase()
}

export default async function handler(req, res, env = process.env) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const user = requireAdminSession(req, res, env)
  if (!user) return

  const { filename, mimeType, dataBase64 } = req.body || {}
  if (!filename || !dataBase64) {
    return res.status(400).json({ ok: false, error: 'filename and dataBase64 are required.' })
  }

  const safeName = sanitizeFilename(filename)
  const ext = path.extname(safeName)
  if (!ALLOWED_EXT.has(ext)) {
    return res.status(400).json({
      ok: false,
      error: `Unsupported file type (${ext || 'unknown'}). Allowed: jpg, png, webp, gif, svg, mp4, webm, mov.`,
    })
  }

  const cleanBase64 = String(dataBase64).replace(/^data:[^;]+;base64,/, '')
  const buffer = Buffer.from(cleanBase64, 'base64')
  if (!buffer.length) {
    return res.status(400).json({ ok: false, error: 'Empty file upload.' })
  }
  if (buffer.length > 25 * 1024 * 1024) {
    return res.status(413).json({ ok: false, error: 'File too large (max 25 MB).' })
  }

  const stampedName = `${Date.now()}-${safeName}`
  const isProd = env.VERCEL === '1' || env.NODE_ENV === 'production'

  // Production: upload to Vercel Blob if configured
  if (isProd) {
    const blobToken = env.BLOB_READ_WRITE_TOKEN
    if (!blobToken) {
      return res.status(400).json({
        ok: false,
        error:
          'Direct file upload in production requires BLOB_READ_WRITE_TOKEN in Vercel, or paste an image/video URL directly.',
      })
    }

    const blobRes = await fetch(
      `https://blob.vercel-storage.com/nexgen-media/${encodeURIComponent(stampedName)}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${blobToken}`,
          'Content-Type': mimeType || 'application/octet-stream',
          'x-api-version': '7',
        },
        body: buffer,
      }
    )

    const blobData = await blobRes.json().catch(() => ({}))
    if (!blobRes.ok || !blobData.url) {
      return res.status(502).json({
        ok: false,
        error: blobData.error?.message || 'Failed to upload media to Vercel Blob.',
      })
    }

    return res.status(200).json({ ok: true, url: blobData.url })
  }

  // Local dev: save directly inside public/uploads/ so Vite serves it at /uploads/...
  const uploadDir = path.join(process.cwd(), 'public', 'uploads')
  if (!existsSync(uploadDir)) {
    mkdirSync(uploadDir, { recursive: true })
  }
  const destPath = path.join(uploadDir, stampedName)
  writeFileSync(destPath, buffer)

  return res.status(200).json({ ok: true, url: `/uploads/${stampedName}` })
}
