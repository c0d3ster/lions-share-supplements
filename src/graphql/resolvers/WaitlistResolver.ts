import { GraphQLError } from 'graphql'
import { Arg, Ctx, Mutation, Resolver } from 'type-graphql'

import type { GraphQLContext } from '@/graphql/context'
import type { WaitlistService } from '@/services'

import { JoinWaitlistInput, WaitlistSignup } from '@/graphql/schema'
import { logger } from '@/libs/Logger'
import { RateLimiter } from '@/libs/RateLimit'

const MAX_SIGNUPS_PER_WINDOW = 5
const WINDOW_MS = 10 * 60 * 1000

// Module level so the count survives across requests on one server instance
const limiter = new RateLimiter(MAX_SIGNUPS_PER_WINDOW, WINDOW_MS)

const clientIp = (ctx: GraphQLContext): string => {
  const forwarded = ctx.req.headers.get('x-forwarded-for')
  return forwarded?.split(',')[0]?.trim() || 'unknown'
}

@Resolver()
export class WaitlistResolver {
  constructor(private waitlistService: WaitlistService) {}

  @Mutation(() => WaitlistSignup)
  async joinWaitlist(
    @Arg('input', () => JoinWaitlistInput) input: JoinWaitlistInput,
    @Ctx() ctx: GraphQLContext
  ): Promise<WaitlistSignup> {
    if (!limiter.consume(clientIp(ctx))) {
      throw new GraphQLError('Too many signups, try again later', {
        extensions: { code: 'RATE_LIMITED' },
      })
    }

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
