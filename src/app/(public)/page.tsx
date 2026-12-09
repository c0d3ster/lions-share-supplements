import type { ReactNode } from 'react'

import Link from 'next/link'

const HomePage = (): ReactNode => {
  return (
    <>
      <section className='mx-auto flex max-w-300 flex-wrap items-center gap-14 px-4 pt-22 pb-18 sm:px-10'>
        <div className='min-w-0 flex-[1_1_520px]'>
          <p className='mb-6 font-mono text-[13px] tracking-[0.08em] text-primary-hover uppercase'>
            Four blends · Morning and night · Every dose on the label
          </p>
          <h1 className='leading-[1.04] mb-7 text-5xl font-normal tracking-[-0.01em] sm:text-[68px]'>
            The lion&apos;s share of what actually works.
          </h1>
          <p className='leading-relaxed mb-9 max-w-140 text-[19px] text-text-soft'>
            Most supplement labels are a guessing game. Proprietary blends hide
            the numbers, doses are too small to do anything, and ingredients get
            picked for the label instead of the results. Lion&apos;s Share ends
            the guessing.
          </p>
          <div className='flex flex-wrap gap-3.5'>
            <Link
              href='#waitlist'
              className='rounded-[2px] bg-primary px-[26px] py-4 text-base font-medium text-primary-contrast transition-colors hover:bg-primary-hover hover:text-primary-contrast'
            >
              Join the waitlist
            </Link>
          </div>
        </div>
        <div className='flex flex-[1_1_380px] justify-center'>
          <img
            src='/lion-logo.svg'
            alt="Lion's Share mark, a lion head drawn as a molecular diagram"
            className='h-auto w-full max-w-110'
          />
        </div>
      </section>

      <section id='waitlist' className='scroll-mt-4 bg-ink text-ink-text'>
        <div className='mx-auto max-w-300 px-4 py-24 sm:px-10'>
          <h2 className='mb-4 text-5xl font-normal'>Get first access</h2>
          <p className='leading-relaxed max-w-140 text-lg text-ink-muted'>
            Join the waitlist and get 10% off your first order when we launch.
          </p>
        </div>
      </section>
    </>
  )
}

export default HomePage
