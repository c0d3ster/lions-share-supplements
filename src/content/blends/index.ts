import type { Blend } from './types'

import { cognition } from './cognition'
import { drive } from './drive'
import { guardian } from './guardian'
import { recover } from './recover'

export type * from './types'

// Canvas order: Drive, Recover, Cognition, Guardian
export const blends: Blend[] = [drive, recover, cognition, guardian]

export const getBlend = (slug: string): Blend | undefined =>
  blends.find((blend) => blend.slug === slug)
