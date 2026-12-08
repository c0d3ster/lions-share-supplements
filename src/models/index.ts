import { subscriptions } from './subscriptions'
// Re-export for convenience
import { users } from './users'
import { waitlistSignups } from './waitlist'

// Export all enums
export * from './enums'
// Export all tables
export * from './subscriptions'
export * from './users'
export * from './waitlist'

export const schemas = {
  subscriptions,
  users,
  waitlistSignups,
}
