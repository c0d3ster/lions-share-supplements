import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import ResearchPage from './page'

describe('/research', () => {
  it('opens with the intro and jump links to each blend', () => {
    render(<ResearchPage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Every dose, and the research behind it.'
    )

    const jump = screen.getByRole('navigation', { name: 'Blends' })

    expect(
      within(jump)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href'))
    ).toEqual(['#drive', '#recover', '#cognition', '#guardian'])
  })

  it('has How we choose and dose and a section per blend', () => {
    const { container } = render(<ResearchPage />)

    expect(
      screen.getByRole('heading', { name: 'How we choose and dose' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Nothing that touches the HPTA' })
    ).toBeInTheDocument()
    expect(screen.getAllByRole('table')).toHaveLength(4)

    for (const id of ['drive', 'recover', 'cognition', 'guardian']) {
      expect(container.querySelector(`section#${id}`)).not.toBeNull()
    }
  })
})
