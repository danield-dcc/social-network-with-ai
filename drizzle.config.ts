import { existsSync } from 'node:fs'
import { loadEnvFile } from 'node:process'
import { defineConfig } from 'drizzle-kit'

// Variáveis já definidas no ambiente têm prioridade sobre o .env.local
if (existsSync('.env.local')) {
  loadEnvFile('.env.local')
}

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set. Copy .env.example to .env.local')
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/database/schema.ts',
  out: './src/database/migrations',
  dbCredentials: { url: process.env.DATABASE_URL },
})
