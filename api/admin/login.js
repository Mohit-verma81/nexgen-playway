import {
  buildSessionCookie,
  checkLoginRateLimit,
  clearFailedLogins,
  getAdminConfig,
  getClientIp,
  recordFailedLogin,
  safeEqual,
  signSessionToken,
} from '../_adminAuth.js'

export default async function handler(req, res, env = process.env) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const cfg = getAdminConfig(env)
  if (!cfg.isConfigured) {
    return res.status(500).json({
      ok: false,
      error: 'Admin credentials are not configured. Set ADMIN_EMAIL, ADMIN_PASSCODE, and ADMIN_SESSION_SECRET.',
    })
  }

  const ip = getClientIp(req)
  const limit = checkLoginRateLimit(ip)
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSeconds))
    return res.status(429).json({
      ok: false,
      error: `Too many failed login attempts. Try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minute(s).`,
    })
  }

  const { email, password } = req.body || {}
  const normalizedEmail = String(email ?? '').trim().toLowerCase()
  const rawPassword = String(password ?? '')

  if (!normalizedEmail || !rawPassword) {
    return res.status(400).json({ ok: false, error: 'Email and passcode are required.' })
  }

  const emailOk = safeEqual(normalizedEmail, cfg.email)
  const passOk = safeEqual(rawPassword, cfg.passcode)

  if (!emailOk || !passOk) {
    recordFailedLogin(ip)
    return res.status(401).json({ ok: false, error: 'Invalid staff email or passcode.' })
  }

  clearFailedLogins(ip)

  const user = {
    email: cfg.email,
    name: env.ADMIN_NAME || 'Sonia Arya',
    role: env.ADMIN_ROLE || 'Owner',
    initials: env.ADMIN_INITIALS || 'SA',
  }

  const token = signSessionToken(user, cfg.secret)
  res.setHeader('Set-Cookie', buildSessionCookie(token, req, env, false))
  res.setHeader('Cache-Control', 'no-store')

  return res.status(200).json({ ok: true, user })
}
