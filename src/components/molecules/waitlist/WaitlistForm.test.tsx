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

const signup = (alreadyJoined: boolean): object => ({
  data: {
    joinWaitlist: {
      id: '1',
      email: 'jane@example.com',
      launchCode: 'LION-ABCD2345',
      createdAt: '2026-12-08T00:00:00.000Z',
      alreadyJoined,
    },
  },
})

const fillAndSubmit = ({ consent = true }: { consent?: boolean } = {}): void => {
  fireEvent.change(screen.getByLabelText('Email'), {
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

    fireEvent.change(screen.getByLabelText('Email'), {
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
    mockJoinWaitlist.mockResolvedValue(signup(false))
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
        },
      },
    })
  })

  it('tells a repeat visitor they are already on the list', async () => {
    mockJoinWaitlist.mockResolvedValue(signup(true))
    render(<WaitlistForm />)

    fillAndSubmit()

    expect(
      await screen.findByText("You're already on the list.")
    ).toBeInTheDocument()
    expect(screen.getByText('LION-ABCD2345')).toBeInTheDocument()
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

    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })
})
