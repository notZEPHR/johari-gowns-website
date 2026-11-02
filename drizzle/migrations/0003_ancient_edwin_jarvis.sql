CREATE TABLE "email_message" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"message_id" text NOT NULL,
	"recipient" text NOT NULL,
	"sender" text,
	"status" text DEFAULT 'sent' NOT NULL,
	"type_code" integer,
	"type" text,
	"description" text,
	"details" text,
	"delivered_at" timestamp with time zone,
	"opened_at" timestamp with time zone,
	"bounced_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "email_message" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE UNIQUE INDEX "email_message_msg_recipient_unique_idx" ON "email_message" USING btree ("message_id","recipient");--> statement-breakpoint
CREATE INDEX "email_message_recipient_idx" ON "email_message" USING btree ("recipient","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "email_message_pending_idx" ON "email_message" USING btree ("created_at") WHERE status = 'sent';--> statement-breakpoint
CREATE INDEX "email_message_failed_idx" ON "email_message" USING btree ("created_at" DESC NULLS LAST) WHERE status = 'bounced';