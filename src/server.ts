import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from '@fastify/type-provider-zod'
import fastify from 'fastify'
import { registerSwagger } from './plugins/swagger.ts'
import { apiRoutes } from './routes/index.ts'
import { messageResponseSchema } from './schemas/common.ts'

const app = fastify({ logger: true }).withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

// Precisa vir antes das rotas para que elas entrem na documentação
await registerSwagger(app)

app.get('/', {
  schema: {
    tags: ['Health'],
    summary: 'Verifica se a API está no ar',
    operationId: 'healthCheck',
    response: {
      200: messageResponseSchema.describe('API em execução'),
    },
  },
}, async () => {
  return { message: "API is running" }
})

app.register(apiRoutes, { prefix: '/api/v1' })

const port = 3333
try {
  await app.listen({ port })
  console.log(`Server running on http://localhost:${port}`)
  console.log(`Documentation running on http://localhost:${port}/api/docs`)
} catch (error) {
  app.log.error(error)
  process.exit(1)
}
