import type { Resend } from 'resend'

import { Env } from '@/libs/Env'
import { logger } from '@/libs/Logger'

const AMP_RE = /&/g
const LT_RE = /</g
const GT_RE = />/g
const QUOT_RE = /"/g
const APOS_RE = /'/g
const NL_RE = /\n/g

export class EmailService {
  constructor(private resend: Resend | null) {}

  /**
   * Escape HTML to prevent XSS attacks
   */
  private escapeHtml(text: string): string {
    return text
      .replace(AMP_RE, '&amp;')
      .replace(LT_RE, '&lt;')
      .replace(GT_RE, '&gt;')
      .replace(QUOT_RE, '&quot;')
      .replace(APOS_RE, '&#039;')
  }

  /**
   * Send contact form notification email
   */
  async sendContactFormEmail(data: {
    name: string
    email: string
    subject: string
    message: string
  }): Promise<void> {
    if (!this.resend) {
      logger.warn('Resend not configured - skipping email send', {
        subject: data.subject,
      })
      return
    }

    try {
      await this.resend.emails.send({
        from: 'Contact Form <onboarding@resend.dev>', // Replace with your verified domain
        to: Env.SUPPORT_EMAIL,
        replyTo: data.email,
        subject: `Contact Form: ${this.escapeHtml(data.subject)}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>From:</strong> ${this.escapeHtml(data.name)} (${this.escapeHtml(data.email)})</p>
          <p><strong>Subject:</strong> ${this.escapeHtml(data.subject)}</p>
          <p><strong>Message:</strong></p>
          <p>${this.escapeHtml(data.message).replace(NL_RE, '<br>')}</p>
        `,
      })

      logger.info('Contact form email sent successfully', {
        to: data.email,
        subject: data.subject,
      })
    } catch (error) {
      logger.error('Failed to send contact form email', {
        error: String(error),
        subject: data.subject,
      })
      throw error
    }
  }

  /**
   * Send the waitlist confirmation with the visitor's launch code.
   * Returns false when email is not configured, throws when Resend rejects it.
   */
  async sendWaitlistConfirmation(data: {
    to: string
    launchCode: string
  }): Promise<boolean> {
    if (!this.resend || !Env.WAITLIST_FROM_EMAIL) {
      logger.warn('Waitlist email not configured - skipping email send', {
        hasResend: Boolean(this.resend),
        hasFromEmail: Boolean(Env.WAITLIST_FROM_EMAIL),
      })
      return false
    }

    const launchCode = this.escapeHtml(data.launchCode)
    // Placeholder copy: final wording is a human step before launch
    const { error } = await this.resend.emails.send({
      from: Env.WAITLIST_FROM_EMAIL,
      to: data.to,
      subject: "You're on the Lion's Share waitlist",
      html: `
        <h2>You're on the list</h2>
        <p>Thanks for joining the Lion's Share waitlist. We'll email you when the blends launch.</p>
        <p>Your launch code: <strong>${launchCode}</strong></p>
        <p>It takes 10% off your first order at launch.</p>
      `,
      text: `You're on the list. Thanks for joining the Lion's Share waitlist. We'll email you when the blends launch.\n\nYour launch code: ${data.launchCode}\nIt takes 10% off your first order at launch.`,
    })

    if (error) {
      throw new Error(`Resend rejected waitlist email: ${error.message}`)
    }

    return true
  }
}
