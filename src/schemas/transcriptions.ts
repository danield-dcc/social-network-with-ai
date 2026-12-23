import { z } from 'zod'
import { extractYoutubeId } from '../utils/youtube.ts'

const YOUTUBE_HOSTNAME = /^((www|m|music)\.)?youtube\.com$|^youtu\.be$/
const YOUTUBE_ID = /^[\w-]{11}$/

export const createTranscriptionBodySchema = z.object({
  url: z
    .url({
      protocol: /^https?$/,
      hostname: YOUTUBE_HOSTNAME,
      error: 'Must be a valid YouTube URL',
      // Interrompe aqui: o refine abaixo só pode receber uma URL válida
      abort: true,
    })
    .refine((url) => YOUTUBE_ID.test(extractYoutubeId(url)), {
      error: 'URL must contain a valid YouTube video ID',
    })
    // O domínio e o ID não aparecem no JSON Schema gerado, por isso são descritos aqui
    .meta({
      description:
        'URL http(s) de um vídeo do YouTube com ID de 11 caracteres. ' +
        'Formatos aceitos: youtube.com/watch?v=ID, youtu.be/ID, youtube.com/shorts/ID, ' +
        'youtube.com/embed/ID e youtube.com/live/ID',
      example: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    }),
})

export const transcriptionSchema = z.object({
  id: z.string().describe('Identificador da transcrição'),
  youtube_url: z.string().describe('URL do vídeo informada na criação'),
  youtube_id: z.string().describe('ID do vídeo no YouTube'),
  content: z.string().describe('Texto da transcrição'),
  created_by: z.string().describe('ID do usuário que criou a transcrição'),
  created_at: z.date().describe('Data de criação'),
  updated_at: z.date().describe('Data da última atualização'),
})

export const listTranscriptionsResponseSchema = z.array(transcriptionSchema)
