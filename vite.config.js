import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

/**
 * Local dev/preview middleware mirroring Vercel's /api/whatsapp serverless function.
 * Reads WHATSAPP_NUMBER from .env.local without exposing it to client bundles.
 */
function localWhatsAppRedirectPlugin(whatsappNumber) {
  const attachMiddleware = (middlewares) => {
    middlewares.use('/api/whatsapp', (req, res) => {
      if (req.method !== 'GET') {
        res.statusCode = 405
        res.end('Method Not Allowed')
        return
      }

      if (!whatsappNumber || !/^\d{10,15}$/.test(whatsappNumber)) {
        res.statusCode = 500
        res.end('WHATSAPP_NUMBER is not configured or invalid in .env.local')
        return
      }

      const url = new URL(req.url || '/', 'http://localhost')
      const message = (
        url.searchParams.get('message') ||
        'Hello RD Ethnic Wear, I would like to know more about your saree collections.'
      ).slice(0, 1000)

      const destination = new URL(`https://wa.me/${whatsappNumber}`)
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
