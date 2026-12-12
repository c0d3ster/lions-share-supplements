import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { blends, getBlend } from '@/content/blends'

import { BlendResearch } from './BlendResearch'
import { ResearchTable } from './ResearchTable'

describe('ResearchTable', () => {
  it('has the canvas columns and one row per active', () => {
    const drive = getBlend('drive')!

    render(<ResearchTable actives={drive.actives} />)

    expect(
      screen.getAllByRole('columnheader').map((th) => th.textContent)
    ).toEqual([
      'Ingredient',
      'Per scoop',
      'Studied range',
      'What the research looked at',
      'Studies',
    ])
    // Header row plus seven actives
    expect(screen.getAllByRole('row')).toHaveLength(8)
  })
})

describe('BlendResearch', () => {
  it.each(blends)('lists every $name active with its studies', (blend) => {
    render(<BlendResearch blend={blend} />)

    const rows = within(screen.getByRole('table')).getAllByRole('row').slice(1)

    expect(rows).toHaveLength(blend.actives.length)

    blend.actives.forEach((active, index) => {
      const row = rows[index]!

      expect(row).toHaveTextContent(active.name)
      expect(row).toHaveTextContent(active.perScoop.amount)
      expect(row).toHaveTextContent(active.researchFocus)
      expect(within(row).getAllByRole('link')).toHaveLength(
        active.studies.length
      )
      expect(within(row).queryByText('Supporting') !== null).toBe(
        active.evidence.kind === 'supporting'
      )
    })
  })

  it('puts the heading, serving line and flavor system on the section', () => {
    render(<BlendResearch blend={getBlend('drive')!} />)

    expect(screen.getByRole('heading', { level: 2, name: 'Drive' })).toBeVisible()
    expect(
      screen.getByText('AM · Caramel Mocha · 5 g scoop')
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Flavor and taste system: caramel, cocoa/)
    ).toBeInTheDocument()
  })

  it('shows the expert perspective under the table, outside the citations', () => {
    render(<BlendResearch blend={getBlend('cognition')!} />)

    const expert = screen.getByRole('link', {
      name: 'Paul Stamets on mushrooms for the mind and immune system (Huberman Lab)',
    })

    expect(screen.getByRole('table')).not.toContainElement(expert)
    expect(expert.closest('p')).toHaveTextContent('Expert perspective:')
  })

  it('shows Recover\'s magnesium note and no expert link', () => {
    render(<BlendResearch blend={getBlend('recover')!} headingLevel='h1' />)

    expect(screen.getByRole('heading', { level: 1, name: 'Recover' })).toBeVisible()
    expect(
      screen.getByText(/350 mg\/day upper limit for supplemental magnesium/)
    ).toBeInTheDocument()
    expect(screen.queryByText(/Expert perspective/)).not.toBeInTheDocument()
  })
})
