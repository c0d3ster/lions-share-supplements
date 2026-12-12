import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import Link from 'next/link'
import { notFound } from 'next/navigation'

import type { Blend, Step } from '@/content/blends'

import {
  LionLogoAnimated,
  MoleculeDiagram,
  MOLECULES,
} from '@/components/atoms'
import {
  BLEND_ACCENT,
  BlendCard,
  getAnchorHighlight,
  WaitlistForm,
} from '@/components/molecules'
import { DoseTable } from '@/components/organisms'
import { blends, getBlend, getPair } from '@/content/blends'

type BlendPageProps = {
  params: Promise<{ blend: string }>
}

// Only the four blends exist; any other slug is a 404
export const dynamicParams = false

export const generateStaticParams = (): { blend: string }[] =>
  blends.map(({ slug }) => ({ blend: slug }))

export const generateMetadata = async ({
  params,
}: BlendPageProps): Promise<Metadata> => {
  const blend = getBlend((await params).blend)

  if (!blend) {
    return {}
  }

  return {
    title: blend.name,
    description: `${blend.benefit}. Every ingredient and dose in ${blend.name}, per ${blend.scoopGrams} g scoop.`,
  }
}

// Only Drive has its own steps on the canvas; the rest are built from the
// home page's morning and night copy
const defaultHowTo = (
  { timeOfDay, scoopGrams }: Blend,
  pair: Blend | undefined
): Step[] => {
  const time = timeOfDay === 'AM' ? 'morning' : 'night'
  const first: Step = {
    title: `One ${scoopGrams} g scoop each ${time}`,
    detail:
      timeOfDay === 'AM'
        ? 'Stir into your morning coffee or protein shake.'
        : 'Mix into an evening protein shake.',
  }

  if (!pair) {
    return [first]
  }

  return [
    first,
    {
      title: `Add ${pair.name} for the full ${time} stack`,
      detail: 'Every blend also works on its own.',
    },
  ]
}

const label = 'font-mono text-[13px] tracking-[0.08em] uppercase'

const BlendPage = async ({ params }: BlendPageProps): Promise<ReactNode> => {
  const blend = getBlend((await params).blend)

  if (!blend) {
    notFound()
  }

  const {
    slug,
    name,
    timeOfDay,
    tier,
    flavor,
    scoopGrams,
    tagline,
    pitch,
    summary,
    story,
    actives,
    flavorSystem,
  } = blend
  const pair = getPair(blend)
  const howTo = blend.howTo ?? defaultHowTo(blend, pair)
  const accent = BLEND_ACCENT[slug]

  return (
    <>
      <section className='mx-auto max-w-320 px-4 pt-10 pb-16 sm:px-10 sm:pb-22'>
        <p className='mb-10 font-mono text-[13px] text-text-muted'>
          <Link href='/blends' className='text-text-muted underline'>
            Blends
          </Link>{' '}
          / {name}
        </p>
        <div className='flex flex-col items-center gap-10 lg:flex-row lg:gap-14'>
          <div
            className={`flex aspect-square max-h-140 w-full max-w-140 items-center justify-center border border-t-4 border-border-strong p-8 lg:flex-[1_1_440px] ${tier === 'Gold' ? 'bg-foil-gold' : 'bg-foil-silver'} ${accent.borderTop}`}
          >
            <LionLogoAnimated className={`h-auto w-1/2 ${accent.text}`} />
          </div>
          <div className='w-full min-w-0 lg:flex-[1_1_460px]'>
            {/* Full width above the title row, so the molecule never squeezes it */}
            <p className={`mb-4.5 ${label} ${accent.text}`}>
              {timeOfDay} blend · {tier}
            </p>
            <div className='mb-4 flex items-end justify-between gap-6 sm:gap-16'>
              <h1 className='min-w-0 text-[44px] leading-none font-normal sm:text-[88px]'>
                {name}
              </h1>
              {/* The anchor molecule, as on the back of the jar */}
              <figure className={`shrink-0 text-center ${accent.text}`}>
                <MoleculeDiagram
                  slug={slug}
                  size='lg'
                  startMs={600}
                  durationMs={1800}
                  className='mx-auto h-16 w-auto sm:h-28'
                />
                <figcaption className='mt-2 font-mono text-[10px] tracking-[0.1em] uppercase sm:text-[11px] sm:tracking-[0.2em]'>
                  <a
                    href='#molecule'
                    className={`underline decoration-dotted underline-offset-4 ${accent.text}`}
                  >
                    <span
                      className='motion-wipe inline-block'
                      style={{ animationDelay: '2000ms' }}
                    >
                      {MOLECULES[slug].name}
                    </span>
                  </a>
                </figcaption>
              </figure>
            </div>
            <p
              className={`mb-6 font-serif text-xl leading-[1.45] italic sm:text-[22px] ${accent.text}`}
            >
              {tagline}
            </p>
            <p className='mb-8 text-lg leading-relaxed text-text-soft'>
              {pitch ?? summary}
            </p>
            <dl className='mb-8 grid grid-cols-3 border-y border-text'>
              {[
                { term: 'Flavor', value: flavor },
                { term: 'Serving', value: `One ${scoopGrams} g scoop` },
                { term: 'Supply', value: '30 days' },
              ].map(({ term, value }, index) => (
                <div
                  key={term}
                  className={
                    index === 0 ? 'py-4 pr-4' : 'border-l border-border p-4'
                  }
                >
                  <dt className='mb-1.5 font-mono text-xs text-text-muted'>
                    {term}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className='flex flex-wrap items-center gap-4'>
              <Link
                href='#waitlist'
                className='rounded-[2px] bg-primary px-[26px] py-4 text-base font-medium text-primary-contrast transition-colors hover:bg-primary-hover hover:text-primary-contrast'
              >
                Join the waitlist
              </Link>
              <span className='text-[15px] text-text-muted'>
                10% off your first order at launch
              </span>
            </div>
          </div>
        </div>
      </section>

      {story && (
        <section className='bg-ink text-ink-text'>
          <div className='mx-auto flex max-w-320 flex-col gap-12 px-4 py-16 sm:px-10 sm:py-22 lg:flex-row'>
            <h2 className='text-4xl leading-[1.2] font-normal lg:flex-[1_1_380px] lg:text-[40px]'>
              {story.heading}
            </h2>
            <div className='min-w-0 space-y-4.5 lg:flex-[1_1_520px]'>
              {story.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className='text-[17px] leading-[1.7] text-ink-muted'
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className='mx-auto max-w-320 px-4 py-16 sm:px-10 sm:py-22'>
        <div className='mb-7 flex flex-wrap items-end justify-between gap-4'>
          <h2 className='text-4xl font-normal sm:text-[44px]'>
            Every ingredient, every dose
          </h2>
          <Link
            href={`/research#${slug}`}
            className='text-[15px] font-medium text-primary underline hover:text-primary-hover'
          >
            Studied ranges and citations →
          </Link>
        </div>
        {/* What the molecule in the hero is, linked from its caption */}
        <div id='molecule' className='mb-8 max-w-180 scroll-mt-6'>
          <p
            className={`mb-1.5 font-mono text-[12px] tracking-[0.16em] uppercase ${accent.text}`}
          >
            The molecule: {MOLECULES[slug].name}
          </p>
          <p className='text-[17px] leading-relaxed text-text-soft'>
            {MOLECULES[slug].about}
          </p>
        </div>
        <DoseTable actives={actives} anchor={getAnchorHighlight(blend)} />
        <p className='mt-4.5 text-sm leading-relaxed text-text-muted'>
          Flavor and taste system: {flavorSystem} The full Supplement Facts
          panel matches the back of the jar.
        </p>
      </section>

      <section className='border-y border-border bg-band'>
        <div className='mx-auto flex max-w-320 flex-col gap-14 px-4 py-16 sm:px-10 sm:py-22 lg:flex-row'>
          <div className='min-w-0 lg:flex-[1_1_520px]'>
            <h2 className='mb-8 text-4xl font-normal lg:text-[40px]'>
              How to take it
            </h2>
            <ol className='flex flex-col gap-6'>
              {howTo.map(({ title, detail }, index) => (
                <li key={title} className='flex gap-5'>
                  <span className={`pt-0.75 font-mono text-sm ${accent.text}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className='mb-1 text-lg font-medium'>{title}</p>
                    <p className='text-[15px] leading-relaxed text-text-soft'>
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {pair && (
            <div className='min-w-0 lg:flex-[1_1_360px]'>
              <p className={`mb-4 ${label} text-primary-hover`}>Pairs with</p>
              <BlendCard blend={pair} variant='pair' />
            </div>
          )}
        </div>
      </section>

      <section id='waitlist' className='scroll-mt-4 bg-ink text-ink-text'>
        <div className='mx-auto flex max-w-320 flex-wrap items-center justify-between gap-12 px-4 py-16 sm:px-10 sm:py-22'>
          <div className='min-w-0 flex-[1_1_420px]'>
            <h2 className='mb-4 text-4xl font-normal sm:text-[44px]'>
              Be first in line for {name}
            </h2>
            <p className='text-lg leading-relaxed text-ink-muted'>
              Join the waitlist and get 10% off your first order when we launch.
            </p>
          </div>
          <div className='flex min-w-0 flex-[1_1_420px]'>
            <WaitlistForm />
          </div>
        </div>
      </section>
    </>
  )
}

export default BlendPage
