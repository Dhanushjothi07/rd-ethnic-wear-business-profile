import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

function sanitizeMessage(raw) {
  let clean = ''
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i)
    clean += code < 32 || code === 127 ? ' ' : raw[i]
  }
  return clean.slice(0, 1000)
}

/**
 * Local dev/preview middleware mirroring Vercel's /api/whatsapp serverless function.
 * Supports GET redirects and POST JSON responses without exposing WHATSAPP_NUMBER.
 */
function localWhatsAppRedirectPlugin(whatsappNumber) {
  const attachMiddleware = (middlewares) => {
    middlewares.use('/api/whatsapp', (req, res) => {
      if (req.method !== 'GET' && req.method !== 'POST') {
        res.statusCode = 405
        res.setHeader('Allow', 'GET, POST')
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Method Not Allowed' }))
        return
      }

      const trimmedNumber = (whatsappNumber || '').trim()
      const isNumberValid = /^\d{10,15}$/.test(trimmedNumber)

      if (req.method === 'POST') {
        res.setHeader('Cache-Control', 'no-store')
        res.setHeader('Content-Type', 'application/json')

        const contentType = String(req.headers?.['content-type'] || '')
          .split(';')[0]
          .trim()
          .toLowerCase()
        if (contentType !== 'application/json') {
          res.statusCode = 415
          res.end(
            JSON.stringify({ error: 'Content-Type must be application/json.' })
          )
          return
        }

        if (!isNumberValid) {
          res.statusCode = 500
          res.end(
            JSON.stringify({
              error: 'WhatsApp service is temporarily unavailable.',
            })
          )
          return
        }

        let rawBody = ''
        req.on('data', (chunk) => {
          rawBody += chunk
        })
        req.on('end', () => {
          let body
          try {
            body = JSON.parse(rawBody || '{}')
          } catch {
            res.statusCode = 400
            res.end(JSON.stringify({ error: 'Invalid JSON request body.' }))
            return
          }

          if (!body || typeof body.message !== 'string') {
            res.statusCode = 400
            res.end(
              JSON.stringify({
                error: 'Please provide a valid enquiry message.',
              })
            )
            return
          }

          const cleanMessage = sanitizeMessage(body.message.slice(0, 1000)).trim()
          if (!cleanMessage) {
            res.statusCode = 400
            res.end(
              JSON.stringify({ error: 'Enquiry message cannot be empty.' })
            )
            return
          }

          const destination = new URL(`https://wa.me/${trimmedNumber}`)
          destination.searchParams.set('text', cleanMessage)

          res.statusCode = 200
          res.end(JSON.stringify({ url: destination.toString() }))
        })
        return
      }

      if (!isNumberValid) {
        res.statusCode = 500
        res.end('WhatsApp service is temporarily unavailable.')
        return
      }

      const url = new URL(req.url || '/', 'http://localhost')
      const rawMessage = url.searchParams.get('message')
      const message =
        typeof rawMessage === 'string' && url.searchParams.has('message')
          ? sanitizeMessage(rawMessage)
          : 'Hello RD Ethnic Wear, I would like to know more about your saree collections.'

      const destination = new URL(`https://wa.me/${trimmedNumber}`)
      destination.searchParams.set('text', message)

      res.statusCode = 302
      res.setHeader('Location', destination.toString())
      res.end()
    })
  }

  return {
    name: 'local-whatsapp-redirect',
    configureServer(server) {
      attachMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [
      react(),
      tailwindcss(),
      localWhatsAppRedirectPlugin(env.WHATSAPP_NUMBER),
    ],
  }
})
