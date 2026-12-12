import type { BlendSlug } from '@/content/blends'

export type Molecule = {
  name: string
  // What the molecule is and why it's pictured, for people who've never heard of it
  about: string
  viewBox: string
  // Every bond as a line, M x y L x y per bond
  bonds: string
}

// Each blend's anchor molecule as drawn on its back label (Label Layout Options canvas)
export const MOLECULES: Record<BlendSlug, Molecule> = {
  drive: {
    name: 'Eurycomanone',
    about:
      "Eurycomanone is the main active compound in tongkat ali root, and the marker its extracts are measured by. Drive's tongkat ali is standardized to 2% eurycomanone, so every scoop carries a set amount of it.",
    viewBox: '-27 -70.6 222 185.7',
    bonds:
      'M0 0L42 0M42 0L63 36.4M63 36.4L42 72.7M42 72.7L0 72.7M0 72.7L-21 36.4M-21 36.4L0 0M63 36.4L105 36.4M105 36.4L126 72.7M126 72.7L105 109.1M105 109.1L63 109.1M63 109.1L42 72.7M105 36.4L126 0M126 0L168 0M168 0L189 36.4M189 36.4L168 72.7M168 72.7L126 72.7M126 0L113 -39.9M113 -39.9L147 -64.6M147 -64.6L181 -39.9M181 -39.9L168 0M168 0L147 -64.6M0 72.7L-16.6 79.8M126 72.7L126.4 90.7M126 0L114.8 -14.1',
  },
  recover: {
    name: 'Withaferin A',
    about:
      'Withaferin A is one of the withanolides, the family of compounds ashwagandha is known for. KSM-66 is standardized to 5% withanolides, and withaferin A is among the most studied of them.',
    viewBox: '-27 -102.9 222 218',
    bonds:
      'M0 0L42 0M42 0L63 36.4M63 36.4L42 72.7M42 72.7L0 72.7M0 72.7L-21 36.4M-21 36.4L0 0M63 36.4L105 36.4M105 36.4L126 72.7M126 72.7L105 109.1M105 109.1L63 109.1M63 109.1L42 72.7M105 36.4L126 0M126 0L168 0M168 0L189 36.4M189 36.4L168 72.7M168 72.7L126 72.7M126 0L113 -39.9M113 -39.9L147 -64.6M147 -64.6L181 -39.9M181 -39.9L168 0M42 72.7L45.8 94.4M126 0L109.1 -14.1M113 -39.9L91.7 -61M91.7 -61L64.4 -67.3M64.4 -67.3L51.5 -94.5M64.4 -67.3L47.3 -42.7M47.3 -42.7L17.4 -45.1M17.4 -45.1L4.6 -72.2M4.6 -72.2L21.6 -96.9M21.6 -96.9L51.5 -94.5',
  },
  cognition: {
    name: 'Hericenone C',
    about:
      "Hericenone C is one of the hericenones, compounds found in the lion's mane fruiting body. In lab studies, hericenones encourage cells to make nerve growth factor, a big part of why lion's mane is studied for the brain.",
    viewBox: '-130.3 -110.5 199.3 341.3',
    bonds:
      'M0 0L42 0M42 0L63 36.4M63 36.4L42 72.7M42 72.7L0 72.7M0 72.7L-21 36.4M-21 36.4L0 0M42 0L53.2 14.1M42 72.7L48.6 89.5M-21 36.4L-19.5 56.3M0 0L-14.5 -28.5M-14.5 -28.5L-40.1 -44.2M-40.1 -44.2L-42.3 -62.1M-40.1 -44.2L-53.7 -70.9M-53.7 -70.9L-76.8 -86.7M-76.8 -86.7L-79.9 -104.5M-76.8 -86.7L-94.4 -83.2M42 72.7L19.1 85.1M19.1 85.1L6.1 107.7M6.1 107.7L-16.7 120.1M-16.7 120.1L-29.7 142.6M-29.7 142.6L-52.6 155M-52.6 155L-65.6 177.5M-65.6 177.5L-88.4 189.9M-88.4 189.9L-101.4 212.4M-101.4 212.4L-124.3 224.8',
  },
  guardian: {
    name: 'Ganoderic acid A',
    about:
      'Ganoderic acid A is one of the triterpenes that give reishi its bitter taste. Triterpenes and beta-glucans are the two compound families reishi research focuses on, and both come from the fruiting body Guardian uses.',
    viewBox: '-27 -109.2 222 224.3',
    bonds:
      'M0 0L42 0M42 0L63 36.4M63 36.4L42 72.7M42 72.7L0 72.7M0 72.7L-21 36.4M-21 36.4L0 0M63 36.4L105 36.4M105 36.4L126 72.7M126 72.7L105 109.1M105 109.1L63 109.1M63 109.1L42 72.7M105 36.4L126 0M126 0L168 0M168 0L189 36.4M189 36.4L168 72.7M168 72.7L126 72.7M126 0L113 -39.9M113 -39.9L147 -64.6M147 -64.6L181 -39.9M181 -39.9L168 0M0 0L-0.5 -20M0 0L-19.8 -2.9M126 72.7L146.7 80.3M126 0L109.1 -14.1M113 -39.9L90.6 -59.9M90.6 -59.9L62.9 -63.5M62.9 -63.5L42 -82.1M42 -82.1L35.6 -103.2M42 -82.1L20.3 -86',
  },
}
