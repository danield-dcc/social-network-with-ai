import { Pool } from 'pg'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Copy .env.example to .env.local')
}

// Pool único, compartilhado por toda a aplicação
export const pool = new Pool({ connectionString })

// Sem este listener, a queda de uma conexão ociosa derrubaria o processo
pool.on('error', (error) => {
  console.error('Unexpected error on idle database client', error)
})
