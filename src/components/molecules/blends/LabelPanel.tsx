import type { ReactNode } from 'react'

import type { Blend } from '@/content/blends'

import { CountUp } from '@/components/atoms'

type LabelPanelProps = {
  blend: Blend
  // Print row by row with doses counting up; place inside a Reveal
  animated?: boolean
}

const ROW_MS = 110

// A blend's full label, every active and dose as it goes in the jar
export const LabelPanel = ({
  blend: { name, scoopGrams, actives, flavorSystem },
  animated = false,
}: LabelPanelProps): ReactNode => {
  const rowDelay = (index: number): number => 200 + index * ROW_MS

  return (
    <div className='border-[3px] border-double border-primary bg-surface px-5 py-6 sm:px-8 sm:py-7'>
      <div className='mb-1 flex justify-between gap-4 border-b-2 border-text pb-2.5'>
        <span className='font-serif text-[22px]'>
          {name} · per {scoopGrams} g scoop
        </span>
        <span className='self-end font-mono text-[13px] text-text-muted'>
          Amount
        </span>
      </div>
      <ul className='font-mono text-sm sm:text-[15px]'>
        {actives.map(({ name: activeName, qualifier, perScoop }, index) => (
          <li
            key={activeName}
            className={`flex justify-between gap-4 border-b border-border py-2.75 ${
              animated ? 'motion-rise' : ''
            }`}
            style={
              animated ? { animationDelay: `${rowDelay(index)}ms` } : undefined
            }
          >
            <span>
              {activeName}
              {qualifier && ` (${qualifier})`}
            </span>
            <span className='shrink-0 text-right'>
              {animated ? (
                <CountUp value={perScoop.amount} delay={rowDelay(index)} />
              ) : (
                perScoop.amount
              )}
              {perScoop.detail && ` ${perScoop.detail}`}
            </span>
          </li>
        ))}
      </ul>
      <p
        className={`mt-3.5 text-[13px] leading-normal text-text-muted ${
          animated ? 'motion-fade' : ''
        }`}
        style={
          animated
            ? { animationDelay: `${rowDelay(actives.length)}ms` }
            : undefined
        }
      >
        Flavor and taste system: {flavorSystem}
      </p>
    </div>
  )
}
