import { existsSync } from 'node:fs'
import { loadEnvFile } from 'node:process'

// Variáveis já definidas no ambiente têm prioridade sobre o .env.local
if (existsSync('.env.local')) {
  loadEnvFile('.env.local')
}

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set. Copy .env.example to .env.local')
}

// O postgrator-cli não aceita connection string, então separamos a DATABASE_URL
const url = new URL(process.env.DATABASE_URL)

export default {
  driver: 'pg',
  host: url.hostname,
  port: Number(url.port || 5432),
  database: decodeURIComponent(url.pathname.slice(1)),
  username: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  migrationPattern: 'src/database/migrations/*',
  schemaTable: 'schemaversion',
}
