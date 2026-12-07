import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

export const SESSION_COOKIE_NAME = 'nexgen_admin_session'
const SESSION_TTL_SECONDS = 60 * 60 * 8 // 8 hours
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000 // 15 minutes
const RATE_LIMIT_MAX_ATTEMPTS = 5

const failedAttemptsByIp = new Map()

function sha256(value) {
  return createHash('sha256').update(String(value ?? ''), 'utf8').digest()
}

export function safeEqual(a, b) {
  return timingSafeEqual(sha256(a), sha256(b))
}

export function getAdminConfig(env = process.env) {
  const isProd = env.VERCEL === '1' || env.NODE_ENV === 'production'
  const email = (env.ADMIN_EMAIL || 'sonia@nexgenpreschool.com').trim().toLowerCase()
  const passcode = env.ADMIN_PASSCODE || (!isProd ? 'nexgen2026' : '')
  const secret =
    env.ADMIN_SESSION_SECRET ||
    (!isProd ? 'nexgen-local-dev-session-secret-change-in-prod' : '')

  return {
    email,
    passcode,
    secret,
    isConfigured: Boolean(email && passcode && secret),
    isProd,
  }
}

export function getClientIp(req) {
  const fwd = req.headers?.['x-forwarded-for']
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

export function checkLoginRateLimit(ip) {
  const now = Date.now()
  const entry = failedAttemptsByIp.get(ip)
  if (!entry) return { allowed: true, retryAfterSeconds: 0 }

  if (now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    failedAttemptsByIp.delete(ip)
    return { allowed: true, retryAfterSeconds: 0 }
  }

  if (entry.count >= RATE_LIMIT_MAX_ATTEMPTS) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - entry.firstAttemptAt)) / 1000)
    )
    return { allowed: false, retryAfterSeconds }
  }

  return { allowed: true, retryAfterSeconds: 0 }
}

export function recordFailedLogin(ip) {
  const now = Date.now()
  const entry = failedAttemptsByIp.get(ip)
  if (!entry || now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    failedAttemptsByIp.set(ip, { count: 1, firstAttemptAt: now })
    return
  }
  entry.count += 1
}

export function clearFailedLogins(ip) {
  failedAttemptsByIp.delete(ip)
}

function base64UrlEncode(input) {
  return Buffer.from(input, 'utf8').toString('base64url')
}

function base64UrlDecode(input) {
  return Buffer.from(input, 'base64url').toString('utf8')
}

export function signSessionToken(user, secret) {
  const nowSec = Math.floor(Date.now() / 1000)
  const payload = {
    ...user,
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  }
  const encodedPayload = base64UrlEncode(JSON.stringify(payload))
  const signature = createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url')
  return `${encodedPayload}.${signature}`
}

export function verifySessionToken(token, secret) {
  if (!token || !secret || typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 2) return null

  const [encodedPayload, providedSig] = parts
  const expectedSig = createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url')

  if (!safeEqual(providedSig, expectedSig)) return null

  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload))
    const nowSec = Math.floor(Date.now() / 1000)
    if (!payload.exp || payload.exp < nowSec) return null
    return {
      email: payload.email,
      name: payload.name,
      role: payload.role,
      initials: payload.initials,
    }
  } catch {
    return null
  }
}

export function parseCookies(cookieHeader = '') {
  const cookies = {}
  if (!cookieHeader) return cookies
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    if (key) cookies[key] = decodeURIComponent(val)
  }
  return cookies
}

export function buildSessionCookie(token, req, env = process.env, clear = false) {
  const isHttps =
    req?.headers?.['x-forwarded-proto'] === 'https' || env.VERCEL === '1'
  const parts = [
    `${SESSION_COOKIE_NAME}=${clear ? '' : encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    clear ? 'Max-Age=0' : `Max-Age=${SESSION_TTL_SECONDS}`,
  ]
  if (isHttps) parts.push('Secure')
  return parts.join('; ')
}

export function getAuthenticatedUser(req, env = process.env) {
  const cfg = getAdminConfig(env)
  if (!cfg.isConfigured) return null
  const cookies = parseCookies(req.headers?.cookie || '')
  const token = cookies[SESSION_COOKIE_NAME]
  return verifySessionToken(token, cfg.secret)
}

export function requireAdminSession(req, res, env = process.env) {
  const cfg = getAdminConfig(env)
  if (!cfg.isConfigured) {
    res.status(500).json({
      ok: false,
      error: 'Admin authentication is not configured on the server.',
    })
    return null
  }

  const user = getAuthenticatedUser(req, env)
  if (!user) {
    res.status(401).json({ ok: false, error: 'Unauthorized. Please sign in.' })
    return null
  }
  return user
}
