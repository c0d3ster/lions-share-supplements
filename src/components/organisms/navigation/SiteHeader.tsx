'use client'

import type { ReactNode } from 'react'

import { SignInButton, SignOutButton, useUser } from '@clerk/nextjs'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export type NavItem = {
  id: string
  label: string
  href: string
}

type NavCta = {
  label: string
  href: string
}

type SiteHeaderProps = {
  menuItems: NavItem[]
  cta?: NavCta
  logoUrl?: string
  // Clerk sign in/out; off for the Phase 1 brand site
  showAuth?: boolean
}

const MOBILE_MENU_ID = 'site-mobile-menu'

const linkBase = 'text-[15px] transition-colors'
const linkIdle = 'text-text hover:text-primary-hover'
const linkActive = 'font-medium text-primary'

const ctaClasses =
  'items-center justify-center rounded-[2px] bg-primary px-5 py-3 text-[15px] font-medium text-primary-contrast transition-colors hover:bg-primary-hover hover:text-primary-contrast focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background'

const isActiveHref = (pathname: string, href: string): boolean => {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

const NavAuthSection = (): ReactNode => {
  const { user, isLoaded } = useUser()

  if (!isLoaded) return null

  const authButtonClasses = `${linkBase} ${linkIdle}`

  return user ? (
    <SignOutButton>
      <button type='button' className={authButtonClasses}>
        Sign Out
      </button>
    </SignOutButton>
  ) : (
    <SignInButton mode='modal'>
      <button type='button' className={authButtonClasses}>
        Sign In
      </button>
    </SignInButton>
  )
}

export const SiteHeader = ({
  menuItems,
  cta,
  logoUrl,
  showAuth = false,
}: SiteHeaderProps): ReactNode => {
  const pathname = usePathname() ?? '/'
  // Remember the path the menu was opened on; navigating elsewhere closes it
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const menuOpen = openedAt === pathname

  const clerkEnabled =
    showAuth && Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)

  const closeMenu = (): void => setOpenedAt(null)

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOpenedAt(null)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const linkClasses = (href: string): string =>
    `${linkBase} ${isActiveHref(pathname, href) ? linkActive : linkIdle}`

  return (
    <header className='border-b border-border bg-background'>
      <div className='mx-auto flex max-w-320 flex-wrap items-center justify-between gap-4 px-4 py-[18px] sm:px-10'>
        <Link
          href='/'
          className='flex items-center gap-3 text-text hover:text-text'
          onClick={closeMenu}
        >
          {logoUrl && (
            <img src={logoUrl} alt='' className='size-10' aria-hidden='true' />
          )}
          <span className='font-serif text-xl font-semibold tracking-[0.12em] uppercase'>
            Lion&apos;s Share
          </span>
        </Link>

        {/* Right-aligned with the CTA, as on the design canvas */}
        <nav
          aria-label='Main'
          className='hidden items-center gap-7 md:ml-auto md:mr-3 md:flex'
        >
          {menuItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={linkClasses(item.href)}
              aria-current={
                isActiveHref(pathname, item.href) ? 'page' : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className='flex items-center gap-7'>
          {clerkEnabled && (
            <div className='hidden md:block'>
              <NavAuthSection />
            </div>
          )}
          {cta && (
            <Link
              href={cta.href}
              className={`${ctaClasses} hidden sm:inline-flex`}
            >
              {cta.label}
            </Link>
          )}
          <button
            type='button'
            className='inline-flex size-10 items-center justify-center rounded-[2px] text-text hover:text-primary-hover md:hidden'
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => setOpenedAt(menuOpen ? null : pathname)}
          >
            <svg
              viewBox='0 0 24 24'
              className='size-6'
              fill='none'
              stroke='currentColor'
              strokeWidth={1.75}
              strokeLinecap='round'
              aria-hidden='true'
            >
              {menuOpen ? (
                <path d='M6 6l12 12M18 6L6 18' />
              ) : (
                <path d='M4 7h16M4 12h16M4 17h16' />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id={MOBILE_MENU_ID}
          aria-label='Mobile'
          className='border-t border-border bg-background px-4 pt-2 pb-6 md:hidden'
        >
          <ul className='flex flex-col'>
            {menuItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`block py-3 ${linkClasses(item.href)}`}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {clerkEnabled && (
            <div className='py-3'>
              <NavAuthSection />
            </div>
          )}
          {cta && (
            <Link
              href={cta.href}
              className={`${ctaClasses} mt-3 flex w-full`}
              onClick={closeMenu}
            >
              {cta.label}
            </Link>
          )}
        </nav>
      )}
    </header>
  )
}
