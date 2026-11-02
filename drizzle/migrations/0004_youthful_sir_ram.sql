CREATE TABLE "email_address_status" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"inactive" boolean DEFAULT false NOT NULL,
	"can_activate" boolean DEFAULT false NOT NULL,
	"suppressed" boolean DEFAULT false NOT NULL,
	"suppression_reason" text,
	"last_event_type" text,
	"spam_complained_at" timestamp with time zone,
	"changed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "email_address_status_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "email_address_status" ENABLE ROW LEVEL SECURITY;