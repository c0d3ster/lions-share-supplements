import type { ReactNode } from 'react'

import type { Blend } from '@/content/blends'

import { ResearchTable } from './ResearchTable'

type BlendResearchProps = {
  blend: Blend
  // h1 on the blend's own page, h2 inside the hub
  headingLevel?: 'h1' | 'h2'
}

export const BlendResearch = ({
  blend: {
    slug,
    name,
    timeOfDay,
    flavor,
    scoopGrams,
    summary,
    actives,
    notes = [],
    flavorSystem,
    expertPerspective,
  },
  headingLevel: Heading = 'h2',
}: BlendResearchProps): ReactNode => {
  return (
    <section
      id={slug}
      className='mx-auto max-w-300 scroll-mt-4 px-4 pt-16 pb-10 sm:px-10 sm:pt-22'
    >
      <div className='mb-3 flex flex-wrap items-end justify-between gap-4'>
        <Heading className='text-4xl font-normal sm:text-5xl'>{name}</Heading>
        <p className='font-mono text-sm text-text-muted'>
          {timeOfDay} · {flavor} · {scoopGrams} g scoop
        </p>
      </div>
      <p className='mb-8 max-w-180 text-[17px] leading-relaxed text-text-soft'>
        {summary}
      </p>

      <ResearchTable actives={actives} />

      <div className='mt-6 flex flex-wrap gap-x-10 gap-y-4 text-sm leading-relaxed text-text-muted'>
        {notes.map((note) => (
          <p key={note} className='flex-[1_1_420px]'>
            {note}
          </p>
        ))}
        <p className='flex-[1_1_420px]'>
          Flavor and taste system: {flavorSystem}
          {expertPerspective && (
            <>
              <br />
              Expert perspective:{' '}
              <a
                href={expertPerspective.href}
                target='_blank'
                rel='noopener noreferrer'
                className='text-primary underline hover:text-primary-hover'
              >
                {expertPerspective.label}
              </a>
            </>
          )}
        </p>
      </div>
    </section>
  )
}
