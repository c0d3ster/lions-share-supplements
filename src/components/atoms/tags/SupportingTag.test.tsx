import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SupportingTag } from './SupportingTag'

describe('SupportingTag', () => {
  it('reads Supporting', () => {
    render(<SupportingTag />)

    expect(screen.getByText('Supporting')).toBeInTheDocument()
  })
})
