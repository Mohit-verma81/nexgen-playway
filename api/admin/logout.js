import { buildSessionCookie } from '../_adminAuth.js'

export default async function handler(req, res, env = process.env) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  res.setHeader('Set-Cookie', buildSessionCookie('', req, env, true))
  res.setHeader('Cache-Control', 'no-store')
  return res.status(200).json({ ok: true })
}
