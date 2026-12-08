import { Arg, Mutation, Resolver } from 'type-graphql'

import type { WaitlistService } from '@/services'

import { JoinWaitlistInput, WaitlistSignup } from '@/graphql/schema'
import { logger } from '@/libs/Logger'

@Resolver()
export class WaitlistResolver {
  constructor(private waitlistService: WaitlistService) {}

  @Mutation(() => WaitlistSignup)
  async joinWaitlist(
    @Arg('input', () => JoinWaitlistInput) input: JoinWaitlistInput
  ): Promise<WaitlistSignup> {
    try {
      return await this.waitlistService.joinWaitlist(input)
    } catch (error) {
      logger.error('Error in joinWaitlist mutation', {
        error: String(error),
        sourcePage: input.sourcePage,
      })
      throw error
    }
  }
}
