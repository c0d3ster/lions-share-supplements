import type { NextRequest } from 'next/server'

import { auth } from '@clerk/nextjs/server'
import { eq } from 'drizzle-orm'

import { db } from '@/libs/DB'
import { logger } from '@/libs/Logger'
import { schemas } from '@/models'

export type GraphQLContext = {
  userId?: string
  user?: typeof schemas.users.$inferSelect | null
  db: typeof db
  schemas: typeof schemas
  req: NextRequest
}

type AuthContext = Pick<GraphQLContext, 'user' | 'userId'>

// Resolves the signed-in user, degrading to a partial or empty result on failure
const getAuthContext = async (): Promise<AuthContext> => {
  if (!process.env.CLERK_SECRET_KEY) return {}

  try {
    const { userId } = await auth()

    if (!userId) return {}

    // Get user from database
    try {
      const user = await db.query.users.findFirst({
        where: eq(schemas.users.clerkId, userId),
      })

      return user ? { userId, user } : { userId }
    } catch (error) {
      // Preserve userId even if DB query fails
      logger.error('Database query failed in GraphQL context', {
        error: String(error),
        userId,
      })
      return { userId }
    }
  } catch (error) {
    // Auth failed, return empty context
    logger.error('Authentication failed in GraphQL context', {
      error: String(error),
    })
    return {}
  }
}

export const createContext = async (
  req: NextRequest
): Promise<GraphQLContext> => ({
  db,
  schemas,
  req,
  ...(await getAuthContext()),
})
