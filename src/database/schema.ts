import { pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core'

// Propriedades em snake_case porque as linhas são devolvidas diretamente pela API
export const transcriptions = pgTable('transcriptions', {
  id: text().primaryKey(),
  youtube_url: text().notNull(),
  youtube_id: text().notNull(),
  content: text().notNull(),
  created_by: text().notNull(),
  created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updated_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
})
