import type { ReactNode } from 'react'

import {
  ECHO_CYCLE_MS,
  EYEBALL_FADE_MS,
  lionLogoGraph,
  SPREAD_END_MS,
  VIEW_BOX,
} from './lionLogoGraph'

type LionLogoAnimatedProps = {
  className?: string
}

const POP_MS = 420
// The pupils blink every 7 s (logo-blink in global.css), first just after the draw
const BLINK_START_MS = SPREAD_END_MS + 1500

const ms = (value: number): string => `${Math.round(value)}ms`

// Two animations on one element: the draw-in, then the idle swell
const timing = (
  delay: number,
  duration: number,
  echoDelay: number
): { animationDelay: string; animationDuration: string } => ({
  animationDelay: `${ms(delay)}, ${ms(echoDelay)}`,
  animationDuration: `${ms(duration)}, ${ms(ECHO_CYCLE_MS)}`,
})

// The lion mark drawn as a graph traversal: the pupils open, the eyeballs fade in,
// then lines and nodes spread outward; once drawn, a gentle swell replays the spread
// from the eyes every cycle while the pupils blink
export const LionLogoAnimated = ({
  className,
}: LionLogoAnimatedProps): ReactNode => {
  const { nodes, edges, eyes } = lionLogoGraph

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox={VIEW_BOX}
      role='img'
      aria-label="Lion's Share mark, a lion head drawn as a molecular diagram"
      className={`logo-idle ${className ?? ''}`}
    >
      <g
        fill='none'
        stroke='currentColor'
        strokeWidth={2.6}
        strokeLinecap='round'
      >
        {edges.map(({ from, to, delay, duration, fade, echoDelay }) => (
          <line
            key={`${from.x},${from.y}-${to.x},${to.y}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            pathLength={1}
            className={fade ? 'logo-fade' : 'logo-edge'}
            style={timing(delay, duration, echoDelay)}
          />
        ))}
      </g>
      <g fill='currentColor'>
        {nodes.map(({ x, y, delay, fade, echoDelay }) => (
          <circle
            key={`${x},${y}`}
            cx={x}
            cy={y}
            r={4.4}
            className={fade ? 'logo-fade' : 'logo-node'}
            style={timing(delay, fade ? EYEBALL_FADE_MS : POP_MS, echoDelay)}
          />
        ))}
        {eyes.map(({ x, y, delay }) => (
          <circle
            key={`eye-${x},${y}`}
            cx={x}
            cy={y}
            r={7}
            className='logo-eye'
            style={{ animationDelay: `${ms(delay)}, ${ms(BLINK_START_MS)}` }}
          />
        ))}
      </g>
    </svg>
  )
}
