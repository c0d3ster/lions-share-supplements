import type { ReactNode } from 'react'

import Link from 'next/link'

import type { NavItem } from '@/components/organisms/navigation'

type SiteFooterProps = {
  // Site pages to list alongside the legal links
  menuItems?: NavItem[]
}

export const FDA_DISCLAIMER =
  'These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.'

const legalLinks: NavItem[] = [
  { id: 'privacy', label: 'Privacy', href: '/privacy' },
  { id: 'terms', label: 'Terms', href: '/terms' },
  { id: 'contact', label: 'Contact', href: '/contact' },
]

const linkClasses =
  'text-sm text-ink-muted transition-colors hover:text-background'

const FooterLinks = ({
  label,
  items,
}: {
  label: string
  items: NavItem[]
}): ReactNode => (
  <nav aria-label={label}>
    <h2 className='mb-3 font-mono text-xs tracking-widest text-ink-muted uppercase'>
      {label}
    </h2>
    <ul className='space-y-2'>
      {items.map((item) => (
        <li key={item.id}>
          <Link href={item.href} className={linkClasses}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
)

export const SiteFooter = ({ menuItems = [] }: SiteFooterProps): ReactNode => {
  const year = new Date().getFullYear()

  return (
    <footer className='bg-ink text-background'>
      <div className='mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8'>
        <div className='flex flex-col gap-10 md:flex-row md:justify-between'>
          <div className='max-w-sm'>
            <p className='font-serif text-2xl font-semibold'>Lion&apos;s Share</p>
            <p className='mt-3 text-sm text-ink-muted'>
              Every dose on the label, and the research behind it.
            </p>
          </div>

          <div className='flex gap-16'>
            {menuItems.length > 0 && (
              <FooterLinks label='Explore' items={menuItems} />
            )}
            <FooterLinks label='Company' items={legalLinks} />
          </div>
        </div>

        <div className='mt-10 border-t border-ink-muted/30 pt-6'>
          <p className='font-mono text-xs leading-relaxed text-ink-muted'>
            *{FDA_DISCLAIMER}
          </p>
          <p className='mt-4 text-xs text-ink-muted'>
            &copy; {year} Lion&apos;s Share. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
