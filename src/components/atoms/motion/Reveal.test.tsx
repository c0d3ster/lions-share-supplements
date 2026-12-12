import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { Reveal } from './Reveal'

describe('Reveal', () => {
  afterEach(() => {
    delete document.documentElement.dataset.hydrated
  })

  it('marks the page hydrated so the layout script keeps holding content', () => {
    render(<Reveal>Blends</Reveal>)

    expect(screen.getByText('Blends')).toBeInTheDocument()
    expect(document.documentElement.dataset.hydrated).toBe('1')
  })
})
