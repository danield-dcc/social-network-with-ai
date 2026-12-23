import fastifySwagger from '@fastify/swagger'
import { jsonSchemaTransform } from '@fastify/type-provider-zod'
import fastifyScalar from '@scalar/fastify-api-reference'
import type { FastifyInstance } from 'fastify'

// Chamar diretamente, e não via app.register: os hooks precisam ficar na instância raiz.
// Só entram na documentação as rotas declaradas depois desta chamada.
export async function registerSwagger(app: FastifyInstance) {
  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'Transcriptions API',
        description: 'API para criação e consulta de transcrições de vídeos do YouTube',
        version: '1.0.0',
      },
      // Relativo: resolvido a partir do host em que a documentação foi aberta
      servers: [{ url: '/' }],
      tags: [
        { name: 'Health', description: 'Disponibilidade da API' },
        { name: 'Transcriptions', description: 'Transcrições de vídeos do YouTube' },
      ],
    },
    transform: jsonSchemaTransform,
  })

  // O Scalar lê automaticamente o documento gerado pelo @fastify/swagger
  await app.register(fastifyScalar, {
    routePrefix: '/api/docs',
    openApiDocumentEndpoints: { json: '/json', yaml: '/yaml' },
    configuration: {
      pageTitle: 'Transcriptions API',
      // Remove a barra de ferramentas e o popup promocional exibidos em localhost
      showDeveloperTools: 'never',
    },
  })
}
