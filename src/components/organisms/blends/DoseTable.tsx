import type { ReactNode } from 'react'

import type { AnchorHighlight } from '@/components/molecules'
import type { Active } from '@/content/blends'

import { AnchorTag } from '@/components/atoms'

type DoseTableProps = {
  actives: Active[]
  // Marks the anchor ingredient and colors the table in the blend's accent
  anchor?: AnchorHighlight
}

const COLUMNS = ['Ingredient', 'Per scoop', "Why it's in there"]

const cell = 'border-b border-border p-4 text-left align-top'

// Blend page table: each active, its dose and why it's there. The studied
// ranges and citations live in ResearchTable on /research.
export const DoseTable = ({ actives, anchor }: DoseTableProps): ReactNode => {
  return (
    <div
      className={`overflow-x-auto border-t-[3px] border-double ${anchor?.accent.border ?? 'border-primary'}`}
    >
      <table className='w-full min-w-180 border-collapse text-base leading-normal'>
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope='col'
                className='border-b-2 border-text p-4 text-left align-top text-[13px] font-medium text-text-muted'
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {actives.map(({ name, qualifier, perScoop, why, researchFocus }) => (
            <tr key={name}>
              <td
                className={`${cell} font-medium ${name === anchor?.name ? anchor.accent.text : ''}`}
              >
                {name === anchor?.name && (
                  <>
                    <AnchorTag
                      colorClassName={`${anchor.accent.text} ${anchor.accent.border}`}
                    />
                    <br />
                  </>
                )}
                {name}
                {qualifier && (
                  <span className='font-normal text-text-muted'>
                    {' '}
                    ({qualifier})
                  </span>
                )}
              </td>
              <td className={`${cell} font-mono`}>
                {perScoop.amount}
                {perScoop.detail && (
                  <span className='text-text-muted'> {perScoop.detail}</span>
                )}
              </td>
              <td className={`${cell} text-text-soft`}>
                {why ?? researchFocus}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
