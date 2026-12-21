import type { FastifyInstance } from 'fastify'
import { authenticate } from '../middlewares/authenticate.ts'
import { transcriptionRoutes } from './transcriptions.ts'

// Todas as rotas registradas aqui passam pelo middleware authenticate
export async function apiRoutes(app: FastifyInstance) {
  app.decorateRequest('user')
  app.addHook('onRequest', authenticate)

  app.register(transcriptionRoutes)
}
