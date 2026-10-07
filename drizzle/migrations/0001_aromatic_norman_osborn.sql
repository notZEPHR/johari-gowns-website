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
CREATE UNIQUE INDEX "uniq_business_hours_day_time" ON "business_hours" USING btree ("day_of_week","time_slot");--> statement-breakpoint
CREATE VIEW "public"."appointment_availability" AS (select "date", "time" from "appointment");--> statement-breakpoint
CREATE POLICY "anyone can view business hours" ON "business_hours" AS PERMISSIVE FOR SELECT TO "anon", "authenticated" USING (TRUE);
GRANT SELECT ON "appointment_availability" TO "anon", "authenticated";