CREATE TABLE "appointment_reminder" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"appointment_id" uuid NOT NULL,
	"kind" text DEFAULT 'sms_24h' NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"skip_reason" text,
	"appointment_starts_at" timestamp with time zone NOT NULL,
	"scheduled_for" timestamp with time zone NOT NULL,
	"processing_started_at" timestamp with time zone,
	"send_attempts" integer DEFAULT 0 NOT NULL,
	"last_error" text,
	"sms_message_id" uuid,
	"sent_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "appointment_reminder_status_chk" CHECK ("appointment_reminder"."status" in ('pending', 'processing', 'sent', 'skipped', 'failed'))
);
--> statement-breakpoint
ALTER TABLE "appointment_reminder" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "appointment_reminder" ADD CONSTRAINT "appointment_reminder_appointment_id_appointment_id_fk" FOREIGN KEY ("appointment_id") REFERENCES "public"."appointment"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointment_reminder" ADD CONSTRAINT "appointment_reminder_sms_message_id_sms_message_id_fk" FOREIGN KEY ("sms_message_id") REFERENCES "public"."sms_message"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "appointment_reminder_appt_kind_uq" ON "appointment_reminder" USING btree ("appointment_id","kind");--> statement-breakpoint
CREATE INDEX "appointment_reminder_due_idx" ON "appointment_reminder" USING btree ("scheduled_for") WHERE status in ('pending', 'processing');--> statement-breakpoint
CREATE INDEX "appointment_reminder_problem_idx" ON "appointment_reminder" USING btree ("created_at" DESC NULLS LAST) WHERE status in ('failed', 'skipped');