import type { ReactNode } from 'react'

import type { BlendAccent } from '@/components/molecules/blends'
import type { Active } from '@/content/blends'

import { AnchorTag, SupportingTag } from '@/components/atoms'

type ActiveRowProps = {
  active: Active
  // Set on the blend's anchor ingredient, in the blend's accent
  anchorAccent?: BlendAccent
}

const cell = 'border-b border-border px-4 py-3.5 text-left align-top'

export const ActiveRow = ({
  active: { name, qualifier, perScoop, evidence, researchFocus, studies },
  anchorAccent,
}: ActiveRowProps): ReactNode => {
  return (
    <tr>
      <td className={`${cell} font-medium ${anchorAccent?.text ?? ''}`}>
        {anchorAccent && (
          <>
            <AnchorTag
              colorClassName={`${anchorAccent.text} ${anchorAccent.border}`}
            />
            <br />
          </>
        )}
        {name}
        {qualifier && (
          <span className='font-normal text-text-muted'> ({qualifier})</span>
        )}
      </td>
      <td className={`${cell} font-mono`}>
        {perScoop.amount}
        {perScoop.detail && (
          <>
            <br />
            {perScoop.detail}
          </>
        )}
      </td>
      <td className={`${cell} font-mono`}>
        {evidence.kind === 'supporting' ? (
          <>
            <SupportingTag />
            <br />
            {evidence.note}
          </>
        ) : (
          evidence.range.map((line, index) => (
            <span key={line}>
              {index > 0 && <br />}
              {line}
            </span>
          ))
        )}
      </td>
      <td className={cell}>{researchFocus}</td>
      <td className={cell}>
        {studies.map(({ label, href }, index) => (
          <span key={href}>
            {index > 0 && <br />}
            <a
              href={href}
              target='_blank'
              rel='noopener noreferrer'
              className='text-primary underline hover:text-primary-hover'
            >
              {label}
            </a>
          </span>
        ))}
      </td>
    </tr>
  )
}
