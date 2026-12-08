import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Terms',
}

// Placeholder until the real terms are written
const TermsPage = (): ReactNode => {
  return (
    <section className='mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8'>
      <h1 className='text-4xl font-semibold text-text'>Terms</h1>
      <p className='mt-3 text-text-muted'>
        Our terms of use are on their way. Nothing is for sale yet, so there
        is nothing to agree to today.
      </p>
    </section>
  )
}

export default TermsPage
