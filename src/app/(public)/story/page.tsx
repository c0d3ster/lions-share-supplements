import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'

import Link from 'next/link'

import { MoleculeDiagram, NodeDot, Reveal } from '@/components/atoms'
import { BLEND_ACCENT } from '@/components/molecules'
import { DailyRoutine, WaitlistBand } from '@/components/organisms'
import { blends } from '@/content/blends'
import {
  BLEND_STORIES,
  MISSION,
  NAME_STORY,
  PROMISES,
  SOURCING,
} from '@/content/story'

export const metadata: Metadata = {
  title: 'Our story',
  description:
    "Why Lion's Share exists: real doses, no fairy dust and no hidden hormones, in four blends built around one anchor ingredient each.",
}

const wait = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

const StoryPage = (): ReactNode => {
  return (
    <>
      <section className='mx-auto max-w-320 px-4 pt-14 pb-16 sm:px-10 sm:pt-20 sm:pb-24'>
        <Reveal>
          <p className='motion-fade mb-5 font-mono text-[13px] tracking-[0.08em] text-primary-hover uppercase'>
            Our story
          </p>
          <h1
            className='motion-rise mb-8 max-w-215 text-[40px] leading-[1.05] font-normal sm:text-5xl lg:text-[64px]'
            style={wait(150)}
          >
            Supplements shouldn&apos;t be a guessing game.
          </h1>
          <p
            className='motion-rise max-w-180 text-[17px] leading-relaxed text-text-soft sm:text-[19px]'
            style={wait(300)}
          >
            {MISSION}
          </p>
        </Reveal>
      </section>

      <section className='border-y border-border bg-band'>
        <Reveal className='mx-auto flex max-w-320 flex-col gap-10 px-4 py-16 sm:px-10 sm:py-24 lg:flex-row lg:gap-14'>
          <h2 className='motion-rise text-4xl leading-[1.15] font-normal sm:text-[44px] lg:flex-[1_1_380px]'>
            Why &ldquo;Lion&apos;s Share&rdquo;
          </h2>
          <div className='min-w-0 space-y-5 lg:flex-[1_1_560px]'>
            {NAME_STORY.map((paragraph, index) => (
              <p
                key={paragraph}
                className='motion-rise text-lg leading-relaxed text-text-soft'
                style={wait(150 + index * 150)}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </section>

      <section className='mx-auto max-w-320 px-4 py-16 sm:px-10 sm:py-24'>
        <Reveal>
          <h2 className='motion-rise mb-12 text-4xl font-normal sm:text-[44px]'>
            Three promises on every jar
          </h2>
          <div className='grid gap-10 md:grid-cols-3'>
            {PROMISES.map(({ title, body }, index) => {
              const start = 200 + index * 200
              return (
                <div key={title} className='relative pt-5'>
                  <span
                    aria-hidden='true'
                    className='motion-draw-x absolute inset-x-0 top-0 h-px bg-text'
                    style={wait(start)}
                  />
                  <p className='mb-3 font-mono text-[13px] text-primary-hover'>
                    <span
                      className='motion-type inline-block'
                      style={wait(start + 500)}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </p>
                  <h3
                    className='motion-rise mb-3 text-[26px] font-normal'
                    style={wait(start + 300)}
                  >
                    {title}
                  </h3>
                  <p
                    className='motion-rise leading-relaxed text-text-soft'
                    style={wait(start + 400)}
                  >
                    {body}
                  </p>
                </div>
              )
            })}
          </div>
        </Reveal>
      </section>

      <section className='border-y border-border bg-band'>
        <div className='mx-auto max-w-320 px-4 py-16 sm:px-10 sm:py-24'>
          <Reveal>
            <h2 className='motion-rise mb-4 text-4xl font-normal sm:text-[44px]'>
              Four blends, four stories
            </h2>
            <p
              className='motion-rise mb-14 max-w-170 text-lg leading-relaxed text-text-soft'
              style={wait(100)}
            >
              Every jar carries its own story on the back. Here they are in
              full.
            </p>
          </Reveal>
          <div className='flex flex-col gap-14'>
            {blends.map(({ slug, name, timeOfDay, tagline }) => {
              const accent = BLEND_ACCENT[slug]
              return (
                <Reveal
                  key={slug}
                  className='flex flex-col gap-8 md:flex-row md:items-start md:gap-14'
                >
                  <div
                    className={`motion-rise flex shrink-0 items-center justify-center border border-t-4 border-border-strong bg-background p-6 md:w-56 ${accent.borderTop}`}
                  >
                    <MoleculeDiagram
                      slug={slug}
                      size='lg'
                      startMs={250}
                      className={`h-28 w-auto ${accent.text}`}
                    />
                  </div>
                  <div className='min-w-0 max-w-190'>
                    <p
                      className={`motion-fade mb-2 font-mono text-[13px] tracking-[0.08em] uppercase ${accent.text}`}
                      style={wait(100)}
                    >
                      {timeOfDay} · {name}
                    </p>
                    <h3
                      className={`motion-rise mb-4 font-serif text-2xl leading-snug italic sm:text-[28px] ${accent.text}`}
                      style={wait(200)}
                    >
                      {tagline}
                    </h3>
                    <p
                      className='motion-rise mb-5 text-[17px] leading-relaxed text-text-soft'
                      style={wait(300)}
                    >
                      {BLEND_STORIES[slug]}
                    </p>
                    <Link
                      href={`/blends/${slug}`}
                      className={`motion-fade text-[15px] font-medium underline ${accent.text}`}
                      style={wait(450)}
                    >
                      Meet {name} →
                    </Link>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-320 px-4 py-16 sm:px-10 sm:py-24'>
        <Reveal>
          <h2 className='motion-rise mb-4 text-4xl font-normal sm:text-[44px]'>
            How we source
          </h2>
          <p
            className='motion-rise mb-12 max-w-170 text-lg leading-relaxed text-text-soft'
            style={wait(100)}
          >
            One rule across the whole line: buy the standardized active, and
            verify it.
          </p>
          <ul className='grid gap-x-14 gap-y-10 md:grid-cols-2'>
            {SOURCING.map(({ title, body }, index) => (
              <li
                key={title}
                className='motion-rise flex gap-4'
                style={wait(200 + index * 150)}
              >
                <NodeDot delay={500 + index * 150} className='mt-2.5' />
                <div>
                  <h3 className='mb-2 text-[22px] font-normal'>{title}</h3>
                  <p className='leading-relaxed text-text-soft'>{body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p
            className='motion-fade mt-12 text-[15px] text-text-muted'
            style={wait(900)}
          >
            Want the studies behind each dose?{' '}
            <Link
              href='/research'
              className='font-medium text-primary underline hover:text-primary-hover'
            >
              Read the research
            </Link>
          </p>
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

export default StoryPage
