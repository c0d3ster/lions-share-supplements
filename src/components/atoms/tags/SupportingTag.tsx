import type { ReactNode } from 'react'

// Marks a research row whose amount sits outside a studied dose
export const SupportingTag = (): ReactNode => {
  return (
    <span className='mb-1 inline-block border border-primary-hover px-2 py-0.5 font-mono text-xs text-primary-hover'>
      Supporting
    </span>
  )
}
