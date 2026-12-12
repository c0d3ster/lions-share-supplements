import type { ReactNode } from 'react'

import type { Blend } from '@/content/blends'

type LabelPanelProps = {
  blend: Blend
}

// A blend's full label, every active and dose as it goes in the jar
export const LabelPanel = ({
  blend: { name, scoopGrams, actives, flavorSystem },
}: LabelPanelProps): ReactNode => {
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
        {actives.map(({ name: activeName, qualifier, perScoop }) => (
          <li
            key={activeName}
            className='flex justify-between gap-4 border-b border-border py-2.75'
          >
            <span>
              {activeName}
              {qualifier && ` (${qualifier})`}
            </span>
            <span className='shrink-0 text-right'>
              {perScoop.amount}
              {perScoop.detail && ` ${perScoop.detail}`}
            </span>
          </li>
        ))}
      </ul>
      <p className='mt-3.5 text-[13px] leading-normal text-text-muted'>
        Flavor and taste system: {flavorSystem}
      </p>
    </div>
  )
}
