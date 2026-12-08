import { pgTable, timestamp, uuid, varchar } from 'drizzle-orm/pg-core'

// One row per email. WaitlistService lowercases the email before it gets here,
// so the unique constraint catches repeat signups in any letter case.
export const waitlistSignups = pgTable('waitlist_signups', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  consentAt: timestamp('consent_at', { mode: 'date' }).notNull(),
  sourcePage: varchar('source_page', { length: 255 }).notNull(),
  // Stored string until Stripe promotion codes take over (M8+)
  launchCode: varchar('launch_code', { length: 32 }).notNull().unique(),
  // Null until Resend accepts the confirmation email
  confirmationSentAt: timestamp('confirmation_sent_at', { mode: 'date' }),
  createdAt: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
})

export type WaitlistSignupRecord = typeof waitlistSignups.$inferSelect
