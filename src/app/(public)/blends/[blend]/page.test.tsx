import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { blends, getBlend } from '@/content/blends'

import BlendPage, { dynamicParams, generateStaticParams } from './page'

vi.mock('next/navigation', () => ({
  notFound: (): never => {
    throw new Error('NEXT_NOT_FOUND')
  },
}))

// The form needs Apollo; its own tests cover it
vi.mock('@/components/molecules/waitlist', () => ({
  WaitlistForm: (): null => null,
}))

const renderPage = async (blend: string): Promise<void> => {
  render(await BlendPage({ params: Promise.resolve({ blend }) }))
}

describe('/blends/[blend]', () => {
  it('builds a page for each of the four blends and nothing else', () => {
    expect(generateStaticParams()).toEqual([
      { blend: 'drive' },
      { blend: 'recover' },
      { blend: 'cognition' },
      { blend: 'guardian' },
    ])
    expect(dynamicParams).toBe(false)
  })

  it.each(blends)(
    '$name uses the Drive layout with every dose',
    async ({ slug, name, tagline, actives }) => {
      await renderPage(slug)

      expect(screen.getByRole('heading', { level: 1, name })).toBeVisible()
      expect(screen.getByText(tagline)).toBeInTheDocument()

      const rows = within(screen.getByRole('table'))
        .getAllByRole('row')
        .slice(1)

      expect(rows).toHaveLength(actives.length)

      actives.forEach(({ name: activeName, perScoop }, index) => {
        expect(rows[index]).toHaveTextContent(activeName)
        expect(rows[index]).toHaveTextContent(perScoop.amount)
      })

      expect(
        screen.getByRole('link', { name: 'Studied ranges and citations →' })
      ).toHaveAttribute('href', `/research#${slug}`)
      expect(
        screen.getByRole('heading', { name: 'How to take it' })
      ).toBeVisible()
      expect(
        screen.getByRole('heading', { name: `Be first in line for ${name}` })
      ).toBeVisible()
    }
  )

  it('shows Drive\'s canvas story, steps and Cognition pairing', async () => {
    await renderPage('drive')

    expect(
      screen.getByRole('heading', { name: 'A full pride, not a borrowed one.' })
    ).toBeVisible()
    expect(
      screen.getByText('Add Cognition for the full morning stack')
    ).toBeInTheDocument()
    expect(
      screen.getByText('Supports normal testosterone production')
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View Cognition/ })).toHaveAttribute(
      'href',
      '/blends/cognition'
    )
  })

  it('builds default steps for blends without their own', async () => {
    await renderPage('recover')

    expect(screen.getByText('One 5 g scoop each night')).toBeInTheDocument()
    expect(
      screen.getByText('Add Guardian for the full night stack')
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: /full pride/ })
    ).not.toBeInTheDocument()
    // No "why" copy yet, so the research focus fills the column
    expect(
      screen.getByText(getBlend('recover')!.actives[0]!.researchFocus)
    ).toBeInTheDocument()
  })

  it('404s an unknown slug', async () => {
    await expect(renderPage('forge')).rejects.toThrow('NEXT_NOT_FOUND')
  })
})
