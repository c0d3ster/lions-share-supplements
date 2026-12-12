import type { ReactNode } from 'react'

import Link from 'next/link'

import type { NavItem } from '@/components/organisms/navigation'

type SiteFooterProps = {
  // Site pages to list ahead of the legal links
  menuItems?: NavItem[]
  logoUrl?: string
}

export const FDA_DISCLAIMER =
  'These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.'

// Canvas order: Research, FAQ, Contact, Privacy, Terms
const legalLinks: NavItem[] = [
  { id: 'contact', label: 'Contact', href: '/contact' },
  { id: 'privacy', label: 'Privacy', href: '/privacy' },
  { id: 'terms', label: 'Terms', href: '/terms' },
]

export const SiteFooter = ({
  menuItems = [],
  logoUrl,
}: SiteFooterProps): ReactNode => {
  const year = new Date().getFullYear()
  const links = [...menuItems, ...legalLinks]

  return (
    <footer
      id='faq'
      className='scroll-mt-4 border-t border-ink-border bg-ink text-ink-muted'
    >
      <div className='mx-auto flex max-w-300 flex-wrap justify-between gap-10 px-4 pt-14 pb-12 sm:px-10'>
        <div className='flex items-center gap-3'>
          {logoUrl && (
            <img src={logoUrl} alt='' className='size-9' aria-hidden='true' />
          )}
          <span className='font-serif text-lg tracking-[0.12em] text-ink-text uppercase'>
            Lion&apos;s Share
          </span>
        </div>

        <nav aria-label='Footer' className='flex flex-wrap gap-7 text-[15px]'>
          {links.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className='text-ink-muted underline transition-colors hover:text-ink-text'
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className='mx-auto max-w-300 px-4 pb-12 sm:px-10'>
        <p className='border-t border-ink-border pt-6 text-[13px] leading-relaxed text-ink-faint'>
          {FDA_DISCLAIMER} &copy; {year} Lion&apos;s Share Supplements.
        </p>
      </div>
    </footer>
  )
}
