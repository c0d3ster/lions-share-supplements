import type { ReactNode } from 'react'

import type { BlendSlug } from '@/content/blends'

import { centerNode, parseSegments, spreadDrawing } from './graphDrawing'
import { MOLECULES } from './molecules'

type MoleculeDiagramProps = {
  slug: BlendSlug
  // sm for cards and research headings, lg beside a blend page title
  size?: 'sm' | 'lg'
  // When it starts drawing, in ms after mount (or after its Reveal plays)
  startMs?: number
  durationMs?: number
  className?: string
}

// Line weight in the molecule's own units, heavier when it renders small
const WEIGHT = {
  sm: { stroke: 6, node: 7 },
  lg: { stroke: 4.2, node: 5.4 },
}

const ms = (value: number): string => `${Math.round(value)}ms`

// A blend's anchor molecule, drawn bond by bond out from its middle atom like the lion
export const MoleculeDiagram = ({
  slug,
  size = 'sm',
  startMs = 0,
  durationMs = 1400,
  className,
}: MoleculeDiagramProps): ReactNode => {
  const { name, viewBox, bonds } = MOLECULES[slug]
  const segments = parseSegments(bonds)
  const { nodes, edges } = spreadDrawing({
    segments,
    seeds: centerNode(segments),
    startMs,
    endMs: startMs + durationMs,
  })
  const { stroke, node } = WEIGHT[size]

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox={viewBox}
      role='img'
      aria-label={`${name} molecule`}
      className={className}
    >
      <g
        fill='none'
        stroke='currentColor'
        strokeWidth={stroke}
        strokeLinecap='round'
      >
        {edges.map(({ from, to, delay, duration }) => (
          <line
            key={`${from.x},${from.y}-${to.x},${to.y}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            pathLength={1}
            className='logo-edge'
            style={{
              animationDelay: ms(delay),
              animationDuration: ms(duration),
            }}
          />
        ))}
      </g>
      <g fill='currentColor'>
        {nodes.map(({ x, y, delay }) => (
          <circle
            key={`${x},${y}`}
            cx={x}
            cy={y}
            r={node}
            className='logo-node'
            style={{ animationDelay: ms(delay) }}
          />
        ))}
      </g>
    </svg>
  )
}
