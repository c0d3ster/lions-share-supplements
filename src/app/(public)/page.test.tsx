import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { blends, getBlend } from '@/content/blends'

import HomePage from './page'

// The form needs Apollo; its own tests cover it
vi.mock('@/components/molecules/waitlist', () => ({
  WaitlistForm: (): null => null,
}))

describe('Home', () => {
  it('has the canvas sections in order', () => {
    const { container } = render(<HomePage />)

    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map(({ textContent }) => textContent)

    expect(headings).toEqual([
      'What most labels don\'t tell you',
      'Four blends, split by morning and night',
      'The whole label, out in the open',
      'Two scoops in the morning. Two at night.',
      'Get first access',
    ])
    expect(container.querySelector('#story')).not.toBeNull()
    expect(container.querySelector('#blends')).not.toBeNull()
    expect(container.querySelector('#waitlist')).not.toBeNull()
  })

  it('links a card to each blend page with its anchor dose', () => {
    const { container } = render(<HomePage />)
    const grid = within(container.querySelector<HTMLElement>('#blends')!)

    for (const { slug, name, anchor } of blends) {
      const card = grid.getByRole('link', { name: new RegExp(name) })

      expect(card).toHaveAttribute('href', `/blends/${slug}`)
      expect(card).toHaveTextContent(`Anchor: ${anchor}`)
    }
  })

  it('shows Drive\'s full label with every dose', () => {
    render(<HomePage />)

    const items = screen.getAllByRole('listitem')

    getBlend('drive')!.actives.forEach(({ name, perScoop }, index) => {
      expect(items[index]).toHaveTextContent(name)
      expect(items[index]).toHaveTextContent(perScoop.amount)
    })
  })
})
