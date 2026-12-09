type Bucket = {
  count: number
  resetAt: number
}

// In-memory fixed window limiter. State is per server instance and resets on
// restart, so on serverless it is best effort. Swap for a shared store (Redis)
// if abuse shows up.
export class RateLimiter {
  private buckets = new Map<string, Bucket>()

  constructor(
    private limit: number,
    private windowMs: number
  ) {}

  // Returns true when the call is allowed
  consume(key: string, now: number = Date.now()): boolean {
    this.prune(now)
    const bucket = this.buckets.get(key)
    if (!bucket || bucket.resetAt <= now) {
      this.buckets.set(key, { count: 1, resetAt: now + this.windowMs })
      return true
    }
    if (bucket.count >= this.limit) return false

    bucket.count += 1
    return true
  }

  private prune(now: number): void {
    for (const [key, bucket] of this.buckets) {
      if (bucket.resetAt <= now) this.buckets.delete(key)
    }
  }
}
