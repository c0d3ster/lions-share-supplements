import 'reflect-metadata'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { GraphQLContext } from '@/graphql/context'
import type { WaitlistService } from '@/services'

import { logger } from '@/libs/Logger'

import { WaitlistResolver } from './WaitlistResolver'

describe('WaitlistResolver', () => {
  const joinWaitlist = vi.fn()
  const resolver = new WaitlistResolver({
    joinWaitlist,
  } as unknown as WaitlistService)
  const ctxFor = (ip: string): GraphQLContext =>
    ({
      req: { headers: new Headers({ 'x-forwarded-for': ip }) },
    }) as unknown as GraphQLContext
  const ctx = ctxFor('1.1.1.1')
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
      confirmationSent: true,
    }
    joinWaitlist.mockResolvedValue(signup)

    await expect(resolver.joinWaitlist(input, ctx)).resolves.toBe(signup)
    expect(joinWaitlist).toHaveBeenCalledWith(input)
  })

  it('logs and rethrows service errors without the email', async () => {
    const error = new Error('db down')
    joinWaitlist.mockRejectedValue(error)

    await expect(resolver.joinWaitlist(input, ctx)).rejects.toBe(error)
    expect(logger.error).toHaveBeenCalledWith('Error in joinWaitlist mutation', {
      error: String(error),
      sourcePage: '/',
    })
  })

  it('rate limits repeated signups from one IP', async () => {
    joinWaitlist.mockResolvedValue({})
    const spamCtx = ctxFor('9.9.9.9')
    for (let i = 0; i < 5; i++) await resolver.joinWaitlist(input, spamCtx)

    await expect(resolver.joinWaitlist(input, spamCtx)).rejects.toThrow(
      'Too many signups'
    )
    await expect(
      resolver.joinWaitlist(input, ctxFor('8.8.8.8'))
    ).resolves.toBeDefined()
  })
})
