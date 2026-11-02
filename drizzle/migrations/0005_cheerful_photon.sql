ALTER TABLE "email_message" ADD COLUMN "appointment_id" uuid;--> statement-breakpoint
ALTER TABLE "email_message" ADD COLUMN "contact_message_id" uuid;--> statement-breakpoint
ALTER TABLE "email_message" ADD COLUMN "email_type" text;--> statement-breakpoint
ALTER TABLE "email_message" ADD CONSTRAINT "email_message_appointment_id_appointment_id_fk" FOREIGN KEY ("appointment_id") REFERENCES "public"."appointment"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "email_message" ADD CONSTRAINT "email_message_contact_message_id_contact_message_id_fk" FOREIGN KEY ("contact_message_id") REFERENCES "public"."contact_message"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "email_message_appointment_idx" ON "email_message" USING btree ("appointment_id");--> statement-breakpoint
CREATE INDEX "email_message_contact_idx" ON "email_message" USING btree ("contact_message_id");--> statement-breakpoint
ALTER TABLE "email_message" ADD CONSTRAINT "email_message_single_parent_chk" CHECK (not ("email_message"."appointment_id" is not null and "email_message"."contact_message_id" is not null));