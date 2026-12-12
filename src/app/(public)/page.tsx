import type { CSSProperties, ReactNode } from 'react'

import Link from 'next/link'

import { LionLogoAnimated, NodeDot, Reveal } from '@/components/atoms'
import { LabelPanel } from '@/components/molecules'
import { BlendGrid, DailyRoutine, WaitlistBand } from '@/components/organisms'
import { getBlend } from '@/content/blends'

const STORY: { title: string; body: string }[] = [
  {
    title: 'Proprietary blends',
    body: "One total for a dozen ingredients means you never learn how much of anything you're getting. Every Lion's Share label lists each dose.",
  },
  {
    title: 'Fairy dust doses',
    body: 'An ingredient at a tenth of the studied amount is there for the label, not for you. Ours sit at the doses used in published trials.',
  },
  {
    title: 'Hormone shortcuts',
    body: "Prohormones and DHEA work by overriding your body's own signal. Nothing in the line touches the HPTA, by design.",
  },
]

// The label panel shows Drive, like the canvas
const drive = getBlend('drive')

const TAGLINE = ['Real doses', 'No fairy dust', 'No hidden hormones']

// Hero copy lands on the logo's timing: it finishes drawing at 2.5 s
const LOGO_DRAWN_MS = 2500

// Separator dots pop together once their line of text has faded in
const EYEBROW_DOTS_MS = 600
const TAGLINE_DOTS_MS = 1000

const wait = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

const HomePage = (): ReactNode => {
  return (
    <>
      <section className='mx-auto flex max-w-320 flex-col-reverse items-center gap-6 px-4 pt-8 pb-14 sm:px-10 sm:pt-16 lg:flex-row lg:gap-14 lg:pt-22'>
        <div className='w-full min-w-0 text-center lg:flex-[1_1_520px] lg:text-left'>
          <p className='motion-fade mb-4 font-mono text-[12px] tracking-[0.08em] text-primary-hover uppercase sm:mb-6 sm:text-[13px]'>
            Four blends
            <span className='sr-only'>, </span>
            <NodeDot
              size='sm'
              delay={EYEBROW_DOTS_MS}
              className='mx-2.5 align-middle'
            />
            Morning and night
            <span className='sr-only'>, </span>
            <NodeDot
              size='sm'
              delay={EYEBROW_DOTS_MS}
              className='mx-2.5 align-middle'
            />
            Every dose on the label
          </p>
          <h1
            className='motion-rise mb-5 text-[40px] leading-[1.04] font-normal tracking-[-0.01em] sm:mb-7 sm:text-5xl lg:text-[68px]'
            style={wait(500)}
          >
            The lion&apos;s share of what actually works.
          </h1>
          <p
            className='motion-rise mx-auto mb-7 max-w-140 text-[17px] leading-relaxed text-text-soft sm:mb-9 sm:text-[19px] lg:mx-0'
            style={wait(900)}
          >
            Most supplement labels are a guessing game. Proprietary blends hide
            the numbers, doses are too small to do anything, and ingredients get
            picked for the label instead of the results. Lion&apos;s Share ends
            the guessing.
          </p>
          <div className='flex flex-wrap justify-center gap-3.5 lg:justify-start'>
            <Link
              href='#waitlist'
              className='motion-pop inline-block rounded-[2px] bg-primary px-[26px] py-4 text-base font-medium text-primary-contrast transition-colors hover:bg-primary-hover hover:text-primary-contrast'
              style={wait(LOGO_DRAWN_MS - 400)}
            >
              Join the waitlist
            </Link>
            <Link
              href='/research'
              className='motion-pop inline-block rounded-[2px] border border-text px-[26px] py-[15px] text-base font-medium text-text transition-colors hover:border-primary hover:text-primary'
              style={wait(LOGO_DRAWN_MS - 400)}
            >
              Read the research
            </Link>
          </div>
        </div>
        <div className='flex w-full justify-center lg:flex-[1_1_380px]'>
          <LionLogoAnimated className='h-auto w-full max-w-44 text-primary sm:max-w-64 lg:max-w-110' />
        </div>
      </section>

      <Reveal notBefore={LOGO_DRAWN_MS}>
        <div className='motion-draw-x-center h-[3px] border-y border-primary' />
        <p
          className='motion-fade px-4 py-5.5 text-center font-serif text-xl tracking-[0.04em] text-primary-hover sm:px-10 sm:text-2xl'
          style={wait(400)}
        >
          {TAGLINE.map((phrase, index) => (
            <span key={phrase}>
              {index > 0 && (
                <>
                  <span className='sr-only'>, </span>
                  <NodeDot
                    delay={TAGLINE_DOTS_MS}
                    className='mx-3 align-middle'
                  />
                </>
              )}
              {phrase}
            </span>
          ))}
        </p>
        <div className='motion-draw-x-center h-[3px] border-y border-primary' />
      </Reveal>

      <section
        id='story'
        className='mx-auto max-w-320 scroll-mt-4 px-4 py-16 sm:px-10 sm:py-24'
      >
        <Reveal>
          <h2 className='motion-rise mb-12 max-w-180 text-4xl font-normal sm:text-[44px]'>
            What most labels don&apos;t tell you
          </h2>
          <div className='grid gap-10 md:grid-cols-3'>
            {STORY.map(({ title, body }, index) => {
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

      <section
        id='blends'
        className='scroll-mt-4 border-y border-border bg-band'
      >
        <Reveal className='mx-auto max-w-320 px-4 py-16 sm:px-10 sm:py-24'>
          <h2 className='motion-rise mb-4 text-4xl font-normal sm:text-[44px]'>
            Four blends, split by morning and night
          </h2>
          <p
            className='motion-rise mb-14 max-w-170 text-lg leading-relaxed text-text-soft'
            style={wait(100)}
          >
            Each one is built around a single anchor ingredient and comes to 5 g
            per scoop, so one scoop size works across every jar.
          </p>
          <BlendGrid />
        </Reveal>
      </section>

      <section>
        <Reveal className='mx-auto flex max-w-320 flex-col gap-14 px-4 py-16 sm:px-10 sm:py-24 lg:flex-row lg:items-start'>
          <div className='min-w-0 lg:flex-[1_1_360px]'>
            <h2 className='motion-rise mb-5 text-4xl font-normal sm:text-[44px]'>
              The whole label, out in the open
            </h2>
            <p
              className='motion-rise mb-7 text-lg leading-relaxed text-text-soft'
              style={wait(100)}
            >
              Every ingredient, every dose and the extract standard behind it.
              No totals hiding behind a blend name. This is Drive, exactly as it
              goes in the jar.
            </p>
            <Link
              href='/research'
              className='motion-fade text-base font-medium text-primary underline hover:text-primary-hover'
              style={wait(300)}
            >
              See the research behind every blend
            </Link>
          </div>
          <div className='min-w-0 lg:flex-[1_1_520px]'>
            {drive && <LabelPanel blend={drive} animated />}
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

export default HomePage
