import type { CSSProperties, ReactNode } from 'react'

import { NodeDot } from '@/components/atoms'
import { ROUTINE } from '@/content/routine'

const wait = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

// Morning and night cards joined like two nodes of the logo; place inside a Reveal
export const DailyRoutine = (): ReactNode => {
  return (
    <>
      <div className='relative grid gap-6 md:grid-cols-2 md:gap-16'>
        {ROUTINE.map(({ label, title, body }, index) => {
          const start = 200 + index * 200
          return (
            <div
              key={label}
              className='motion-rise border border-border-strong p-6 sm:p-9'
              style={wait(start)}
            >
              <p className='mb-3.5 flex items-center gap-2 font-mono text-[13px] tracking-[0.08em] text-primary-hover uppercase'>
                {label}
                <NodeDot delay={start + 500} className='ml-1' />
                <NodeDot delay={start + 620} />
              </p>
              <h3 className='mb-3 text-3xl font-normal'>{title}</h3>
              <p className='leading-relaxed text-text-soft'>{body}</p>
            </div>
          )
        })}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute top-1/2 left-1/2 hidden w-16 -translate-x-1/2 -translate-y-1/2 items-center md:flex'
        >
          <NodeDot delay={900} />
          <span
            className='motion-draw-x h-px flex-1 bg-primary-hover'
            style={wait(1000)}
          />
          <NodeDot delay={1700} />
        </div>
      </div>
      <p
        className='motion-fade mt-6 text-[15px] text-text-muted'
        style={wait(1200)}
      >
        Every blend also works on its own.
      </p>
    </>
  )
}
