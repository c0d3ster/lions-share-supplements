import type { Blend } from './types'

import { LIONS_MANE_STUDIES, STAMETS_PERSPECTIVE } from './shared'

export const cognition: Blend = {
  slug: 'cognition',
  name: 'Cognition',
  timeOfDay: 'AM',
  tier: 'Silver',
  flavor: 'Double Chocolate',
  scoopGrams: 5,
  tagline: "The safari doesn't wait for you to catch up.",
  benefit: 'Focus, memory and mental energy',
  anchor: "lion's mane, 1,500 mg",
  summary:
    "Focus, memory and mental energy, anchored by lion's mane. With Guardian, lion's mane comes to 2.5 g a day.",
  actives: [
    {
      name: "Lion's mane",
      qualifier: 'fruiting body',
      perScoop: { amount: '1,500 mg' },
      evidence: { kind: 'studied', range: ['1.8–3.2 g/day'] },
      researchFocus:
        'Cognitive performance and mood; clinical evidence is limited to small trials',
      studies: LIONS_MANE_STUDIES,
    },
    {
      name: 'Cordyceps',
      perScoop: { amount: '1,000 mg' },
      evidence: { kind: 'studied', range: ['1 g/day'] },
      researchFocus: 'Aerobic exercise thresholds; human evidence is limited',
      studies: [
        {
          label: 'Chen et al. 2010',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3110835',
        },
      ],
    },
    {
      name: 'Bacopa',
      qualifier: 'Bacognize',
      perScoop: { amount: '300 mg' },
      evidence: { kind: 'studied', range: ['300 mg/day'] },
      researchFocus: 'Memory and cognitive tests',
      studies: [
        {
          label: 'Kumar et al. 2016',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5075615',
        },
      ],
    },
    {
      name: 'Alpha-GPC',
      qualifier: '50% powder',
      perScoop: { amount: '500 mg', detail: '(250 mg alpha-GPC)' },
      evidence: { kind: 'studied', range: ['250 mg/day'] },
      researchFocus: 'Power output',
      studies: [
        {
          label: 'Marcus et al. 2017',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5629791',
        },
      ],
    },
    {
      name: 'Rhodiola',
      qualifier: '3% rosavins',
      perScoop: { amount: '200 mg' },
      evidence: { kind: 'studied', range: ['100–660 mg/day'] },
      researchFocus: 'Mental fatigue',
      studies: [
        {
          label: 'Shevtsov et al. 2003',
          href: 'https://pubmed.ncbi.nlm.nih.gov/12725561/',
        },
        {
          label: 'Systematic review 2012',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3541197',
        },
      ],
    },
    {
      name: 'CoQ10',
      perScoop: { amount: '300 mg' },
      evidence: { kind: 'studied', range: ['300 mg/day'] },
      researchFocus:
        'Physical fatigue; pairs with PQQ in Guardian for mitochondrial support',
      studies: [
        {
          label: 'Mizuno et al. 2008',
          href: 'https://pubmed.ncbi.nlm.nih.gov/18272335/',
        },
      ],
    },
    {
      name: 'Acetyl-L-carnitine',
      qualifier: 'ALCAR',
      perScoop: { amount: '600 mg' },
      evidence: { kind: 'supporting', note: 'Studied at 2 g/day' },
      researchFocus:
        'Mental fatigue; an acetylcholine precursor that works alongside alpha-GPC',
      studies: [
        {
          label: 'Vermeulen et al. 2004',
          href: 'https://pubmed.ncbi.nlm.nih.gov/15039515/',
        },
      ],
    },
  ],
  flavorSystem: 'cocoa flavor, stevia, salt, beta-cyclodextrin.',
  expertPerspective: STAMETS_PERSPECTIVE,
}
