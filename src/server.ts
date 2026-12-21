import { validatorCompiler } from '@fastify/type-provider-zod'
import fastify from 'fastify'
import { apiRoutes } from './routes/index.ts'

const app = fastify({ logger: true })

app.setValidatorCompiler(validatorCompiler)

app.get('/', async () => {
  return { message: "API is running" }
})

app.register(apiRoutes, { prefix: '/api/v1' })

const port = 3333
try {
  await app.listen({ port })
  console.log(`Server running on http://localhost:${port}`)
} catch (error) {
  app.log.error(error)
  process.exit(1)
}
