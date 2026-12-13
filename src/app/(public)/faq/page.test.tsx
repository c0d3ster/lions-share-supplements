import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { FAQ } from '@/content/faq'

import FaqPage from './page'

// The form needs Apollo; its own tests cover it
vi.mock('@/components/molecules/waitlist', () => ({
  WaitlistForm: (): null => null,
}))

describe('/faq', () => {
  it('lists every question with its answer', () => {
    render(<FaqPage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Questions, answered straight.'
    )

    for (const { question, answer } of FAQ) {
      expect(screen.getByText(question)).toBeInTheDocument()
      expect(screen.getByText(answer[0])).toBeInTheDocument()
    }
  })

  it('never names a supplier', () => {
    const text = JSON.stringify(FAQ).toLowerCase()

    expect(text).not.toMatch(/pure ?bulk|amazon|iherb|supplier/)
  })
})
