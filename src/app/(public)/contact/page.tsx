import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { ContactForm } from '@/components/molecules'

export const metadata: Metadata = {
  title: 'Contact',
}

const ContactPage = (): ReactNode => {
  return (
    <section className='mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8'>
      <h1 className='text-4xl font-semibold text-text'>Contact</h1>
      <p className='mt-3 text-text-muted'>
        Questions about a blend, a dose or an order? Send us a note.
      </p>
      <div className='mt-10'>
        <ContactForm />
      </div>
    </section>
  )
}

export default ContactPage
