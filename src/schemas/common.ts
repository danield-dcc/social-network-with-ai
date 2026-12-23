import { z } from 'zod'

export const messageResponseSchema = z.object({
  message: z.string().describe('Mensagem de resultado da operação'),
})

// Mesmo formato dos erros gerados pelo Fastify
export const errorResponseSchema = z.object({
  statusCode: z.number().describe('Código de status HTTP'),
  code: z.string().optional().describe('Código interno do erro, quando houver'),
  error: z.string().describe('Nome do status HTTP'),
  message: z.string().describe('Descrição do erro'),
})
