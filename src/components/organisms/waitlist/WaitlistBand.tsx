'use client'

import type { ReactNode } from 'react'

import { useState } from 'react'

import { LionLogoGhost } from '@/components/atoms'
import { WaitlistForm } from '@/components/molecules'

// Home's closing waitlist band, over a faint lion that ripples when someone joins
export const WaitlistBand = (): ReactNode => {
  const [joined, setJoined] = useState(false)

  return (
    <section
      id='waitlist'
      className='relative scroll-mt-4 overflow-hidden bg-ink text-ink-text'
    >
      <LionLogoGhost
        wave={joined}
        className='pointer-events-none absolute top-1/2 right-[-12%] h-[150%] w-auto -translate-y-1/2 text-primary sm:right-[-4%]'
      />
      <div className='relative mx-auto flex max-w-320 flex-wrap items-center justify-between gap-12 px-4 py-24 sm:px-10'>
        <div className='min-w-0 flex-[1_1_420px]'>
          <h2 className='mb-4 text-5xl font-normal'>Get first access</h2>
          <p className='text-lg leading-relaxed text-ink-muted'>
            Join the waitlist and get 10% off your first order when we launch.
          </p>
        </div>
        <div className='flex min-w-0 flex-[1_1_420px]'>
          <WaitlistForm onJoined={() => setJoined(true)} />
        </div>
      </div>
    </section>
  )
}
