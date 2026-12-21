import type { FastifyPluginAsyncZod } from '@fastify/type-provider-zod'
import { nanoid } from 'nanoid'
import { createTranscriptionBodySchema } from '../schemas/transcriptions.ts'
import { extractYoutubeId } from '../utils/youtube.ts'

export type Transcription = {
  id: string
  youtube_url: string
  youtube_id: string
  content: string
  created_by: string
  created_at: Date
  updated_at: Date
}

// Armazenamento temporário: será substituído pela tabela transcriptions
export const transcriptions: Transcription[] = []


export const transcriptionRoutes: FastifyPluginAsyncZod = async (app) => {
  app.post('/video/transcription', 
    { schema: { 
      body: createTranscriptionBodySchema 
    } 
  }, 
  async (request, reply) => {
    const { url } = request.body
    const now = new Date()

    transcriptions.push({
      id: nanoid(),
      created_by: request.user.id,
      youtube_url: url,
      youtube_id: extractYoutubeId(url),
      content: 'Fake transcription',
      created_at: now,
      updated_at: now,
    })

    return reply.code(201).send({ message: 'Transcription created successfully' })
  })
}
