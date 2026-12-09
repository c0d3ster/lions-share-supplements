import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { Toast } from '@/libs/Toast'

import { WaitlistForm } from './WaitlistForm'

const mockJoinWaitlist = vi.fn()

vi.mock('@/apiClients', () => ({
  useJoinWaitlist: () => [mockJoinWaitlist, { loading: false }],
}))
vi.mock('next/navigation', () => ({
  usePathname: () => '/blends/focus',
}))

const signup = ({
  launchCode = 'LION-ABCD2345',
  confirmationSent = true,
}: {
  launchCode?: string | null
  confirmationSent?: boolean
} = {}): object => ({
  data: {
    joinWaitlist: {
      id: '1',
      email: 'jane@example.com',
      launchCode,
      createdAt: '2026-12-08T00:00:00.000Z',
      confirmationSent,
    },
  },
})

const fillAndSubmit = ({ consent = true }: { consent?: boolean } = {}): void => {
  fireEvent.change(screen.getByLabelText('Email address'), {
    target: { value: 'jane@example.com' },
  })
  if (consent) fireEvent.click(screen.getByRole('checkbox'))
  fireEvent.click(screen.getByRole('button', { name: 'Join the waitlist' }))
}

describe('WaitlistForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('links the consent checkbox to the privacy page', () => {
    render(<WaitlistForm />)

    expect(screen.getByRole('checkbox')).not.toBeChecked()
    expect(
      screen.getByRole('link', { name: 'privacy policy' })
    ).toHaveAttribute('href', '/privacy')
  })

  it('requires consent before submitting', async () => {
    render(<WaitlistForm />)

    fillAndSubmit({ consent: false })

    expect(
      await screen.findByText('Please agree to receive waitlist emails')
    ).toBeInTheDocument()
    expect(mockJoinWaitlist).not.toHaveBeenCalled()
  })

  it('rejects an invalid email', async () => {
    render(<WaitlistForm />)

    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'nope' },
    })
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByRole('button', { name: 'Join the waitlist' }))

    expect(
      await screen.findByText('Enter a valid email address')
    ).toBeInTheDocument()
    expect(mockJoinWaitlist).not.toHaveBeenCalled()
  })

  it('sends the source page and shows the launch code', async () => {
    mockJoinWaitlist.mockResolvedValue(signup())
    render(<WaitlistForm />)

    fillAndSubmit()

    expect(await screen.findByText("You're on the list.")).toBeInTheDocument()
    expect(screen.getByText('LION-ABCD2345')).toBeInTheDocument()
    expect(mockJoinWaitlist).toHaveBeenCalledWith({
      variables: {
        input: {
          email: 'jane@example.com',
          consent: true,
          sourcePage: '/blends/focus',
          website: '',
        },
      },
    })
  })

  it('only mentions the inbox when the confirmation went out', async () => {
    mockJoinWaitlist.mockResolvedValue(signup({ confirmationSent: false }))
    render(<WaitlistForm />)

    fillAndSubmit()

    expect(await screen.findByText('LION-ABCD2345')).toBeInTheDocument()
    expect(
      screen.queryByText('We also sent it to your inbox.')
    ).not.toBeInTheDocument()
  })

  it('shows the inbox message without a code for a repeat signup', async () => {
    mockJoinWaitlist.mockResolvedValue(signup({ launchCode: null }))
    render(<WaitlistForm />)

    fillAndSubmit()

    expect(await screen.findByText("You're on the list.")).toBeInTheDocument()
    expect(screen.getByText(/Check your inbox/)).toBeInTheDocument()
    expect(screen.queryByText('LION-ABCD2345')).not.toBeInTheDocument()
  })

  it('shows an error toast when the request fails', async () => {
    mockJoinWaitlist.mockRejectedValue(new Error('Network error'))
    render(<WaitlistForm />)

    fillAndSubmit()

    await waitFor(() => {
      expect(Toast.error).toHaveBeenCalledWith(
        'Could not join the waitlist. Please try again.'
      )
    })

    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
  })
})
