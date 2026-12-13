import type { MetadataRoute } from 'next'

import { blends } from '@/content/blends'
import { getBaseUrl } from '@/utils/Env'

const PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/blends', priority: 0.9 },
  { path: '/story', priority: 0.7 },
  { path: '/faq', priority: 0.6 },
  ...blends.map(({ slug }) => ({ path: `/blends/${slug}`, priority: 0.9 })),
  // Printed on the labels
  { path: '/research', priority: 0.9 },
  ...blends.map(({ slug }) => ({ path: `/research/${slug}`, priority: 0.8 })),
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
