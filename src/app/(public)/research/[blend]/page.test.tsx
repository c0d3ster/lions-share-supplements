import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import BlendResearchPage, { dynamicParams, generateStaticParams } from './page'

vi.mock('next/navigation', () => ({
  notFound: (): never => {
    throw new Error('NEXT_NOT_FOUND')
  },
}))

const renderPage = async (blend: string): Promise<void> => {
  render(await BlendResearchPage({ params: Promise.resolve({ blend }) }))
}

describe('/research/[blend]', () => {
  it('builds a page for each of the four blends and nothing else', () => {
    expect(generateStaticParams()).toEqual([
      { blend: 'drive' },
      { blend: 'recover' },
      { blend: 'cognition' },
      { blend: 'guardian' },
    ])
    expect(dynamicParams).toBe(false)
  })

  it.each(['drive', 'recover', 'cognition', 'guardian'])(
    'resolves /research/%s',
    async (slug) => {
      await renderPage(slug)

      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
        new RegExp(slug, 'i')
      )
      expect(screen.getByRole('table')).toBeInTheDocument()
    }
  )

  it('404s an unknown slug', async () => {
    await expect(renderPage('forge')).rejects.toThrow('NEXT_NOT_FOUND')
  })
})
