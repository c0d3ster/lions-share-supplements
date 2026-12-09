import { fireEvent, render, screen, within } from '@testing-library/react'
import { usePathname } from 'next/navigation'
import { afterEach, describe, expect, it, vi } from 'vitest'

import type { NavItem } from './SiteHeader'

import { SiteHeader } from './SiteHeader'

vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/research'),
}))

vi.mock('@clerk/nextjs', () => ({
  useUser: vi.fn(() => ({ user: null, isLoaded: true })),
  SignInButton: vi.fn(
    ({ children }: { children: React.ReactNode }) => children
  ),
  SignOutButton: vi.fn(
    ({ children }: { children: React.ReactNode }) => children
  ),
}))

const menuItems: NavItem[] = [
  { id: 'blends', label: 'Blends', href: '/blends' },
  { id: 'research', label: 'Research', href: '/research' },
]

const cta = { label: 'Join the waitlist', href: '/#waitlist' }

describe('SiteHeader', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('renders the brand link and logo', () => {
    render(<SiteHeader menuItems={menuItems} logoUrl='/lion-logo.svg' />)

    const brand = screen.getByRole('link', { name: "Lion's Share" })

    expect(brand).toHaveAttribute('href', '/')
    expect(brand.querySelector('img')).toHaveAttribute('src', '/lion-logo.svg')
  })

  it('renders menu items in the main nav and marks the active one', () => {
    render(<SiteHeader menuItems={menuItems} />)

    const nav = screen.getByRole('navigation', { name: 'Main' })

    expect(within(nav).getByRole('link', { name: 'Blends' })).toHaveAttribute(
      'href',
      '/blends'
    )
    expect(within(nav).getByRole('link', { name: 'Research' })).toHaveAttribute(
      'aria-current',
      'page'
    )
    expect(
      within(nav).getByRole('link', { name: 'Blends' })
    ).not.toHaveAttribute('aria-current')
  })

  it('renders the waitlist call to action', () => {
    render(<SiteHeader menuItems={menuItems} cta={cta} />)

    expect(
      screen.getByRole('link', { name: 'Join the waitlist' })
    ).toHaveAttribute('href', '/#waitlist')
  })

  it('opens and closes the mobile menu', () => {
    render(<SiteHeader menuItems={menuItems} cta={cta} />)

    const toggle = screen.getByRole('button', { name: 'Open menu' })

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).toBeNull()

    fireEvent.click(toggle)

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile' })

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(
      within(mobileNav).getByRole('link', { name: 'Research' })
    ).toBeInTheDocument()
    expect(
      within(mobileNav).getByRole('link', { name: 'Join the waitlist' })
    ).toBeInTheDocument()

    const blendsLink = within(mobileNav).getByRole('link', { name: 'Blends' })
    // jsdom can't navigate; keep the click to the menu's own handler
    blendsLink.addEventListener('click', (event) => event.preventDefault())
    fireEvent.click(blendsLink)

    expect(screen.queryByRole('navigation', { name: 'Mobile' })).toBeNull()
  })

  it('closes the mobile menu on Escape', () => {
    render(<SiteHeader menuItems={menuItems} />)

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(
      screen.getByRole('navigation', { name: 'Mobile' })
    ).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    expect(screen.queryByRole('navigation', { name: 'Mobile' })).toBeNull()
  })

  it('closes the mobile menu when the pathname changes', () => {
    const { rerender } = render(<SiteHeader menuItems={menuItems} />)

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(
      screen.getByRole('navigation', { name: 'Mobile' })
    ).toBeInTheDocument()

    vi.mocked(usePathname).mockReturnValue('/blends')
    rerender(<SiteHeader menuItems={menuItems} />)

    expect(screen.queryByRole('navigation', { name: 'Mobile' })).toBeNull()

    vi.mocked(usePathname).mockReturnValue('/research')
  })

  it('hides the Clerk section by default, even with a key', () => {
    vi.stubEnv('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY', 'pk_test_stub')
    render(<SiteHeader menuItems={menuItems} />)

    expect(screen.queryByText('Sign In')).toBeNull()
  })

  it('shows Sign In when auth is enabled and configured', () => {
    vi.stubEnv('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY', 'pk_test_stub')
    render(<SiteHeader menuItems={menuItems} showAuth />)

    expect(screen.getByText('Sign In')).toBeInTheDocument()
  })

  it('renders with no menu items', () => {
    render(<SiteHeader menuItems={[]} />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
  })
})
