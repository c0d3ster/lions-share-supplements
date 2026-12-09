import type { ReactNode } from 'react'

import Link from 'next/link'

import { WaitlistForm } from '@/components/molecules'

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
          <h1 className='leading-[1.04] mb-5 text-[40px] font-normal tracking-[-0.01em] sm:mb-7 sm:text-5xl lg:text-[68px]'>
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

      <section id='waitlist' className='scroll-mt-4 bg-ink text-ink-text'>
        <div className='mx-auto flex max-w-300 flex-wrap items-center justify-between gap-12 px-4 py-24 sm:px-10'>
          <div className='min-w-0 flex-[1_1_420px]'>
            <h2 className='mb-4 text-5xl font-normal'>Get first access</h2>
            <p className='leading-relaxed text-lg text-ink-muted'>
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
