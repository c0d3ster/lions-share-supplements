import type { Link } from './types'

// Lion's mane is in both Cognition and Guardian with the same studies
export const LIONS_MANE_STUDIES: [Link, ...Link[]] = [
  {
    label: 'Docherty et al. 2023',
    href: 'https://pubmed.ncbi.nlm.nih.gov/38004235/',
  },
  {
    label: 'Mori et al. 2009 (mild cognitive impairment)',
    href: 'https://pubmed.ncbi.nlm.nih.gov/18844328/',
  },
  {
    label: 'Saitsu et al. 2019',
    href: 'https://pubmed.ncbi.nlm.nih.gov/31413233/',
  },
  {
    label: "Lion's mane systematic review 2025",
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12434001/',
  },
]

export const STAMETS_PERSPECTIVE: Link = {
  label:
    'Paul Stamets on mushrooms for the mind and immune system (Huberman Lab)',
  href: 'https://www.hubermanlab.com/episode/mushrooms-for-the-mind-and-immune-system-paul-stamets',
}
