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
    }),
})
