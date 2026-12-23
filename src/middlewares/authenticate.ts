import type { FastifyReply, FastifyRequest } from 'fastify'
import type { User } from '../@types/fastify.d.ts'

// Temporário: será substituído pela leitura do usuário a partir de um token
const MOCK_USER: User = {
  id: 'abc-123',
  name: 'Mock User',
  email: 'mock@example.com',
}

export async function authenticate(request: FastifyRequest, reply: FastifyReply) {
  const user: User | null = MOCK_USER

  if (!user) {
    return reply.code(401).send({ statusCode: 401, error: 'Unauthorized', message: 'Unauthorized' })
  }

  request.user = user
}
