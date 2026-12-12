import type { ReactNode } from 'react'

import type { NavItem } from '@/components/organisms'

import { SiteFooter, SiteHeader } from '@/components/organisms'

type SiteNavItem = NavItem & {
  // Flip to true once the page or home section ships; the nav only links to
  // targets that exist
  live: boolean
  // Also listed in the footer (the canvas footer carries Research and FAQ)
  inFooter: boolean
}

// Main nav from the design canvas, in order
const siteNav: SiteNavItem[] = [
  {
    id: 'blends',
    label: 'Blends',
    href: '/#blends',
    live: true,
    inFooter: false,
  },
  {
    id: 'research',
    label: 'Research',
    href: '/research',
    live: true,
    inFooter: true,
  },
  {
    id: 'story',
    label: 'Story',
    href: '/#story',
    live: true,
    inFooter: false,
  },
  // The canvas puts #faq on the footer and has no FAQ copy yet
  { id: 'faq', label: 'FAQ', href: '/#faq', live: true, inFooter: true },
]

const toNavItem = ({ id, label, href }: SiteNavItem): NavItem => ({
  id,
  label,
  href,
})

const menuItems: NavItem[] = siteNav.filter(({ live }) => live).map(toNavItem)

const footerItems: NavItem[] = siteNav
  .filter(({ live, inFooter }) => live && inFooter)
  .map(toNavItem)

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
      <SiteFooter menuItems={footerItems} logoUrl='/lion-logo.svg' />
    </div>
  )
}
