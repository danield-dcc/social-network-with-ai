import 'fastify'

export type User = {
  id: string
  name: string
  email: string
}

declare module 'fastify' {
  interface FastifyRequest {
    // Preenchido pelo middleware authenticate em todas as rotas de /api/v1
    user: User
  }
}
