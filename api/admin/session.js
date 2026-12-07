import { requireAdminSession } from '../_adminAuth.js'

export default async function handler(req, res, env = process.env) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  res.setHeader('Cache-Control', 'no-store')
  const user = requireAdminSession(req, res, env)
  if (!user) return

  return res.status(200).json({ ok: true, user })
}
