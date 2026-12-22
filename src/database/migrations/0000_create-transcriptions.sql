-- IF NOT EXISTS: bancos criados com o postgrator já têm esta tabela
CREATE TABLE IF NOT EXISTS "transcriptions" (
	"id" text PRIMARY KEY NOT NULL,
	"youtube_url" text NOT NULL,
	"youtube_id" text NOT NULL,
	"content" text NOT NULL,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
