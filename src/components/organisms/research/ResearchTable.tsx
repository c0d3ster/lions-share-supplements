import type { ReactNode } from 'react'

import type { AnchorHighlight } from '@/components/molecules'
import type { Active } from '@/content/blends'

import { ActiveRow } from '@/components/molecules'

type ResearchTableProps = {
  actives: Active[]
  anchor?: AnchorHighlight
}

const COLUMNS = [
  'Ingredient',
  'Per scoop',
  'Studied range',
  'What the research looked at',
  'Studies',
]

export const ResearchTable = ({
  actives,
  anchor,
}: ResearchTableProps): ReactNode => {
  return (
    <div
      className={`overflow-x-auto border-t-[3px] border-double ${anchor?.accent.border ?? 'border-primary'}`}
    >
      <table className='w-full min-w-215 border-collapse text-[15px] leading-normal'>
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope='col'
                className='border-b-2 border-text px-4 py-3.5 text-left align-top text-[13px] font-medium text-text-muted'
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {actives.map((active) => (
            <ActiveRow
              key={active.name}
              active={active}
              anchorAccent={
                active.name === anchor?.name ? anchor.accent : undefined
              }
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
