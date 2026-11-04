CREATE TABLE "sms_message" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"message_sid" text NOT NULL,
	"messaging_service_sid" text,
	"recipient" text NOT NULL,
	"sender" text,
	"num_segments" integer,
	"status" text DEFAULT 'queued' NOT NULL,
	"error_code" integer,
	"error_message" text,
	"sms_type" text,
	"content_sid" text,
	"appointment_id" uuid,
	"contact_message_id" uuid,
	"content_variables" jsonb,
	"attempt" integer DEFAULT 1 NOT NULL,
	"retry_of_id" uuid,
	"next_retry_at" timestamp with time zone,
	"sent_at" timestamp with time zone,
	"twilio_created_at" timestamp with time zone,
	"twilio_updated_at" timestamp with time zone,
	"delivered_at" timestamp with time zone,
	"failed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "sms_message_single_parent_chk" CHECK (not ("sms_message"."appointment_id" is not null and "sms_message"."contact_message_id" is not null))
);
--> statement-breakpoint
ALTER TABLE "sms_message" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "sms_message" ADD CONSTRAINT "sms_message_appointment_id_appointment_id_fk" FOREIGN KEY ("appointment_id") REFERENCES "public"."appointment"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sms_message" ADD CONSTRAINT "sms_message_contact_message_id_contact_message_id_fk" FOREIGN KEY ("contact_message_id") REFERENCES "public"."contact_message"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sms_message" ADD CONSTRAINT "sms_message_retry_of_id_sms_message_id_fk" FOREIGN KEY ("retry_of_id") REFERENCES "public"."sms_message"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "sms_message_sid_unique_idx" ON "sms_message" USING btree ("message_sid");--> statement-breakpoint
CREATE INDEX "sms_message_appointment_idx" ON "sms_message" USING btree ("appointment_id");--> statement-breakpoint
CREATE INDEX "sms_message_contact_idx" ON "sms_message" USING btree ("contact_message_id");--> statement-breakpoint
CREATE INDEX "sms_message_recipient_idx" ON "sms_message" USING btree ("recipient","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "sms_message_retry_due_idx" ON "sms_message" USING btree ("next_retry_at") WHERE next_retry_at is not null;--> statement-breakpoint
CREATE INDEX "sms_message_failed_idx" ON "sms_message" USING btree ("created_at" DESC NULLS LAST) WHERE status in ('failed', 'undelivered');--> statement-breakpoint
CREATE INDEX "sms_message_retry_of_idx" ON "sms_message" USING btree ("retry_of_id");