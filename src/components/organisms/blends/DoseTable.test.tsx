import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { getBlend } from '@/content/blends'

import { DoseTable } from './DoseTable'

describe('DoseTable', () => {
  it('has the canvas columns and one row per active', () => {
    render(<DoseTable actives={getBlend('drive')!.actives} />)

    expect(
      screen.getAllByRole('columnheader').map((th) => th.textContent)
    ).toEqual(['Ingredient', 'Per scoop', 'Why it\'s in there'])
    // Header row plus seven actives
    expect(screen.getAllByRole('row')).toHaveLength(8)
    expect(screen.getByRole('row', { name: /Zinc bisglycinate/ })).toHaveTextContent(
      '80 mg (23 mg zinc)'
    )
  })
})
