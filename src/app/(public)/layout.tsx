import type { ReactNode } from 'react'

import { SiteLayout } from '@/components/templates'

type PublicLayoutProps = {
  children: ReactNode
}

const PublicLayout = ({ children }: PublicLayoutProps): ReactNode => {
  return <SiteLayout>{children}</SiteLayout>
}

export default PublicLayout
