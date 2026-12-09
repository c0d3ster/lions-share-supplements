import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { WaitlistSignupRecord } from '@/models'
import type { EmailService } from '@/services/EmailService'

import { db } from '@/libs/DB'
import { logger } from '@/libs/Logger'

import { generateLaunchCode, WaitlistService } from './WaitlistService'

vi.mock('@/models', () => ({
  schemas: { waitlistSignups: { email: 'email', id: 'id' } },
}))
vi.mock('@/libs/DB', () => ({
  db: {
    query: { waitlistSignups: { findFirst: vi.fn() } },
    insert: vi.fn(),
    update: vi.fn(),
  },
}))

const LAUNCH_CODE_RE = /^LION-[A-HJKMNP-Z2-9]{8}$/

const record = (
  overrides: Partial<WaitlistSignupRecord> = {}
): WaitlistSignupRecord => ({
  id: 'signup-1',
  email: 'jane@example.com',
  consentAt: new Date('2026-12-08T00:00:00Z'),
  sourcePage: '/',
  launchCode: 'LION-ABCD2345',
  confirmationSentAt: null,
  createdAt: new Date('2026-12-08T00:00:00Z'),
  ...overrides,
})

const input = {
  email: 'Jane@Example.com',
  consent: true,
  sourcePage: '/',
}

const findFirst = vi.mocked(db.query.waitlistSignups.findFirst)
const returning = vi.fn()
const values = vi.fn(() => ({
  onConflictDoNothing: () => ({ returning }),
}))
const updateReturning = vi.fn()
const set = vi.fn(() => ({
  where: () => ({ returning: updateReturning }),
}))

describe('generateLaunchCode', () => {
  it('builds a LION- code from unambiguous characters', () => {
    expect(generateLaunchCode()).toMatch(LAUNCH_CODE_RE)
  })

  it('draws each character separately', () => {
    // A loop, not Array.from with a callback: e18e/prefer-array-fill autofixes that
    // into .fill(generateLaunchCode()), which repeats one code
    const codes: string[] = []
    for (let i = 0; i < 20; i++) codes.push(generateLaunchCode())
    const varied = codes.some((code) => new Set(code.slice(5)).size > 1)

    expect(varied).toBe(true)
    expect(new Set(codes).size).toBe(codes.length)
  })
})

describe('WaitlistService', () => {
  const sendWaitlistConfirmation = vi.fn()
  const emailService = { sendWaitlistConfirmation } as unknown as EmailService
  const service = new WaitlistService(emailService)

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(db.insert).mockReturnValue({ values } as never)
    vi.mocked(db.update).mockReturnValue({ set } as never)
  })

  it('stores a new signup with a lowercased email and sends the confirmation', async () => {
    findFirst.mockResolvedValue(undefined)
    returning.mockResolvedValue([record()])
    sendWaitlistConfirmation.mockResolvedValue(true)
    updateReturning.mockResolvedValue([
      record({ confirmationSentAt: new Date() }),
    ])

    const result = await service.joinWaitlist(input)

    expect(values).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'jane@example.com',
        sourcePage: '/',
        consentAt: expect.any(Date),
        launchCode: expect.stringMatching(LAUNCH_CODE_RE),
      })
    )
    expect(sendWaitlistConfirmation).toHaveBeenCalledWith({
      to: 'jane@example.com',
      launchCode: 'LION-ABCD2345',
    })
    expect(set).toHaveBeenCalledWith({ confirmationSentAt: expect.any(Date) })
    expect(result).toEqual({
      id: 'signup-1',
      email: 'jane@example.com',
      launchCode: 'LION-ABCD2345',
      createdAt: '2026-12-08T00:00:00.000Z',
      confirmationSent: true,
    })
  })

  it('hides the code for a repeat email whose confirmation already went out', async () => {
    findFirst.mockResolvedValue(record({ confirmationSentAt: new Date() }))

    const result = await service.joinWaitlist(input)

    expect(db.insert).not.toHaveBeenCalled()
    expect(sendWaitlistConfirmation).not.toHaveBeenCalled()
    expect(result.launchCode).toBeUndefined()
    expect(result.confirmationSent).toBe(true)
  })

  it('re-sends the confirmation for a repeat email that never got one', async () => {
    findFirst.mockResolvedValue(record())
    sendWaitlistConfirmation.mockResolvedValue(true)
    updateReturning.mockResolvedValue([
      record({ confirmationSentAt: new Date() }),
    ])

    const result = await service.joinWaitlist(input)

    expect(sendWaitlistConfirmation).toHaveBeenCalledWith({
      to: 'jane@example.com',
      launchCode: 'LION-ABCD2345',
    })
    expect(result.launchCode).toBeUndefined()
    expect(result.confirmationSent).toBe(true)
  })

  it('hides the code when a concurrent signup takes the email', async () => {
    findFirst
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(
        record({
          launchCode: 'LION-WINNER22',
          confirmationSentAt: new Date(),
        })
      )
    returning.mockResolvedValue([])

    const result = await service.joinWaitlist(input)

    expect(db.insert).toHaveBeenCalledTimes(1)
    expect(sendWaitlistConfirmation).not.toHaveBeenCalled()
    expect(result.launchCode).toBeUndefined()
  })

  it('ignores a filled honeypot without touching the database', async () => {
    const result = await service.joinWaitlist({ ...input, website: 'spam' })

    expect(findFirst).not.toHaveBeenCalled()
    expect(db.insert).not.toHaveBeenCalled()
    expect(sendWaitlistConfirmation).not.toHaveBeenCalled()
    expect(result.confirmationSent).toBe(true)
  })

  it('retries with a new code on a launch code collision', async () => {
    findFirst.mockResolvedValue(undefined)
    returning.mockResolvedValueOnce([]).mockResolvedValueOnce([record()])
    sendWaitlistConfirmation.mockResolvedValue(false)

    const result = await service.joinWaitlist(input)

    expect(db.insert).toHaveBeenCalledTimes(2)
    expect(result.confirmationSent).toBe(false)
  })

  it('gives up after repeated code collisions', async () => {
    findFirst.mockResolvedValue(undefined)
    returning.mockResolvedValue([])

    await expect(service.joinWaitlist(input)).rejects.toThrow(
      'Failed to join waitlist'
    )
    expect(db.insert).toHaveBeenCalledTimes(3)
  })

  it('keeps the row and leaves confirmationSentAt null when the email fails', async () => {
    findFirst.mockResolvedValue(undefined)
    returning.mockResolvedValue([record()])
    sendWaitlistConfirmation.mockRejectedValue(new Error('resend down'))

    const result = await service.joinWaitlist(input)

    expect(db.update).not.toHaveBeenCalled()
    expect(logger.error).toHaveBeenCalledWith(
      'Failed to send waitlist confirmation',
      { error: 'Error: resend down', signupId: 'signup-1' }
    )
    expect(result).toMatchObject({
      launchCode: 'LION-ABCD2345',
      confirmationSent: false,
    })
  })

  it('skips the timestamp when email is not configured', async () => {
    findFirst.mockResolvedValue(undefined)
    returning.mockResolvedValue([record()])
    sendWaitlistConfirmation.mockResolvedValue(false)

    await service.joinWaitlist(input)

    expect(db.update).not.toHaveBeenCalled()
  })

  it.each([
    { ...input, consent: false },
    { ...input, email: 'not-an-email' },
    { ...input, sourcePage: 'https://evil.test' },
  ])('rejects invalid input %#', async (bad) => {
    await expect(service.joinWaitlist(bad)).rejects.toThrow(
      'Invalid waitlist signup'
    )
    expect(findFirst).not.toHaveBeenCalled()
  })
})
