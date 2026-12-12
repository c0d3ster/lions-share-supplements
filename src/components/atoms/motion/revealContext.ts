import { createContext, use } from 'react'

// null outside a Reveal, so motion that needs one stays still
export const RevealContext = createContext<boolean | null>(null)

export const useRevealed = (): boolean | null => use(RevealContext)
