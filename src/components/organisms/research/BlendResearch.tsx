import type { ReactNode } from 'react'

import Link from 'next/link'

import type { Blend } from '@/content/blends'

import { MoleculeDiagram, MOLECULES, Reveal } from '@/components/atoms'
import { BLEND_ACCENT, getAnchorHighlight } from '@/components/molecules'

import { ResearchTable } from './ResearchTable'

type BlendResearchProps = {
  blend: Blend
  // h1 on the blend's own page, h2 inside the hub
  headingLevel?: 'h1' | 'h2'
}

export const BlendResearch = ({
  blend,
  headingLevel: Heading = 'h2',
}: BlendResearchProps): ReactNode => {
  const {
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
  } = blend
  const accent = BLEND_ACCENT[slug]

  return (
    <section
      id={slug}
      className='mx-auto max-w-320 scroll-mt-4 px-4 pt-16 pb-10 sm:px-10 sm:pt-22'
    >
      <div className='mb-3 flex flex-wrap items-end justify-between gap-4'>
        <Reveal className={`flex items-end gap-8 sm:gap-12 ${accent.text}`}>
          <Heading className='text-4xl font-normal text-text sm:text-5xl'>
            {name}
          </Heading>
          {/* The anchor molecule, as on the back of the jar, with its name close beside */}
          <span className='flex items-end gap-3'>
            <MoleculeDiagram
              slug={slug}
              startMs={200}
              className='h-12 w-auto sm:h-14'
            />
            <span
              className='motion-wipe mb-1 hidden font-mono text-[11px] tracking-[0.2em] uppercase sm:inline-block'
              style={{ animationDelay: '1200ms' }}
            >
              {MOLECULES[slug].name}
            </span>
          </span>
        </Reveal>
        <p className={`font-mono text-sm ${accent.text}`}>
          {timeOfDay} · {flavor} · {scoopGrams} g scoop
        </p>
      </div>
      <div className='mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4'>
        <p className='max-w-180 text-[17px] leading-relaxed text-text-soft'>
          {summary}
        </p>
        <Link
          href={`/blends/${slug}`}
          className={`shrink-0 text-[15px] font-medium underline ${accent.text}`}
        >
          View {name} →
        </Link>
      </div>

      <ResearchTable actives={actives} anchor={getAnchorHighlight(blend)} />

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
