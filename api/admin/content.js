import { requireAdminSession } from '../_adminAuth.js'
import { readSiteContent, resetSiteContent, writeSiteContent } from '../_contentStore.js'

const ALLOWED_SECTIONS = new Set([
  'hero',
  'programs',
  'galleryCategories',
  'gallery',
  'videoBubbles',
  'events',
  'parentSpeak',
  'contact',
])

export default async function handler(req, res, env = process.env) {
  res.setHeader('Cache-Control', 'no-store')
  const user = requireAdminSession(req, res, env)
  if (!user) return

  if (req.method === 'GET') {
    const content = readSiteContent(env)
    return res.status(200).json({ ok: true, content })
  }

  if (req.method === 'PUT') {
    const { section, data, content: fullContent } = req.body || {}
    if (section) {
      if (!ALLOWED_SECTIONS.has(section)) {
        return res.status(400).json({ ok: false, error: `Unknown section: ${section}` })
      }
      const updated = writeSiteContent({ [section]: data }, env)
      return res.status(200).json({ ok: true, content: updated })
    }

    if (fullContent && typeof fullContent === 'object') {
      const updated = writeSiteContent(fullContent, env)
      return res.status(200).json({ ok: true, content: updated })
    }

    return res.status(400).json({ ok: false, error: 'Provide { section, data } or { content }.' })
  }

  if (req.method === 'POST') {
    const { action, section } = req.body || {}
    if (action === 'reset') {
      const updated = resetSiteContent(section || null, env)
      return res.status(200).json({ ok: true, content: updated })
    }
    return res.status(400).json({ ok: false, error: 'Unsupported action.' })
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' })
}
