CREATE TYPE "public"."notification_type" AS ENUM('customer_appointment_confirmation', 'admin_appointment_alert', 'admin_contact_alert');--> statement-breakpoint
CREATE TABLE "notification_job" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reference_id" uuid NOT NULL,
	"notification_type" "notification_type" NOT NULL,
	"channel" "notification_enum" NOT NULL,
	"recipient" text,
	"payload" jsonb NOT NULL,
	"status" "notification_status" DEFAULT 'pending' NOT NULL,
	"attempts" integer DEFAULT 0 NOT NULL,
	"next_attempt_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_error" text,
	"provider_message_id" text,
	"sent_at" timestamp with time zone,
	"locked_at" timestamp with time zone DEFAULT now() NOT NULL,
	"idempotency_key" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "notification_job" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE UNIQUE INDEX "notification_job_idempotency_key_uidx" ON "notification_job" USING btree ("idempotency_key");--> statement-breakpoint
CREATE INDEX "notification_job_pending_idx" ON "notification_job" USING btree ("status","next_attempt_at");--> statement-breakpoint
CREATE INDEX "notification_job_reference_idx" ON "notification_job" USING btree ("reference_id");