import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FDA_DISCLAIMER, SiteFooter } from './SiteFooter'

describe('SiteFooter', () => {
  it('shows the FDA disclaimer', () => {
    render(<SiteFooter />)

    expect(screen.getByRole('contentinfo')).toHaveTextContent(FDA_DISCLAIMER)
    expect(FDA_DISCLAIMER).toContain(
      'These statements have not been evaluated by the Food and Drug Administration.'
    )
  })

  it('links to Privacy, Terms and Contact', () => {
    render(<SiteFooter />)

    const nav = screen.getByRole('navigation', { name: 'Company' })

    expect(within(nav).getByRole('link', { name: 'Privacy' })).toHaveAttribute(
      'href',
      '/privacy'
    )
    expect(within(nav).getByRole('link', { name: 'Terms' })).toHaveAttribute(
      'href',
      '/terms'
    )
    expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '/contact'
    )
  })

  it('lists site pages when given menu items', () => {
    render(
      <SiteFooter
        menuItems={[{ id: 'research', label: 'Research', href: '/research' }]}
      />
    )

    const nav = screen.getByRole('navigation', { name: 'Explore' })

    expect(within(nav).getByRole('link', { name: 'Research' })).toHaveAttribute(
      'href',
      '/research'
    )
  })

  it('omits the Explore column with no menu items', () => {
    render(<SiteFooter />)

    expect(screen.queryByRole('navigation', { name: 'Explore' })).toBeNull()
  })
})
