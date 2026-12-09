import { describe, expect, it } from 'vitest'

import { RateLimiter } from './RateLimit'

describe('RateLimiter', () => {
  it('blocks calls over the limit within the window', () => {
    const limiter = new RateLimiter(2, 1000)

    expect(limiter.consume('a', 0)).toBe(true)
    expect(limiter.consume('a', 1)).toBe(true)
    expect(limiter.consume('a', 2)).toBe(false)
  })

  it('tracks keys separately', () => {
    const limiter = new RateLimiter(1, 1000)

    expect(limiter.consume('a', 0)).toBe(true)
    expect(limiter.consume('b', 0)).toBe(true)
  })

  it('allows calls again after the window', () => {
    const limiter = new RateLimiter(1, 1000)

    limiter.consume('a', 0)

    expect(limiter.consume('a', 500)).toBe(false)
    expect(limiter.consume('a', 1000)).toBe(true)
  })
})
