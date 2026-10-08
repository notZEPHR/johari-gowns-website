CREATE TYPE "public"."message_subject" AS ENUM('collections', 'appointment', 'gown', 'general', 'other');--> statement-breakpoint
CREATE TABLE "appointment" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"firstName" text NOT NULL,
	"lastName" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"date" date NOT NULL,
	"time" text NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "appointment" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "business_hours" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"day_of_week" smallint NOT NULL,
	"time_slot" time NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "business_hours_day_of_week_check" CHECK ("business_hours"."day_of_week" BETWEEN 0 AND 6)
);
--> statement-breakpoint
ALTER TABLE "business_hours" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "contact_message" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"firstName" text NOT NULL,
	"lastName" text NOT NULL,
	"email" text NOT NULL,
	"phone" text,
	"subject" "message_subject" NOT NULL,
	"message" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "contact_message" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE UNIQUE INDEX "idx_appointment_date_time" ON "appointment" USING btree ("date","time");--> statement-breakpoint
CREATE UNIQUE INDEX "uniq_business_hours_day_time" ON "business_hours" USING btree ("day_of_week","time_slot");--> statement-breakpoint
CREATE INDEX "contact_message_created_at_idx" ON "contact_message" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "contact_message_subject_idx" ON "contact_message" USING btree ("subject");--> statement-breakpoint
CREATE INDEX "contact_message_email_idx" ON "contact_message" USING btree ("email");--> statement-breakpoint
CREATE VIEW "public"."appointment_availability" AS (select "date", "time" from "appointment");--> statement-breakpoint
CREATE POLICY "Allow public inserts" ON "appointment" AS PERMISSIVE FOR INSERT TO "anon" WITH CHECK (TRUE);--> statement-breakpoint
CREATE POLICY "anyone can view business hours" ON "business_hours" AS PERMISSIVE FOR SELECT TO "anon", "authenticated" USING (TRUE);--> statement-breakpoint
CREATE POLICY "Anyone can submit contact messages" ON "contact_message" AS PERMISSIVE FOR INSERT TO "anon" WITH CHECK (true);