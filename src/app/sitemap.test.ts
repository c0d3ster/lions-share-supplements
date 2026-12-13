import { describe, expect, it } from 'vitest'

import sitemap from './sitemap'

describe('sitemap.xml', () => {
  it('should return sitemap.xml content', () => {
    const response = sitemap()

    expect(response).toBeDefined()
    expect(Array.isArray(response)).toBe(true)
    expect(response.length).toBeGreaterThan(0)
    expect(response[0]).toHaveProperty('url')
    expect(response[0]).toHaveProperty('lastModified')
    expect(response[0]).toHaveProperty('changeFrequency')
    expect(response[0]).toHaveProperty('priority')
  })

  it('lists the FAQ, every blend page, the research hub and every research page', () => {
    const paths = sitemap().map(({ url }) => new URL(url).pathname)

    expect(paths).toEqual(
      expect.arrayContaining([
        '/faq',
        '/blends/drive',
        '/blends/recover',
        '/blends/cognition',
        '/blends/guardian',
        '/research',
        '/research/drive',
        '/research/recover',
        '/research/cognition',
        '/research/guardian',
      ])
    )
  })
})
