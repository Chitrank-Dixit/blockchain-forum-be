CREATE TABLE IF NOT EXISTS "users" (
	"address" varchar(42) PRIMARY KEY NOT NULL,
	"reputation" integer DEFAULT 0,
	"posts_created" integer DEFAULT 0,
	"comments_created" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "posts" (
	"id" serial PRIMARY KEY NOT NULL,
	"author" varchar(42) NOT NULL,
	"title" varchar(200) NOT NULL,
	"content" text NOT NULL,
	"ipfs_hash" varchar(64) NOT NULL,
	"votes_for" integer DEFAULT 0,
	"votes_against" integer DEFAULT 0,
	"status" varchar(20) DEFAULT 'pending' NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "comments" (
	"id" serial PRIMARY KEY NOT NULL,
	"post_id" integer NOT NULL,
	"parent_comment_id" integer,
	"author" varchar(42) NOT NULL,
	"content" text NOT NULL,
	"votes_for" integer DEFAULT 0,
	"votes_against" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "votes" (
	"id" serial PRIMARY KEY NOT NULL,
	"post_id" integer NOT NULL,
	"voter" varchar(42) NOT NULL,
	"direction" smallint NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_users_reputation" ON "users" ("reputation");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_posts_author" ON "posts" ("author");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_posts_status" ON "posts" ("status");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_posts_created_at" ON "posts" ("created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_comments_post_id" ON "comments" ("post_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_comments_author" ON "comments" ("author");--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "comments" ADD CONSTRAINT "comments_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "uq_votes_post_voter" ON "votes" ("post_id","voter");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_votes_post_id" ON "votes" ("post_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_votes_voter" ON "votes" ("voter");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_votes_created_at" ON "votes" ("created_at");
