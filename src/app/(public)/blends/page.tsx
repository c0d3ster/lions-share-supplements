import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'

import Link from 'next/link'

import { MoleculeDiagram, MOLECULES, Reveal } from '@/components/atoms'
import { BLEND_ACCENT } from '@/components/molecules'
import { BlendGrid, DailyRoutine, WaitlistBand } from '@/components/organisms'
import { blends } from '@/content/blends'

export const metadata: Metadata = {
  title: 'Blends',
  description:
    "Lion's Share's four blends, two for the morning and two for night, each built around one anchor ingredient at a researched dose.",
}

const wait = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

const BlendsPage = (): ReactNode => {
  return (
    <>
      <section className='mx-auto max-w-320 px-4 pt-14 pb-14 sm:px-10 sm:pt-20'>
        <Reveal>
          <p className='motion-fade mb-5 font-mono text-[13px] tracking-[0.08em] text-primary-hover uppercase'>
            Four blends · Morning and night
          </p>
          <h1
            className='motion-rise mb-6 max-w-205 text-[40px] leading-[1.05] font-normal sm:text-5xl lg:text-[64px]'
            style={wait(150)}
          >
            One anchor per blend. Every dose on the label.
          </h1>
          <p
            className='motion-rise max-w-170 text-[17px] leading-relaxed text-text-soft sm:text-[19px]'
            style={wait(300)}
          >
            Each blend is built around a single anchor ingredient, so the four
            stay distinct instead of blurring together. All four come to 5 g per
            scoop, so one calibrated scoop works across every jar.
          </p>
        </Reveal>
      </section>

      <section className='border-y border-border bg-band'>
        <Reveal className='mx-auto max-w-320 px-4 py-16 sm:px-10 sm:py-20'>
          <BlendGrid startMs={100} />
        </Reveal>
      </section>

      <section className='mx-auto max-w-320 px-4 py-16 sm:px-10 sm:py-24'>
        <Reveal>
          <h2 className='motion-rise mb-4 text-4xl font-normal sm:text-[44px]'>
            The anchors at a glance
          </h2>
          <p
            className='motion-rise mb-12 max-w-170 text-lg leading-relaxed text-text-soft'
            style={wait(100)}
          >
            The ingredient each blend is built around, and the molecule on the
            back of its jar.
          </p>
          <div className='grid gap-10 sm:grid-cols-2 lg:grid-cols-4'>
            {blends.map(({ slug, name, anchor }, index) => {
              const accent = BLEND_ACCENT[slug]
              const start = 200 + index * 150
              return (
                <div
                  key={slug}
                  className={`motion-rise border-t-4 pt-6 ${accent.borderTop}`}
                  style={wait(start)}
                >
                  <MoleculeDiagram
                    slug={slug}
                    startMs={start + 300}
                    className={`mb-5 h-20 w-auto ${accent.text}`}
                  />
                  <h3 className='mb-1 text-[26px] font-normal'>{name}</h3>
                  <p className='mb-1 text-[15px] text-text-soft capitalize'>
                    {anchor}
                  </p>
                  <p
                    className={`mb-4 font-mono text-[11px] tracking-[0.2em] uppercase ${accent.text}`}
                  >
                    {MOLECULES[slug].name}
                  </p>
                  <Link
                    href={`/blends/${slug}`}
                    className={`text-[15px] font-medium underline ${accent.text}`}
                  >
                    Meet {name} →
                  </Link>
                </div>
              )
            })}
          </div>
        </Reveal>
      </section>

      <section className='border-t border-border'>
        <Reveal className='mx-auto max-w-320 px-4 py-16 sm:px-10 sm:py-24'>
          <h2 className='motion-rise mb-12 text-4xl font-normal sm:text-[44px]'>
            Two scoops in the morning. Two at night.
          </h2>
          <DailyRoutine />
        </Reveal>
      </section>

      <WaitlistBand />
    </>
  )
}

export default BlendsPage
