'use client'

import type { ReactNode } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import type { WaitlistFormData } from '@/validations'

import { useJoinWaitlist } from '@/apiClients'
import { Button } from '@/components/atoms'
import { logger } from '@/libs/Logger'
import { Toast } from '@/libs/Toast'
import { waitlistFormSchema } from '@/validations'

type JoinedState = {
  launchCode?: string | null
  confirmationSent: boolean
}

const ERROR_MESSAGE = 'Could not join the waitlist. Please try again.'

type WaitlistFormProps = {
  onJoined?: () => void
}

export const WaitlistForm = ({ onJoined }: WaitlistFormProps): ReactNode => {
  const pathname = usePathname()
  const [joinWaitlist] = useJoinWaitlist()
  const [joined, setJoined] = useState<JoinedState | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormData>({
    resolver: zodResolver(waitlistFormSchema),
    defaultValues: { email: '', consent: false, website: '' },
  })

  const onSubmit = async ({
    email,
    consent,
    website,
  }: WaitlistFormData): Promise<void> => {
    try {
      const result = await joinWaitlist({
        variables: {
          input: { email, consent, sourcePage: pathname, website },
        },
      })
      const signup = result.data?.joinWaitlist
      if (!signup) {
        Toast.error(ERROR_MESSAGE)
        return
      }
      setJoined({
        launchCode: signup.launchCode,
        confirmationSent: signup.confirmationSent,
      })
      onJoined?.()
    } catch (error) {
      logger.error('Waitlist signup error', { error: String(error) })
      Toast.error(ERROR_MESSAGE)
    }
  }

  if (joined) {
    return (
      <div
        role='status'
        className='max-w-xl rounded-[2px] border border-ink-border bg-ink-field p-6'
      >
        <p className='font-serif text-xl text-ink-text'>
          You&apos;re on the list.
        </p>
        {joined.launchCode ? (
          <>
            <p className='mt-2 text-ink-muted'>
              Your launch code, good for 10% off your first order:
            </p>
            <p className='mt-3 font-mono text-2xl tracking-widest text-primary'>
              {joined.launchCode}
            </p>
            {joined.confirmationSent && (
              <p className='mt-3 text-sm text-ink-muted'>
                We also sent it to your inbox.
              </p>
            )}
          </>
        ) : (
          <p className='mt-2 text-ink-muted'>
            Check your inbox for your launch code, good for 10% off your first
            order.
          </p>
        )}
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='w-full max-w-xl space-y-4'
      noValidate
      aria-label='Join the waitlist'
    >
      <div>
        <label
          htmlFor='waitlist-email'
          className='mb-2 block text-sm text-ink-muted'
        >
          Email address
        </label>
        <div className='flex flex-col gap-3 sm:flex-row'>
          <input
            {...register('email')}
            id='waitlist-email'
            type='email'
            autoComplete='email'
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'waitlist-email-error' : undefined}
            className={`h-13 w-full rounded-[2px] border bg-ink-field px-4 text-base text-ink-text placeholder:text-ink-faint focus:ring-2 focus:outline-none ${
              errors.email
                ? 'border-red-400 focus:ring-red-400/40'
                : 'border-text-muted focus:border-primary focus:ring-primary/40'
            }`}
            placeholder='you@example.com'
          />
          <Button
            type='submit'
            disabled={isSubmitting}
            className='h-13 shrink-0 whitespace-nowrap'
          >
            {isSubmitting ? 'Joining...' : 'Join the waitlist'}
          </Button>
        </div>
        {errors.email && (
          <p id='waitlist-email-error' className='mt-1 text-sm text-red-400'>
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people, bots tend to fill it */}
      <div aria-hidden='true' className='absolute left-[-9999px]'>
        <input
          {...register('website')}
          type='text'
          tabIndex={-1}
          autoComplete='off'
          placeholder='Leave this empty'
        />
      </div>

      <div>
        <div className='flex items-start gap-3'>
          <input
            {...register('consent')}
            id='waitlist-consent'
            type='checkbox'
            aria-invalid={errors.consent ? 'true' : 'false'}
            aria-describedby={
              errors.consent ? 'waitlist-consent-error' : undefined
            }
            className='mt-1 size-4 accent-primary'
          />
          <label htmlFor='waitlist-consent' className='text-sm text-ink-muted'>
            Email me about the Lion&apos;s Share launch and my launch code. See
            our{' '}
            <Link href='/privacy' className='text-ink-text underline'>
              privacy policy
            </Link>
            .
          </label>
        </div>
        {errors.consent && (
          <p id='waitlist-consent-error' className='mt-1 text-sm text-red-400'>
            {errors.consent.message}
          </p>
        )}
      </div>
    </form>
  )
}
