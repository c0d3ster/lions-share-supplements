import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FDA_DISCLAIMER, SiteFooter } from './SiteFooter'

describe('SiteFooter', () => {
  it('shows the FDA disclaimer exactly as written in the canvas', () => {
    render(<SiteFooter />)

    expect(FDA_DISCLAIMER).toBe(
      'These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.'
    )
    expect(screen.getByRole('contentinfo')).toHaveTextContent(FDA_DISCLAIMER)
    expect(screen.getByRole('contentinfo')).toHaveTextContent(
      "Lion's Share Supplements."
    )
  })

  it('links to Contact, Privacy and Terms', () => {
    render(<SiteFooter />)

    const nav = screen.getByRole('navigation', { name: 'Footer' })

    expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '/contact'
    )
    expect(within(nav).getByRole('link', { name: 'Privacy' })).toHaveAttribute(
      'href',
      '/privacy'
    )
    expect(within(nav).getByRole('link', { name: 'Terms' })).toHaveAttribute(
      'href',
      '/terms'
    )
  })

  it('lists site pages ahead of the legal links', () => {
    render(
      <SiteFooter
        menuItems={[{ id: 'research', label: 'Research', href: '/research' }]}
      />
    )

    const links = within(
      screen.getByRole('navigation', { name: 'Footer' })
    ).getAllByRole('link')

    expect(links.map((link) => link.textContent)).toEqual([
      'Research',
      'Contact',
      'Privacy',
      'Terms',
    ])
  })
})
