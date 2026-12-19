import { dev } from 'astro'
import process from 'node:process'
process.env.AGENDA_MOCK = '1'
await dev({ devToolbar: { enabled: false }, server: { host: '127.0.0.1', port: 4336 } })
