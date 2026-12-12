import type { Blend } from './types'

export const recover: Blend = {
  slug: 'recover',
  name: 'Recover',
  timeOfDay: 'PM',
  tier: 'Gold',
  flavor: 'Chocolate Covered Cherry',
  scoopGrams: 5,
  tagline: 'Even the fiercest lion rests after the hunt.',
  benefit: 'Sleep, stress and overnight recovery',
  anchor: 'ashwagandha (KSM-66), 400 mg',
  summary:
    'Sleep, stress and overnight recovery, anchored by KSM-66 ashwagandha. Ashwagandha trials generally ran 8 weeks or longer, so expect the effect to build over weeks rather than the first night.',
  actives: [
    {
      name: 'Ashwagandha (KSM-66, 5% withanolides)',
      perScoop: { amount: '400 mg' },
      evidence: { kind: 'studied', range: ['250–600 mg/day'] },
      researchFocus: 'Stress, cortisol and sleep quality',
      studies: [
        {
          label: 'Salve et al. 2019',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6979308',
        },
        {
          label: 'Langade et al. 2019',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6827862',
        },
      ],
    },
    {
      name: 'Magnesium glycinate',
      perScoop: { amount: '1,900 mg', detail: '(250 mg magnesium)' },
      evidence: { kind: 'studied', range: ['250 mg/day magnesium'] },
      researchFocus: 'Sleep quality and insomnia symptoms',
      studies: [
        {
          label: 'Schuster et al. 2025',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12412596',
        },
      ],
    },
    {
      name: 'Glycine',
      perScoop: { amount: '2.0 g total', detail: '(500 mg free + 1.5 g bound)' },
      evidence: { kind: 'studied', range: ['3 g before bed'] },
      researchFocus: 'Subjective sleep quality and time to fall asleep',
      studies: [
        {
          label: 'Inagawa et al. 2006',
          href: 'https://link.springer.com/article/10.1111/j.1479-8425.2006.00193.x',
        },
        {
          label: 'Yamadera et al. 2007',
          href: 'https://link.springer.com/article/10.1111/j.1479-8425.2007.00262.x',
        },
      ],
    },
    {
      name: 'Taurine',
      perScoop: { amount: '1,000 mg' },
      evidence: { kind: 'studied', range: ['0.5–6 g/day'] },
      researchFocus: 'Blood pressure, heart rate and metabolic markers',
      studies: [
        {
          label: 'Sun et al. 2016',
          href: 'https://www.ahajournals.org/doi/10.1161/hypertensionaha.115.06624',
        },
        {
          label: 'Metabolic meta-analysis, 2024',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11099170',
        },
      ],
    },
    {
      name: 'Tart cherry (10% anthocyanins)',
      perScoop: { amount: '500 mg' },
      evidence: { kind: 'studied', range: ['480 mg/day'] },
      researchFocus: 'Muscle soreness and strength recovery after exercise',
      studies: [
        {
          label: 'Levers et al. 2015',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4647629',
        },
        {
          label: 'Levers et al. 2016',
          href: 'https://jissn.biomedcentral.com/track/pdf/10.1186/s12970-016-0133-z',
        },
      ],
    },
    {
      name: 'Apigenin (98%)',
      perScoop: { amount: '100 mg' },
      evidence: { kind: 'studied', range: ['400 mg/day chamomile extract'] },
      researchFocus:
        'Sleep quality, studied as chamomile extract, where apigenin is the active',
      studies: [
        {
          label: 'Adib-Hajbaghery & Mousavi 2017',
          href: 'https://pubmed.ncbi.nlm.nih.gov/29154054/',
        },
      ],
    },
  ],
  notes: [
    "Magnesium sits under the 350 mg/day upper limit for supplemental magnesium. Don't take another magnesium supplement on top of Recover.",
  ],
  flavorSystem:
    'cocoa, black cherry and vanilla flavor, stevia, salt, beta-cyclodextrin.',
}
