import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { DEFAULT_SITE_CONTENT } from '../src/data/defaultSiteContent.js'

const getStoragePath = (env = process.env) => {
  const isProd = env.VERCEL === '1' || env.NODE_ENV === 'production'
  if (isProd) {
    return '/tmp/nexgen-site-content.json'
  }
  return path.join(process.cwd(), 'data', 'site-content.json')
}

function mergeWithDefaults(stored) {
  if (!stored || typeof stored !== 'object') {
    return structuredClone(DEFAULT_SITE_CONTENT)
  }

  return {
    hero: {
      ...DEFAULT_SITE_CONTENT.hero,
      ...(stored.hero || {}),
      highlights: Array.isArray(stored.hero?.highlights)
        ? stored.hero.highlights
        : DEFAULT_SITE_CONTENT.hero.highlights,
    },
    programs: Array.isArray(stored.programs)
      ? stored.programs
      : DEFAULT_SITE_CONTENT.programs,
    galleryCategories: Array.isArray(stored.galleryCategories)
      ? stored.galleryCategories
      : DEFAULT_SITE_CONTENT.galleryCategories,
    gallery: Array.isArray(stored.gallery)
      ? stored.gallery
      : DEFAULT_SITE_CONTENT.gallery,
    videoBubbles: Array.isArray(stored.videoBubbles)
      ? stored.videoBubbles
      : DEFAULT_SITE_CONTENT.videoBubbles,
    events: Array.isArray(stored.events)
      ? stored.events
      : DEFAULT_SITE_CONTENT.events,
    parentSpeak: {
      testimonials: Array.isArray(stored.parentSpeak?.testimonials)
        ? stored.parentSpeak.testimonials
        : DEFAULT_SITE_CONTENT.parentSpeak.testimonials,
      videoStories: Array.isArray(stored.parentSpeak?.videoStories)
        ? stored.parentSpeak.videoStories
        : DEFAULT_SITE_CONTENT.parentSpeak.videoStories,
    },
    contact: {
      ...DEFAULT_SITE_CONTENT.contact,
      ...(stored.contact || {}),
    },
  }
}

export function readSiteContent(env = process.env) {
  const filePath = getStoragePath(env)
  try {
    if (existsSync(filePath)) {
      const raw = readFileSync(filePath, 'utf8')
      return mergeWithDefaults(JSON.parse(raw))
    }
  } catch (err) {
    console.error('Failed to read site content:', err.message)
  }
  return structuredClone(DEFAULT_SITE_CONTENT)
}

export function writeSiteContent(nextPatch, env = process.env) {
  const current = readSiteContent(env)
  const merged = mergeWithDefaults({
    ...current,
    ...(nextPatch || {}),
  })

  const filePath = getStoragePath(env)
  const dir = path.dirname(filePath)
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true })
  }
  writeFileSync(filePath, JSON.stringify(merged, null, 2), 'utf8')
  return merged
}

export function resetSiteContent(section = null, env = process.env) {
  if (!section) {
    return writeSiteContent(structuredClone(DEFAULT_SITE_CONTENT), env)
  }
  const current = readSiteContent(env)
  if (section in DEFAULT_SITE_CONTENT) {
    current[section] = structuredClone(DEFAULT_SITE_CONTENT[section])
  }
  return writeSiteContent(current, env)
}
