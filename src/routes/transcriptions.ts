import type { FastifyPluginAsyncZod } from '@fastify/type-provider-zod'
import { createTranscription, listTranscriptions } from '../database/transcriptions.ts'
import { errorResponseSchema, messageResponseSchema } from '../schemas/common.ts'
import {
  createTranscriptionBodySchema,
  listTranscriptionsResponseSchema,
} from '../schemas/transcriptions.ts'
import { extractYoutubeId } from '../utils/youtube.ts'

export const transcriptionRoutes: FastifyPluginAsyncZod = async (app) => {
  app.post('/video/transcriptions', {
    schema: {
      tags: ['Transcriptions'],
      summary: 'Cria uma transcrição',
      description: 'Cria a transcrição de um vídeo do YouTube a partir da sua URL',
      operationId: 'createTranscription',
      body: createTranscriptionBodySchema,
      response: {
        201: messageResponseSchema.describe('Transcrição criada'),
        400: errorResponseSchema.describe('Corpo da requisição inválido'),
        401: errorResponseSchema.describe('Usuário não autenticado'),
        500: errorResponseSchema.describe('Erro interno'),
      },
    },
  }, async (request, reply) => {
    const { url } = request.body

    await createTranscription({
      created_by: request.user.id,
      youtube_url: url,
      youtube_id: extractYoutubeId(url),
      content: 'Fake transcription',
    })

    return reply.code(201).send({ message: 'Transcription created successfully' })
  })

  app.get('/video/transcriptions', {
    schema: {
      tags: ['Transcriptions'],
      summary: 'Lista as transcrições',
      description: 'Lista todas as transcrições, da mais antiga para a mais recente',
      operationId: 'listTranscriptions',
      response: {
        200: listTranscriptionsResponseSchema.describe('Lista de transcrições'),
        401: errorResponseSchema.describe('Usuário não autenticado'),
        500: errorResponseSchema.describe('Erro interno'),
      },
    },
  }, async () => {
    return listTranscriptions()
  })
}
