import type { ReactNode } from 'react'

import { lionLogoGraph, VIEW_BOX } from './lionLogoGraph'

type LionLogoGhostProps = {
  // Run a wave out from the eyes along the drawing's timing
  wave?: boolean
  className?: string
}

const TWINKLE_MS = 5000

const ms = (value: number): string => `${Math.round(value)}ms`

// Spread twinkles across the cycle without them pulsing in step
const twinkleDelay = (index: number): string =>
  ms(-((index * 977) % TWINKLE_MS))

// A faint, decorative copy of the lion mark for dark backgrounds
export const LionLogoGhost = ({
  wave = false,
  className,
}: LionLogoGhostProps): ReactNode => {
  const { nodes, edges, eyes } = lionLogoGraph

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox={VIEW_BOX}
      aria-hidden='true'
      className={`${wave ? 'ghost-wave' : ''} ${className ?? ''}`}
    >
      <g
        fill='none'
        stroke='currentColor'
        strokeWidth={2.6}
        strokeLinecap='round'
      >
        {edges.map(({ from, to, delay, duration }) => (
          <line
            key={`${from.x},${from.y}-${to.x},${to.y}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            className='ghost-edge'
            style={{ animationDelay: ms(delay + duration / 2) }}
          />
        ))}
      </g>
      <g fill='currentColor'>
        {[...nodes, ...eyes].map(({ x, y, delay }, index) => (
          <g
            key={`${x},${y}`}
            className='ghost-twinkle'
            style={{ animationDelay: twinkleDelay(index) }}
          >
            <circle
              cx={x}
              cy={y}
              r={index < nodes.length ? 4.4 : 7}
              className='ghost-node'
              style={{ animationDelay: ms(delay) }}
            />
          </g>
        ))}
      </g>
    </svg>
  )
}
