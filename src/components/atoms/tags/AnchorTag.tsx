import type { ReactNode } from 'react'

type AnchorTagProps = {
  // Text and border color classes, usually the blend's accent
  colorClassName: string
}

// Marks the ingredient a blend is built around
export const AnchorTag = ({ colorClassName }: AnchorTagProps): ReactNode => {
  return (
    <span
      className={`mb-1 inline-block border px-2 py-0.5 font-mono text-xs ${colorClassName}`}
    >
      Anchor
    </span>
  )
}
