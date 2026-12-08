// Service instances with dependency injection
import { Resend } from 'resend'

import { Env } from '@/libs/Env'

import { BillingService } from './BillingService'
import { ContactService } from './ContactService'
import { EmailService } from './EmailService'
import { UserService } from './UserService'
import { WaitlistService } from './WaitlistService'

// Create services with their dependencies
const resend = Env.RESEND_API_KEY ? new Resend(Env.RESEND_API_KEY) : null
const emailService = new EmailService(resend)
const contactService = new ContactService(emailService)
const userService = new UserService()
const billingService = new BillingService(userService)
const waitlistService = new WaitlistService(emailService)

export const services = {
  billingService,
  contactService,
  userService,
  waitlistService,
}

// Export types for dependency injection
export type { BillingService }
export type { ContactService }
export type { UserService }
export type { WaitlistService }
