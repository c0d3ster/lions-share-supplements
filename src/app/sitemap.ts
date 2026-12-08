import type { MetadataRoute } from 'next'

import { getBaseUrl } from '@/utils/Env'

const PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/contact', priority: 0.5 },
  { path: '/privacy', priority: 0.3 },
  { path: '/terms', priority: 0.3 },
]

const sitemap = (): MetadataRoute.Sitemap => {
  const baseUrl = getBaseUrl()
  const lastModified = new Date()

  return PAGES.map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: 'weekly',
    priority,
  }))
}

export default sitemap
