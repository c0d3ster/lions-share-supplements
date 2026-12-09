CREATE TABLE "waitlist_signups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" varchar(255) NOT NULL,
	"consent_at" timestamp NOT NULL,
	"source_page" varchar(255) NOT NULL,
	"launch_code" varchar(32) NOT NULL,
	"confirmation_sent_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "waitlist_signups_email_unique" UNIQUE("email"),
	CONSTRAINT "waitlist_signups_launch_code_unique" UNIQUE("launch_code")
);
