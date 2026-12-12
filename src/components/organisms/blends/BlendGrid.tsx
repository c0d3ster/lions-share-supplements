import type { CSSProperties, ReactNode } from 'react'

import type { Blend } from '@/content/blends'

import { NodeDot } from '@/components/atoms'
import { BlendCard } from '@/components/molecules'
import { blends } from '@/content/blends'

const TIMES: { timeOfDay: Blend['timeOfDay']; label: string }[] = [
  { timeOfDay: 'AM', label: 'Morning' },
  { timeOfDay: 'PM', label: 'Night' },
]

const wait = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

type BlendGridProps = {
  // When the first column starts animating, inside a Reveal
  startMs?: number
}

// The four blends in morning and night columns, each label branching to its cards
export const BlendGrid = ({ startMs = 300 }: BlendGridProps): ReactNode => {
  return (
    <div className='grid items-start gap-6 lg:grid-cols-2'>
      {TIMES.map(({ timeOfDay, label }, column) => {
        const start = startMs + column * 150
        return (
          <div key={timeOfDay} className='flex flex-col gap-6'>
            <p className='flex items-center gap-3 font-mono text-[13px] tracking-[0.08em] text-primary-hover uppercase'>
              <NodeDot delay={start} />
              <span className='motion-fade' style={wait(start)}>
                {label}
              </span>
              <span
                aria-hidden='true'
                className='motion-draw-x h-px flex-1 bg-border-strong'
                style={wait(start + 100)}
              />
              <NodeDot delay={start + 800} />
            </p>
            {blends
              .filter((blend) => blend.timeOfDay === timeOfDay)
              .map((blend, row) => (
                <div
                  key={blend.slug}
                  className='motion-rise'
                  style={wait(start + 400 + row * 150)}
                >
                  <BlendCard
                    blend={blend}
                    drawDelay={start + 900 + row * 150}
                  />
                </div>
              ))}
          </div>
        )
      })}
    </div>
  )
}
