import { nanoid } from 'nanoid'
import { pool } from './pool.ts'

export type Transcription = {
  id: string
  youtube_url: string
  youtube_id: string
  content: string
  created_by: string
  created_at: Date
  updated_at: Date
}

export type CreateTranscriptionInput = Pick<
  Transcription,
  'youtube_url' | 'youtube_id' | 'content' | 'created_by'
>

export async function createTranscription(input: CreateTranscriptionInput): Promise<Transcription> {
  const { rows } = await pool.query<Transcription>(
    `INSERT INTO transcriptions (id, youtube_url, youtube_id, content, created_by)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [nanoid(), input.youtube_url, input.youtube_id, input.content, input.created_by],
  )

  // INSERT ... RETURNING de uma única linha sempre devolve exatamente uma linha
  return rows[0]!
}

export async function listTranscriptions(): Promise<Transcription[]> {
  const { rows } = await pool.query<Transcription>(
    `SELECT id, youtube_url, youtube_id, content, created_by, created_at, updated_at
     FROM transcriptions
     ORDER BY created_at`,
  )

  return rows
}
