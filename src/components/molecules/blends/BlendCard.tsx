import type { ReactNode } from 'react'

import Link from 'next/link'

import type { Blend, BlendSlug } from '@/content/blends'

type BlendCardProps = {
  blend: Blend
  // grid: Home's blend grid, with the blend's accent color.
  // pair: "Pairs with" on a blend page, neutral with a view link.
  variant?: 'grid' | 'pair'
}

// Full class names so Tailwind picks them up
const ACCENT: Record<BlendSlug, { border: string; text: string }> = {
  drive: { border: 'border-t-drive', text: 'text-drive' },
  recover: { border: 'border-t-recover', text: 'text-recover' },
  cognition: { border: 'border-t-cognition', text: 'text-cognition' },
  guardian: { border: 'border-t-guardian', text: 'text-guardian' },
}

export const BlendCard = ({
  blend: { slug, name, timeOfDay, tier, flavor, tagline, benefit, anchor },
  variant = 'grid',
}: BlendCardProps): ReactNode => {
  const isGrid = variant === 'grid'
  const accent = ACCENT[slug]

  return (
    <Link
      href={`/blends/${slug}`}
      className={`block border border-border-strong bg-background p-6 text-text no-underline transition-colors hover:bg-surface hover:text-text sm:p-8 ${
        isGrid ? `border-t-4 ${accent.border}` : ''
      }`}
    >
      <div className='mb-5 flex items-baseline justify-between gap-4 font-mono text-[13px]'>
        <span className={isGrid ? accent.text : 'text-primary-hover'}>
          {timeOfDay} · {tier}
        </span>
        <span className={`text-right ${isGrid ? accent.text : 'text-text-muted'}`}>
          {flavor}
        </span>
      </div>
      <h3
        className={`mb-2.5 font-normal ${isGrid ? 'text-[40px]' : 'text-4xl'}`}
      >
        {name}
      </h3>
      <p
        className={`font-serif leading-[1.45] italic ${
          isGrid
            ? `mb-5 text-lg ${accent.text}`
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
