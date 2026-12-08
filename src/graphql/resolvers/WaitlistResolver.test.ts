import 'reflect-metadata'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { WaitlistService } from '@/services'

import { logger } from '@/libs/Logger'

import { WaitlistResolver } from './WaitlistResolver'

describe('WaitlistResolver', () => {
  const joinWaitlist = vi.fn()
  const resolver = new WaitlistResolver({
    joinWaitlist,
  } as unknown as WaitlistService)
  const input = { email: 'jane@example.com', consent: true, sourcePage: '/' }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns the signup from the service', async () => {
    const signup = {
      id: '1',
      email: 'jane@example.com',
      launchCode: 'LION-ABCD2345',
      createdAt: '2026-12-08T00:00:00.000Z',
      alreadyJoined: false,
    }
    joinWaitlist.mockResolvedValue(signup)

    await expect(resolver.joinWaitlist(input)).resolves.toBe(signup)
    expect(joinWaitlist).toHaveBeenCalledWith(input)
  })

  it('logs and rethrows service errors without the email', async () => {
    const error = new Error('db down')
    joinWaitlist.mockRejectedValue(error)

    await expect(resolver.joinWaitlist(input)).rejects.toBe(error)
    expect(logger.error).toHaveBeenCalledWith('Error in joinWaitlist mutation', {
      error: String(error),
      sourcePage: '/',
    })
  })
})
