import type { ReactNode } from 'react'

import { redirect } from 'next/navigation'

type AuthLayoutProps = {
  children: ReactNode
}

const AuthLayout = ({ children }: AuthLayoutProps): ReactNode => {
  // Clerk components throw outside <ClerkProvider />, which is skipped without a key
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    redirect('/')
  }

  return <>{children}</>
}

export default AuthLayout
