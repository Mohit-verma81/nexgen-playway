import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { sendWhatsAppEnquiry } from './api/send-whatsapp.js'
import adminLoginHandler from './api/admin/login.js'
import adminSessionHandler from './api/admin/session.js'
import adminLogoutHandler from './api/admin/logout.js'
import adminEnquiriesHandler from './api/admin/enquiries.js'
import publicContentHandler from './api/content.js'
import adminContentHandler from './api/admin/content.js'
import adminUploadHandler from './api/admin/upload.js'

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
    })
    req.on('end', () => {
      if (!raw) return resolve({})
      try {
        resolve(JSON.parse(raw))
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

function adaptVercelHandler(handler, env) {
  return async (req, res) => {
    try {
      if (req.method === 'POST' || req.method === 'PATCH' || req.method === 'PUT') {
        req.body = await readJsonBody(req)
      } else {
        req.body = {}
      }

      res.status = (code) => {
        res.statusCode = code
        return res
      }
      res.json = (payload) => {
        if (!res.getHeader('Content-Type')) {
          res.setHeader('Content-Type', 'application/json')
        }
        res.end(JSON.stringify(payload))
        return res
      }

      await handler(req, res, env)
    } catch (err) {
      console.error('Local API error:', err)
      res.statusCode = 400
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ ok: false, error: err.message || 'Invalid request' }))
    }
  }
}

function localApiPlugin(env) {
  return {
    name: 'local-api-plugin',
    configureServer(server) {
      server.middlewares.use('/api/admin/login', adaptVercelHandler(adminLoginHandler, env))
      server.middlewares.use('/api/admin/session', adaptVercelHandler(adminSessionHandler, env))
      server.middlewares.use('/api/admin/logout', adaptVercelHandler(adminLogoutHandler, env))
      server.middlewares.use('/api/admin/enquiries', adaptVercelHandler(adminEnquiriesHandler, env))
      server.middlewares.use('/api/admin/content', adaptVercelHandler(adminContentHandler, env))
      server.middlewares.use('/api/admin/upload', adaptVercelHandler(adminUploadHandler, env))
      server.middlewares.use('/api/content', adaptVercelHandler(publicContentHandler, env))

      server.middlewares.use('/api/send-whatsapp', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }))
          return
        }

        try {
          const body = await readJsonBody(req)
          const data = await sendWhatsAppEnquiry(body, env)
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, data }))
        } catch (err) {
          console.error('Local WhatsApp API error:', err.details || err.message)
          res.statusCode = err.status || 500
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              ok: false,
              error: err.message,
              details: err.details || null,
            })
          )
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localApiPlugin(env)],
  }
})
