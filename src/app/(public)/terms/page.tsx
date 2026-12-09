import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { FDA_DISCLAIMER } from '@/components/organisms/footer'

export const metadata: Metadata = {
  title: 'Terms',
}

const CONTACT_EMAIL = 'hello@lions-share-supplements.com'

const TermsPage = (): ReactNode => {
  return (
    <article className='mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8'>
      <p className='font-mono text-sm text-text-muted'>
        Last updated: December 8, 2026
      </p>
      <h1 className='mt-3 text-4xl font-normal text-text'>Terms</h1>
      <p className='mt-4 text-lg leading-relaxed text-text-soft'>
        These terms cover your use of this website. By using it you agree to
        them. If you don&apos;t, please don&apos;t use the site.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>
        What this site is
      </h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        Right now the site introduces the Lion&apos;s Share brand, shows the
        research behind our blends, and lets you join an email waitlist. Nothing
        is for sale yet. When it is, separate terms of sale will apply to
        orders.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>
        Not medical advice
      </h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        {FDA_DISCLAIMER} What you read here is general information, not medical
        advice. Talk to a doctor before taking any supplement, especially if you
        are pregnant, nursing, on medication, or have a health condition.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>The waitlist</h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        Joining the waitlist means you agree to get emails from us about the
        launch. It isn&apos;t an order or a promise that any product will be
        available. Any launch offer, such as a discount, is set out when it is
        announced and may change or end. See our privacy page for how we handle
        your email.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>
        Research and accuracy
      </h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        We work to keep the doses and studies on this site accurate, but we
        can&apos;t promise they are complete or free of errors, and research
        changes over time.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>Using the site</h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        Please don&apos;t misuse the site, try to break or overload it, or use
        it to do anything unlawful. The Lion&apos;s Share name, logo, and the
        content here belong to us. You&apos;re welcome to link to the site, but
        please ask before copying it.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>Liability</h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        The site is provided as is. To the extent the law allows, we aren&apos;t
        liable for losses that come from using it or relying on its content.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>
        Governing law and changes
      </h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        We&apos;re based in the United States, and these terms are governed by
        United States law. We may update them as the site grows, and we&apos;ll
        change the date at the top when we do.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>Contact</h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        Questions about these terms? Write to{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className='underline'>
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </article>
  )
}

export default TermsPage
