import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'

import Link from 'next/link'

import { Reveal } from '@/components/atoms'
import { WaitlistBand } from '@/components/organisms'
import { FAQ } from '@/content/faq'

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Answers on taking Lion's Share: pairing blends, timing, testing, caffeine, medication, taste and launch.",
}

const wait = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

const FaqPage = (): ReactNode => {
  return (
    <>
      <section className='mx-auto max-w-320 px-4 pt-14 pb-12 sm:px-10 sm:pt-20 sm:pb-16'>
        <Reveal>
          <p className='motion-fade mb-5 font-mono text-[13px] tracking-[0.08em] text-primary-hover uppercase'>
            FAQ
          </p>
          <h1
            className='motion-rise mb-8 max-w-215 text-[40px] leading-[1.05] font-normal sm:text-5xl lg:text-[64px]'
            style={wait(150)}
          >
            Questions, answered straight.
          </h1>
          <p
            className='motion-rise max-w-170 text-[17px] leading-relaxed text-text-soft sm:text-[19px]'
            style={wait(300)}
          >
            How the blends fit together, how to take them, and what&apos;s in
            the jar. Still wondering about something?{' '}
            <Link
              href='/contact'
              className='font-medium text-primary underline hover:text-primary-hover'
            >
              Ask us
            </Link>
            .
          </p>
        </Reveal>
      </section>

      <section className='border-t border-border'>
        <Reveal className='mx-auto max-w-320 px-4 py-12 sm:px-10 sm:py-20'>
          <ul className='max-w-215 border-b border-border'>
            {FAQ.map(({ question, answer, link }, index) => (
              <li
                key={question}
                className='motion-rise border-t border-border'
                style={wait(100 + index * 80)}
              >
                <details className='group'>
                  <summary className='flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-xl leading-snug sm:text-[22px] [&::-webkit-details-marker]:hidden'>
                    <span>{question}</span>
                    <span
                      aria-hidden='true'
                      className='mt-1 font-mono text-lg text-primary-hover transition-transform group-open:rotate-45'
                    >
                      +
                    </span>
                  </summary>
                  <div className='max-w-180 space-y-4 pb-7 text-[17px] leading-relaxed text-text-soft'>
                    {answer.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {link && (
                      <Link
                        href={link.href}
                        className='inline-block text-[15px] font-medium text-primary underline hover:text-primary-hover'
                      >
                        {link.label} →
                      </Link>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <WaitlistBand />
    </>
  )
}

export default FaqPage
