import type { Blend } from './types'

export const drive: Blend = {
  slug: 'drive',
  name: 'Drive',
  timeOfDay: 'AM',
  tier: 'Gold',
  flavor: 'Caramel Mocha',
  scoopGrams: 5,
  tagline:
    "A lion doesn't just lead the pride, he ensures there's a pride to lead.",
  benefit: 'Energy, drive and healthy testosterone support',
  anchor: 'tongkat ali, 200 mg',
  pitch:
    "Energy, drive and healthy testosterone support. Anchored by tongkat ali, with cistanche and PrimaVie shilajit, and nothing that suppresses your body's own signal.",
  story: {
    heading: 'A full pride, not a borrowed one.',
    paragraphs: [
      "Anabolics and prohormones borrow strength today by shutting down your body's own signal. The hypothalamus senses the synthetic androgen, backs off, and natural production stalls, sometimes for months after you stop.",
      "Drive works differently. Nothing in it suppresses your HPTA. Tongkat ali and cistanche support the free testosterone your body already makes. They don't replace or override the signal that makes it. Vitality without the trade-off.",
    ],
  },
  howTo: [
    {
      title: 'One 5 g scoop each morning',
      detail:
        'Take it daily. Tongkat ali and creatine both work best taken consistently.',
    },
    {
      title: 'Stir into 8–16 oz of coffee or a protein shake',
      detail: 'The caramel mocha profile was built for a morning coffee.',
    },
    {
      title: 'Add Cognition for the full morning stack',
      detail:
        'Drive covers energy and vitality, Cognition covers focus and memory. Both go in the same cup. On training days, extra creatine on top is fine.',
    },
  ],
  summary:
    'Energy, drive and healthy testosterone support, anchored by tongkat ali. Rows marked Supporting are there for how they work with the anchor, and the table shows what evidence they have.',
  actives: [
    {
      name: 'Tongkat ali',
      qualifier: '2% eurycomanone',
      perScoop: { amount: '200 mg' },
      evidence: { kind: 'studied', range: ['200 mg/day'] },
      researchFocus: 'Stress hormones, testosterone and mood',
      why: 'Supports healthy free testosterone levels, drive and energy',
      studies: [
        {
          label: 'Talbott et al. 2013',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3669033',
        },
      ],
    },
    {
      name: 'Cistanche',
      qualifier: '50% echinacoside',
      perScoop: { amount: '200 mg' },
      evidence: { kind: 'supporting', note: 'Label serving 200 mg' },
      researchFocus:
        "Testosterone synthesis through steroidogenic enzymes, alongside tongkat's effect on SHBG (animal studies)",
      why: 'Supports vitality through phenylethanoid glycosides',
      studies: [
        {
          label: 'Wang et al. 2016',
          href: 'https://informahealthcare.com/doi/full/10.3109/13880209.2015.1050114',
        },
        {
          label: 'Echinacoside rat study',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6213239',
        },
      ],
    },
    {
      name: 'Shilajit',
      qualifier: 'PrimaVie',
      perScoop: { amount: '250 mg' },
      evidence: { kind: 'studied', range: ['250–500 mg/day'] },
      researchFocus: 'Muscle strength under fatigue and testosterone',
      why: 'Supports cellular energy and endurance',
      studies: [
        {
          label: 'Keller et al. 2019',
          href: 'https://link.springer.com/content/pdf/10.1186/s12970-019-0270-2.pdf',
        },
        {
          label: 'Pandit et al. 2016',
          href: 'https://pubmed.ncbi.nlm.nih.gov/26395129/',
        },
      ],
    },
    {
      name: 'L-theanine',
      perScoop: { amount: '250 mg' },
      evidence: { kind: 'studied', range: ['200 mg/day'] },
      researchFocus: 'Stress, sleep quality and verbal fluency',
      why: 'Smooths the edge for calm, steady focus',
      studies: [
        {
          label: 'Hidese et al. 2019',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6836118',
        },
      ],
    },
    {
      name: 'Zinc bisglycinate',
      perScoop: { amount: '80 mg', detail: '(23 mg zinc)' },
      evidence: { kind: 'studied', range: ['~30 mg/day zinc'] },
      researchFocus: 'Testosterone, mainly in people low in zinc',
      why: 'Supports normal testosterone production',
      studies: [
        {
          label: 'Prasad et al. 1996',
          href: 'https://pubmed.ncbi.nlm.nih.gov/8875519/',
        },
      ],
    },
    {
      name: 'Vitamin D3',
      perScoop: { amount: '2,000 IU' },
      evidence: { kind: 'supporting', note: 'Foundational' },
      researchFocus: 'Vitamin D status; testosterone results are mixed',
      why: 'Foundational support for hormone and immune health',
      studies: [
        {
          label: 'Pilz et al. 2011',
          href: 'https://pubmed.ncbi.nlm.nih.gov/21154195/',
        },
        {
          label: 'Graz Vitamin D&TT trial',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6842386',
        },
      ],
    },
    {
      name: 'Creatine monohydrate',
      perScoop: { amount: '3,000 mg' },
      evidence: { kind: 'studied', range: ['3–5 g/day'] },
      researchFocus: 'Strength, power and recovery',
      why: 'Supports strength, power and cognition',
      studies: [
        {
          label: 'ISSN position stand 2017',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5469049',
        },
      ],
    },
  ],
  flavorSystem:
    'caramel, cocoa and vanilla flavor, stevia, salt, beta-cyclodextrin.',
  expertPerspective: {
    label: 'Dr. Kyle Gillett on tongkat ali and hormone optimization (Huberman Lab)',
    href: 'https://www.hubermanlab.com/episode/dr-kyle-gillett-tools-for-hormone-optimization-in-males',
  },
}
