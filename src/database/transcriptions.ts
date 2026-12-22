import { nanoid } from 'nanoid'
import { db, runQuery } from './db.ts'
import { transcriptions } from './schema.ts'

export type Transcription = typeof transcriptions.$inferSelect

export type CreateTranscriptionInput = Pick<
  Transcription,
  'youtube_url' | 'youtube_id' | 'content' | 'created_by'
>

export async function createTranscription(input: CreateTranscriptionInput): Promise<Transcription> {
  const rows = await runQuery(
    db
      .insert(transcriptions)
      .values({
        id: nanoid(),
        youtube_url: input.youtube_url,
        youtube_id: input.youtube_id,
        content: input.content,
        created_by: input.created_by,
      })
      .returning(),
  )

  // INSERT ... RETURNING de uma única linha sempre devolve exatamente uma linha
  return rows[0]!
}

export async function listTranscriptions(): Promise<Transcription[]> {
  // return db.query.transcriptions.findMany()
  return runQuery(db.select().from(transcriptions).orderBy(transcriptions.created_at))
}
