import type { ReactNode } from 'react'

import type { NavItem } from '@/components/organisms'

import { SiteFooter, SiteHeader } from '@/components/organisms'

type SiteNavItem = NavItem & {
  // Flip to true once the page ships; the nav only links to routes that exist
  live: boolean
}

// Main nav from the design canvas, in order
const siteNav: SiteNavItem[] = [
  { id: 'blends', label: 'Blends', href: '/blends', live: false },
  { id: 'research', label: 'Research', href: '/research', live: false },
  { id: 'story', label: 'Story', href: '/story', live: false },
  { id: 'faq', label: 'FAQ', href: '/faq', live: false },
]

const menuItems: NavItem[] = siteNav
  .filter(({ live }) => live)
  .map(({ id, label, href }) => ({ id, label, href }))

const waitlistCta = { label: 'Join the waitlist', href: '/#waitlist' }

type SiteLayoutProps = {
  children: ReactNode
}

export const SiteLayout = ({ children }: SiteLayoutProps): ReactNode => {
  return (
    <div className='flex min-h-screen flex-col bg-background text-text'>
      <SiteHeader
        menuItems={menuItems}
        cta={waitlistCta}
        logoUrl='/lion-logo.svg'
      />
      <main className='flex-1'>{children}</main>
      <SiteFooter menuItems={menuItems} />
    </div>
  )
}
