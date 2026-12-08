import type { ReactNode } from 'react'

const HomePage = (): ReactNode => {
  return (
    <>
      <section className='mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8'>
        <p className='font-mono text-xs tracking-widest text-primary uppercase'>
          Doses you can check
        </p>
        <h1 className='mt-4 max-w-3xl text-4xl leading-tight font-semibold text-text sm:text-6xl'>
          Lion&apos;s Share
        </h1>
        <p className='mt-6 max-w-2xl text-lg text-text-muted'>
          Four supplement blends with every active listed at its real dose,
          next to the research that dose comes from.
        </p>
      </section>

      <section
        id='waitlist'
        className='scroll-mt-20 border-t border-border bg-surface'
      >
        <div className='mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-semibold text-text'>
            Join the waitlist
          </h2>
          <p className='mt-3 max-w-2xl text-text-muted'>
            The waitlist opens soon, with 10% off your first order at launch.
          </p>
        </div>
      </section>
    </>
  )
}

export default HomePage
