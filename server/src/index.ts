import { serve } from '@hono/node-server'
import { createApp } from './app.ts'
import { openDb } from './db.ts'

const { APP_TOKEN: token, APP_USERNAME: username, APP_PASSWORD: password } = process.env
if (!token || !username || !password) {
  console.error('APP_TOKEN, APP_USERNAME and APP_PASSWORD are required (see .env.example)')
  process.exit(1)
}
const port = Number(process.env.PORT ?? 3000)

const dataDir = process.env.DATA_DIR ?? '/data'
const app = createApp({ token, username, password }, openDb(dataDir), dataDir)

serve({ fetch: app.fetch, port }, (info) => console.log(`Drawily listening on :${info.port}`))
