import type { ReactNode } from 'react'

type NodeDotProps = {
  // sm sits beside small mono text
  size?: 'sm' | 'md'
  // ms before it pops in, inside a Reveal
  delay?: number
  // Spacing and alignment only; the dot keeps its own size and color
  className?: string
}

// A graph node from the logo, used as a separator or the end of a drawn line
export const NodeDot = ({
  size = 'md',
  delay = 0,
  className,
}: NodeDotProps): ReactNode => {
  return (
    <span
      aria-hidden='true'
      className={`motion-pop inline-block shrink-0 rounded-full bg-primary-hover ${
        size === 'sm' ? 'size-1.5' : 'size-2'
      } ${className ?? ''}`}
      style={{ animationDelay: `${delay}ms` }}
    />
  )
}
