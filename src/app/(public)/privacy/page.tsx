import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Privacy',
}

const CONTACT_EMAIL = 'hello@lions-share-supplements.com'

const PrivacyPage = (): ReactNode => {
  return (
    <article className='mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8'>
      <p className='font-mono text-sm text-text-muted'>
        Last updated: December 8, 2026
      </p>
      <h1 className='mt-3 text-4xl font-normal text-text'>Privacy</h1>
      <p className='mt-4 text-lg leading-relaxed text-text-soft'>
        Lion&apos;s Share is a brand and research site run from the United
        States. This page explains what we collect and why. It&apos;s short
        because there isn&apos;t much to it yet.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>What we collect</h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        If you join the waitlist, we store your email address, the time you
        agreed to hear from us, and the page you signed up from. If you write to
        us through the contact form or by email, we keep your message and the
        address you sent it from so we can reply.
      </p>
      <p className='mt-3 leading-relaxed text-text-soft'>
        We don&apos;t take payments and we don&apos;t have customer accounts
        yet, so we don&apos;t hold payment details or passwords.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>How we use it</h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        We use your email to tell you about the launch and about the offer for
        people on the waitlist, and to answer your messages. We don&apos;t sell
        your information.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>
        Who handles it for us
      </h2>
      <ul className='mt-3 list-disc space-y-2 pl-6 leading-relaxed text-text-soft'>
        <li>Resend sends the emails we send you.</li>
        <li>
          Vercel hosts this site, so it processes the requests your browser
          makes to it.
        </li>
      </ul>
      <p className='mt-3 leading-relaxed text-text-soft'>
        These providers handle your information only to do that work for us,
        under their own privacy terms.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>Your choices</h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        You can ask us to leave the waitlist, delete your email, or tell you
        what we have on file at any time. Write to{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className='underline'>
          {CONTACT_EMAIL}
        </a>{' '}
        and we&apos;ll take care of it.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>
        Health information
      </h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        Please don&apos;t send us medical details. This site shares information
        about supplements and is not medical advice.
      </p>

      <h2 className='mt-10 text-2xl font-normal text-text'>Changes</h2>
      <p className='mt-3 leading-relaxed text-text-soft'>
        When we start selling, add accounts, or change how we handle your
        information, we&apos;ll update this page and the date at the top.
      </p>
    </article>
  )
}

export default PrivacyPage
