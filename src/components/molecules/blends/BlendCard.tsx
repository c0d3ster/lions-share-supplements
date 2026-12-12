import type { ReactNode } from 'react'

import Link from 'next/link'

import type { Blend } from '@/content/blends'

import { MoleculeDiagram } from '@/components/atoms'

import { BLEND_ACCENT } from './blendAccent'

type BlendCardProps = {
  blend: Blend
  // grid: Home's blend grid, with the blend's accent color.
  // pair: "Pairs with" on a blend page, neutral with a view link.
  variant?: 'grid' | 'pair'
  // When the anchor molecule starts drawing, in ms (inside a Reveal, after it plays)
  drawDelay?: number
}

export const BlendCard = ({
  blend: { slug, name, timeOfDay, flavor, tagline, benefit, anchor },
  variant = 'grid',
  drawDelay = 0,
}: BlendCardProps): ReactNode => {
  const isGrid = variant === 'grid'
  const accent = BLEND_ACCENT[slug]

  return (
    <Link
      href={`/blends/${slug}`}
      className={`relative block border border-border-strong bg-background p-6 text-text no-underline transition-colors hover:bg-surface hover:text-text sm:p-8 ${
        isGrid ? `border-t-4 ${accent.borderTop}` : ''
      }`}
    >
      <MoleculeDiagram
        slug={slug}
        startMs={drawDelay}
        className={`absolute top-6 right-6 h-14 w-auto sm:top-8 sm:right-8 sm:h-16 ${
          isGrid ? accent.text : 'text-primary-hover'
        }`}
      />
      <p
        className={`mb-5 pr-24 font-mono text-[13px] sm:pr-28 ${isGrid ? accent.text : 'text-primary-hover'}`}
      >
        {timeOfDay} · {flavor}
      </p>
      <h3
        className={`mb-2.5 font-normal ${isGrid ? 'text-[40px]' : 'text-4xl'}`}
      >
        {name}
      </h3>
      {/* Grid: 18px with a hair of negative tracking so Drive's tagline holds one line at full width */}
      <p
        className={`font-serif leading-[1.45] italic ${
          isGrid
            ? `mb-5 text-lg tracking-[-0.005em] ${accent.text}`
            : 'mb-4 text-[17px] text-text-soft'
        }`}
      >
        {tagline}
      </p>
      {isGrid ? (
        <>
          <p className='mb-1.5 text-[15px]'>{benefit}</p>
          <p className='font-mono text-sm text-text-muted'>Anchor: {anchor}</p>
        </>
      ) : (
        <p className='text-[15px] font-medium text-primary'>View {name} →</p>
      )}
    </Link>
  )
}
