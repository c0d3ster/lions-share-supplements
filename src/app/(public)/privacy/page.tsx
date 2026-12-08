import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Privacy',
}

// Placeholder until the real policy is written
const PrivacyPage = (): ReactNode => {
  return (
    <section className='mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8'>
      <h1 className='text-4xl font-semibold text-text'>Privacy</h1>
      <p className='mt-3 text-text-muted'>
        Our privacy policy is on its way. Until it&apos;s posted, reach us
        through the contact page with any questions about your data.
      </p>
    </section>
  )
}

export default PrivacyPage
