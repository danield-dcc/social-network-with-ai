import type { FastifyPluginAsyncZod } from '@fastify/type-provider-zod'
import { createTranscription, listTranscriptions } from '../database/transcriptions.ts'
import { createTranscriptionBodySchema } from '../schemas/transcriptions.ts'
import { extractYoutubeId } from '../utils/youtube.ts'

export const transcriptionRoutes: FastifyPluginAsyncZod = async (app) => {
  app.post('/video/transcriptions', 
    { schema: { 
      body: createTranscriptionBodySchema 
    } 
  }, 
  async (request, reply) => {
    const { url } = request.body

    await createTranscription({
      created_by: request.user.id,
      youtube_url: url,
      youtube_id: extractYoutubeId(url),
      content: 'Fake transcription',
    })

    return reply.code(201).send({ message: 'Transcription created successfully' })
  })

  app.get('/video/transcriptions', async () => {
    return listTranscriptions()
  })
}
