import type { Resend } from 'resend'

import { beforeEach, describe, expect, it, vi } from 'vitest'

import { EmailService } from './EmailService'

const mockEnv = vi.hoisted(() => ({
  WAITLIST_FROM_EMAIL: 'Lions Share <hello@test.com>' as string | undefined,
}))
vi.mock('@/libs/Env', () => ({ Env: mockEnv }))

describe('EmailService.sendWaitlistConfirmation', () => {
  const send = vi.fn()
  const resend = { emails: { send } } as unknown as Resend
  const data = { to: 'jane@example.com', launchCode: 'LION-ABCD2345' }

  beforeEach(() => {
    vi.clearAllMocks()
    mockEnv.WAITLIST_FROM_EMAIL = 'Lions Share <hello@test.com>'
  })

  it('sends the launch code from the waitlist address', async () => {
    send.mockResolvedValue({ data: { id: 'email-1' }, error: null })

    await expect(
      new EmailService(resend).sendWaitlistConfirmation(data)
    ).resolves.toBe(true)
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        from: 'Lions Share <hello@test.com>',
        to: 'jane@example.com',
        html: expect.stringContaining('LION-ABCD2345'),
      })
    )
  })

  it('throws when Resend rejects the email', async () => {
    send.mockResolvedValue({ data: null, error: { message: 'bad domain' } })

    await expect(
      new EmailService(resend).sendWaitlistConfirmation(data)
    ).rejects.toThrow('bad domain')
  })

  it('skips when Resend or the sender is not configured', async () => {
    mockEnv.WAITLIST_FROM_EMAIL = undefined

    await expect(
      new EmailService(resend).sendWaitlistConfirmation(data)
    ).resolves.toBe(false)
    await expect(
      new EmailService(null).sendWaitlistConfirmation(data)
    ).resolves.toBe(false)
    expect(send).not.toHaveBeenCalled()
  })
})
