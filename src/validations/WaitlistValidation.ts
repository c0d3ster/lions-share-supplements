import z from 'zod'

// Fields the visitor fills in
export const waitlistFormSchema = z.object({
  email: z.string().trim().email('Enter a valid email address').max(255),
  consent: z
    .boolean()
    .refine((value) => value, 'Please agree to receive waitlist emails'),
  // Honeypot, left empty by real visitors
  website: z.string().max(255).optional(),
})

export type WaitlistFormData = z.infer<typeof waitlistFormSchema>

// What the server accepts: the form fields plus the page the form was on
export const joinWaitlistSchema = waitlistFormSchema.extend({
  sourcePage: z.string().startsWith('/').max(255),
})
