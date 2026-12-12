import type { ReactNode } from 'react'

import Link from 'next/link'

import type { Blend } from '@/content/blends'

import { BlendCard, LabelPanel, WaitlistForm } from '@/components/molecules'
import { blends, getBlend } from '@/content/blends'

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

const TIMES: { timeOfDay: Blend['timeOfDay']; label: string }[] = [
  { timeOfDay: 'AM', label: 'Morning' },
  { timeOfDay: 'PM', label: 'Night' },
]

const ROUTINE: { label: string; title: string; body: string }[] = [
  {
    label: 'Morning',
    title: 'Drive + Cognition',
    body: 'Stir into your morning coffee or protein shake. Caramel mocha and double chocolate were picked to sit well together.',
  },
  {
    label: 'Night',
    title: 'Recover + Guardian',
    body: 'Mix into an evening protein shake. Built to support the repair work your body does overnight.',
  },
]

// The label panel shows Drive, like the canvas
const drive = getBlend('drive')

const HomePage = (): ReactNode => {
  return (
    <>
      <section className='mx-auto flex max-w-300 flex-col-reverse items-center gap-6 px-4 pt-8 pb-14 sm:px-10 sm:pt-16 lg:flex-row lg:gap-14 lg:pt-22'>
        <div className='w-full min-w-0 text-center lg:flex-[1_1_520px] lg:text-left'>
          <p className='mb-4 font-mono text-[12px] tracking-[0.08em] text-primary-hover uppercase sm:mb-6 sm:text-[13px]'>
            Four blends · Morning and night
            <span className='hidden sm:inline'> · </span>
            <span className='block sm:inline'>Every dose on the label</span>
          </p>
          <h1 className='mb-5 text-[40px] leading-[1.04] font-normal tracking-[-0.01em] sm:mb-7 sm:text-5xl lg:text-[68px]'>
            The lion&apos;s share of what actually works.
          </h1>
          <p className='mx-auto mb-7 max-w-140 text-[17px] leading-relaxed text-text-soft sm:mb-9 sm:text-[19px] lg:mx-0'>
            Most supplement labels are a guessing game. Proprietary blends hide
            the numbers, doses are too small to do anything, and ingredients get
            picked for the label instead of the results. Lion&apos;s Share ends
            the guessing.
          </p>
          <div className='flex flex-wrap justify-center gap-3.5 lg:justify-start'>
            <Link
              href='#waitlist'
              className='rounded-[2px] bg-primary px-[26px] py-4 text-base font-medium text-primary-contrast transition-colors hover:bg-primary-hover hover:text-primary-contrast'
            >
              Join the waitlist
            </Link>
          </div>
        </div>
        <div className='flex w-full justify-center lg:flex-[1_1_380px]'>
          <img
            src='/lion-logo.svg'
            alt="Lion's Share mark, a lion head drawn as a molecular diagram"
            className='h-auto w-full max-w-44 sm:max-w-64 lg:max-w-110'
          />
        </div>
      </section>

      <div className='border-y-[3px] border-double border-primary'>
        <p className='px-4 py-5.5 text-center font-serif text-xl tracking-[0.04em] text-primary-hover sm:px-10 sm:text-2xl'>
          Real doses · No fairy dust · No hidden hormones
        </p>
      </div>

      <section
        id='story'
        className='mx-auto max-w-300 scroll-mt-4 px-4 py-16 sm:px-10 sm:py-24'
      >
        <h2 className='mb-12 max-w-180 text-4xl font-normal sm:text-[44px]'>
          What most labels don&apos;t tell you
        </h2>
        <div className='grid gap-10 md:grid-cols-3'>
          {STORY.map(({ title, body }, index) => (
            <div key={title} className='border-t border-text pt-5'>
              <p className='mb-3 font-mono text-[13px] text-primary-hover'>
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className='mb-3 text-[26px] font-normal'>{title}</h3>
              <p className='leading-relaxed text-text-soft'>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id='blends'
        className='scroll-mt-4 border-y border-border bg-band'
      >
        <div className='mx-auto max-w-300 px-4 py-16 sm:px-10 sm:py-24'>
          <h2 className='mb-4 text-4xl font-normal sm:text-[44px]'>
            Four blends, split by morning and night
          </h2>
          <p className='mb-14 max-w-170 text-lg leading-relaxed text-text-soft'>
            Each one is built around a single anchor ingredient and comes to 5 g
            per scoop, so one scoop size works across every jar.
          </p>
          <div className='grid items-start gap-6 lg:grid-cols-2'>
            {TIMES.map(({ timeOfDay, label }) => (
              <div key={timeOfDay} className='flex flex-col gap-6'>
                <p className='font-mono text-[13px] tracking-[0.08em] text-primary-hover uppercase'>
                  {label}
                </p>
                {blends
                  .filter((blend) => blend.timeOfDay === timeOfDay)
                  .map((blend) => (
                    <BlendCard key={blend.slug} blend={blend} />
                  ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='mx-auto flex max-w-300 flex-col gap-14 px-4 py-16 sm:px-10 sm:py-24 lg:flex-row lg:items-start'>
        <div className='min-w-0 lg:flex-[1_1_360px]'>
          <h2 className='mb-5 text-4xl font-normal sm:text-[44px]'>
            The whole label, out in the open
          </h2>
          <p className='mb-7 text-lg leading-relaxed text-text-soft'>
            Every ingredient, every dose and the extract standard behind it. No
            totals hiding behind a blend name. This is Drive, exactly as it goes
            in the jar.
          </p>
          <Link
            href='/research'
            className='text-base font-medium text-primary underline hover:text-primary-hover'
          >
            See the research behind every blend
          </Link>
        </div>
        <div className='min-w-0 lg:flex-[1_1_520px]'>
          {drive && <LabelPanel blend={drive} />}
        </div>
      </section>

      <section className='border-t border-border'>
        <div className='mx-auto max-w-300 px-4 py-16 sm:px-10 sm:py-24'>
          <h2 className='mb-12 text-4xl font-normal sm:text-[44px]'>
            Two scoops in the morning. Two at night.
          </h2>
          <div className='grid gap-6 md:grid-cols-2'>
            {ROUTINE.map(({ label, title, body }) => (
              <div key={label} className='border border-border-strong p-6 sm:p-9'>
                <p className='mb-3.5 font-mono text-[13px] tracking-[0.08em] text-primary-hover uppercase'>
                  {label}
                </p>
                <h3 className='mb-3 text-3xl font-normal'>{title}</h3>
                <p className='leading-relaxed text-text-soft'>{body}</p>
              </div>
            ))}
          </div>
          <p className='mt-6 text-[15px] text-text-muted'>
            Every blend also works on its own.
          </p>
        </div>
      </section>

      <section id='waitlist' className='scroll-mt-4 bg-ink text-ink-text'>
        <div className='mx-auto flex max-w-300 flex-wrap items-center justify-between gap-12 px-4 py-24 sm:px-10'>
          <div className='min-w-0 flex-[1_1_420px]'>
            <h2 className='mb-4 text-5xl font-normal'>Get first access</h2>
            <p className='text-lg leading-relaxed text-ink-muted'>
              Join the waitlist and get 10% off your first order when we
              launch.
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

export default HomePage
