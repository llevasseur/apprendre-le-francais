CREATE TYPE "public"."progress_kind" AS ENUM('verb', 'pronoun', 'word');--> statement-breakpoint
CREATE TABLE "learners" (
	"id" text PRIMARY KEY NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_seen_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "progress" (
	"learner_id" text NOT NULL,
	"kind" "progress_kind" NOT NULL,
	"item_id" text NOT NULL,
	"status" text DEFAULT 'known' NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "progress_learner_id_kind_item_id_pk" PRIMARY KEY("learner_id","kind","item_id")
);
--> statement-breakpoint
ALTER TABLE "progress" ADD CONSTRAINT "progress_learner_id_learners_id_fk" FOREIGN KEY ("learner_id") REFERENCES "public"."learners"("id") ON DELETE cascade ON UPDATE no action;