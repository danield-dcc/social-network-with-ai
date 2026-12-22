import { DrizzleQueryError } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema.ts'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Copy .env.example to .env.local')
}

// Pool único, compartilhado por toda a aplicação
const pool = new Pool({ connectionString })

// Sem este listener, a queda de uma conexão ociosa derrubaria o processo
pool.on('error', (error) => {
  console.error('Unexpected error on idle database client', error)
})

export const db = drizzle({ client: pool, schema })

// A mensagem do DrizzleQueryError contém o SQL e os parâmetros, e o Fastify a
// devolveria ao cliente nos erros 500. Por isso relançamos o erro original do pg.
export async function runQuery<T>(query: PromiseLike<T>): Promise<T> {
  try {
    return await query
  } catch (error) {
    if (error instanceof DrizzleQueryError && error.cause) {
      throw error.cause
    }

    throw error
  }
}
