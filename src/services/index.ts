// Service instances with dependency injection
import { Resend } from 'resend'

import { Env } from '@/libs/Env'

import { BillingService } from './BillingService'
import { ContactService } from './ContactService'
import { EmailService } from './EmailService'
import { UserService } from './UserService'

// Create services with their dependencies
const resend = Env.RESEND_API_KEY ? new Resend(Env.RESEND_API_KEY) : null
const emailService = new EmailService(resend)
const contactService = new ContactService(emailService)
const userService = new UserService()
const billingService = new BillingService(userService)

export const services = {
  billingService,
  contactService,
  userService,
}

// Export types for dependency injection
export type { BillingService }
export type { ContactService }
export type { UserService }
