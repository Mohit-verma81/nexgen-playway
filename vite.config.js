import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { sendWhatsAppEnquiry } from './api/send-whatsapp.js'

function localWhatsAppApiPlugin(env) {
  return {
    name: 'local-whatsapp-api',
    configureServer(server) {
      server.middlewares.use('/api/send-whatsapp', (req, res, next) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }))
          return
        }

        let raw = ''
        req.on('data', (chunk) => {
          raw += chunk
        })
        req.on('end', async () => {
          try {
            const body = JSON.parse(raw || '{}')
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
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localWhatsAppApiPlugin(env)],
  }
})
