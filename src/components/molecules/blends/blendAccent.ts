import type { Active, Blend, BlendSlug } from '@/content/blends'

export type BlendAccent = {
  text: string
  bg: string
  border: string
  borderTop: string
  hover: string
}

// Full class names so Tailwind picks them up
export const BLEND_ACCENT: Record<BlendSlug, BlendAccent> = {
  drive: {
    text: 'text-drive',
    bg: 'bg-drive',
    border: 'border-drive',
    borderTop: 'border-t-drive',
    hover: 'hover:border-drive hover:text-drive',
  },
  recover: {
    text: 'text-recover',
    bg: 'bg-recover',
    border: 'border-recover',
    borderTop: 'border-t-recover',
    hover: 'hover:border-recover hover:text-recover',
  },
  cognition: {
    text: 'text-cognition',
    bg: 'bg-cognition',
    border: 'border-cognition',
    borderTop: 'border-t-cognition',
    hover: 'hover:border-cognition hover:text-cognition',
  },
  guardian: {
    text: 'text-guardian',
    bg: 'bg-guardian',
    border: 'border-guardian',
    borderTop: 'border-t-guardian',
    hover: 'hover:border-guardian hover:text-guardian',
  },
}

// The blend's anchor ingredient and its accent, for tables that mark it
export type AnchorHighlight = { name: string; accent: BlendAccent }

// anchor reads like 'tongkat ali, 200 mg'; match the active on its first word
export const getAnchorHighlight = ({
  slug,
  anchor,
  actives,
}: Blend): AnchorHighlight | undefined => {
  const firstWord = (text: string): string =>
    text.toLowerCase().split(/[\s,(]/)[0] ?? ''
  const active: Active | undefined = actives.find(
    ({ name }) => firstWord(name) === firstWord(anchor)
  )
  return active && { name: active.name, accent: BLEND_ACCENT[slug] }
}
