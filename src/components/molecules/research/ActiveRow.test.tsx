import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { Active } from '@/content/blends'

import { ActiveRow } from './ActiveRow'

const renderRow = (active: Active): HTMLElement => {
  render(
    <table>
      <tbody>
        <ActiveRow active={active} />
      </tbody>
    </table>
  )

  return screen.getByRole('row')
}

describe('ActiveRow', () => {
  it('shows the name, dose, studied range, focus and study links', () => {
    const row = renderRow({
      name: 'Zinc bisglycinate',
      qualifier: 'chelated',
      perScoop: { amount: '80 mg', detail: '(23 mg zinc)' },
      evidence: { kind: 'studied', range: ['~30 mg/day zinc'] },
      researchFocus: 'Testosterone, mainly in people low in zinc',
      studies: [
        { label: 'Study A', href: 'https://pubmed.ncbi.nlm.nih.gov/1/' },
        { label: 'Study B', href: 'https://pubmed.ncbi.nlm.nih.gov/2/' },
      ],
    })
    const cells = within(row).getAllByRole('cell')

    expect(cells.map((cell) => cell.textContent)).toEqual([
      'Zinc bisglycinate (chelated)',
      '80 mg(23 mg zinc)',
      '~30 mg/day zinc',
      'Testosterone, mainly in people low in zinc',
      'Study AStudy B',
    ])
    expect(within(row).getByRole('link', { name: 'Study B' })).toHaveAttribute(
      'href',
      'https://pubmed.ncbi.nlm.nih.gov/2/'
    )
    expect(within(row).queryByText('Supporting')).not.toBeInTheDocument()
  })

  it('shows the Supporting tag and note in place of a range', () => {
    const row = renderRow({
      name: 'Chaga',
      perScoop: { amount: '800 mg' },
      evidence: { kind: 'supporting', note: 'No human trials yet' },
      researchFocus: 'Antioxidant activity',
      studies: [{ label: 'Review', href: 'https://pubmed.ncbi.nlm.nih.gov/3/' }],
    })
    const rangeCell = within(row).getAllByRole('cell')[2]

    expect(rangeCell).toHaveTextContent('Supporting')
    expect(rangeCell).toHaveTextContent('No human trials yet')
  })
})
