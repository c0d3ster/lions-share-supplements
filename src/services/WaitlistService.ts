import { eq } from 'drizzle-orm'
import { GraphQLError } from 'graphql'
import { randomInt } from 'node:crypto'

import type { JoinWaitlistInput, WaitlistSignup } from '@/graphql/schema'
import type { WaitlistSignupRecord } from '@/models'
import type { EmailService } from '@/services/EmailService'

import { db } from '@/libs/DB'
import { logger } from '@/libs/Logger'
import { schemas } from '@/models'
import { joinWaitlistSchema } from '@/validations'

// No 0/O or 1/I/L, so a code read off a phone screen types back correctly
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const CODE_LENGTH = 8
const MAX_INSERT_ATTEMPTS = 3

export const generateLaunchCode = (): string => {
  let code = 'LION-'
  for (let i = 0; i < CODE_LENGTH; i++) {
    code += CODE_ALPHABET.charAt(randomInt(CODE_ALPHABET.length))
  }
  return code
}

const toNewSignup = (record: WaitlistSignupRecord): WaitlistSignup => ({
  id: record.id,
  email: record.email,
  launchCode: record.launchCode,
  createdAt: record.createdAt.toISOString(),
  confirmationSent: record.confirmationSentAt != null,
})

// A repeat signup must not reveal that the email is already a member or its code,
// since anyone can type any address. The code only goes to that inbox.
const toRepeatSignup = (
  record: WaitlistSignupRecord,
  confirmationSent: boolean
): WaitlistSignup => ({
  id: record.id,
  email: record.email,
  createdAt: new Date().toISOString(),
  confirmationSent,
})

// Returned for honeypot hits: looks like a signup, writes and sends nothing
const toDecoySignup = (email: string): WaitlistSignup => ({
  id: 'decoy',
  email,
  createdAt: new Date().toISOString(),
  confirmationSent: true,
})

export class WaitlistService {
  constructor(private emailService: EmailService) {}

  async joinWaitlist(input: JoinWaitlistInput): Promise<WaitlistSignup> {
    const parsed = joinWaitlistSchema.safeParse(input)
    if (!parsed.success) {
      throw new GraphQLError('Invalid waitlist signup', {
        extensions: { code: 'BAD_USER_INPUT' },
      })
    }

    const email = parsed.data.email.toLowerCase()
    if (input.website) return toDecoySignup(email)

    const existing = await this.findByEmail(email)
    if (existing) return this.handleRepeat(existing)

    const { record, alreadyJoined } = await this.insertSignup(
      email,
      parsed.data.sourcePage
    )
    if (alreadyJoined) return this.handleRepeat(record)

    return toNewSignup(await this.sendConfirmation(record))
  }

  // Re-sends the confirmation only if the first one never went out
  private async handleRepeat(
    record: WaitlistSignupRecord
  ): Promise<WaitlistSignup> {
    if (record.confirmationSentAt) return toRepeatSignup(record, true)

    const confirmed = await this.sendConfirmation(record)
    return toRepeatSignup(confirmed, confirmed.confirmationSentAt != null)
  }

  private async findByEmail(
    email: string
  ): Promise<WaitlistSignupRecord | undefined> {
    return db.query.waitlistSignups.findFirst({
      where: eq(schemas.waitlistSignups.email, email),
    })
  }

  // Inserts with a fresh code. A conflict is either a concurrent signup for the same
  // email (return that row) or a launch code collision (retry with a new code).
  private async insertSignup(
    email: string,
    sourcePage: string
  ): Promise<{ record: WaitlistSignupRecord, alreadyJoined: boolean }> {
    for (let attempt = 1; attempt <= MAX_INSERT_ATTEMPTS; attempt++) {
      const [inserted] = await db
        .insert(schemas.waitlistSignups)
        .values({
          email,
          sourcePage,
          consentAt: new Date(),
          launchCode: generateLaunchCode(),
        })
        .onConflictDoNothing()
        .returning()

      if (inserted) return { record: inserted, alreadyJoined: false }

      const existing = await this.findByEmail(email)
      if (existing) return { record: existing, alreadyJoined: true }
    }

    logger.error('Could not mint a unique launch code', { sourcePage })
    throw new GraphQLError('Failed to join waitlist', {
      extensions: { code: 'WAITLIST_SIGNUP_FAILED' },
    })
  }

  // The signup stands even when the email fails: log it and leave confirmationSentAt null
  private async sendConfirmation(
    record: WaitlistSignupRecord
  ): Promise<WaitlistSignupRecord> {
    try {
      const sent = await this.emailService.sendWaitlistConfirmation({
        to: record.email,
        launchCode: record.launchCode,
      })
      if (!sent) return record

      const [updated] = await db
        .update(schemas.waitlistSignups)
        .set({ confirmationSentAt: new Date() })
        .where(eq(schemas.waitlistSignups.id, record.id))
        .returning()
      return updated ?? record
    } catch (error) {
      logger.error('Failed to send waitlist confirmation', {
        error: String(error),
        signupId: record.id,
      })
      return record
    }
  }
}
