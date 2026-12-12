import type { Blend } from './types'

import { LIONS_MANE_STUDIES, STAMETS_PERSPECTIVE } from './shared'

export const guardian: Blend = {
  slug: 'guardian',
  name: 'Guardian',
  timeOfDay: 'PM',
  tier: 'Silver',
  flavor: 'Very Vanilla',
  scoopGrams: 5,
  tagline: 'Even the strongest beast still needs to protect itself.',
  benefit: 'Calm, immune and neuroprotective support',
  anchor: 'reishi, 1,000 mg',
  summary: 'Calm, immune and neuroprotective support, anchored by reishi.',
  actives: [
    {
      name: 'Reishi',
      qualifier: 'fruiting body',
      perScoop: { amount: '1,000 mg' },
      evidence: { kind: 'studied', range: ['500–1,000 mg/day'] },
      researchFocus: 'Psychological stress, fitness and immune response',
      studies: [
        {
          label: 'Reishi stress trial 2024',
          href: 'https://pubmed.ncbi.nlm.nih.gov/39241163/',
        },
        {
          label: 'Reishi beta-glucan trial 2023',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9914031',
        },
      ],
    },
    {
      name: "Lion's mane",
      qualifier: 'fruiting body',
      perScoop: { amount: '1,000 mg' },
      evidence: {
        kind: 'studied',
        range: ['1.8–3.2 g/day', '2.5 g/day with Cognition'],
      },
      researchFocus:
        'Cognitive performance and mood; clinical evidence is limited to small trials',
      studies: LIONS_MANE_STUDIES,
    },
    {
      name: 'Chaga',
      qualifier: 'fruiting body',
      perScoop: { amount: '800 mg' },
      evidence: { kind: 'supporting', note: 'No human trials yet' },
      researchFocus: 'Antioxidant and immune activity (lab and animal studies)',
      studies: [
        {
          label: 'Chaga review 2024',
          href: 'https://pubmed.ncbi.nlm.nih.gov/38813471/',
        },
      ],
    },
    {
      name: 'Turkey tail',
      qualifier: 'fruiting body',
      perScoop: { amount: '800 mg' },
      evidence: { kind: 'supporting', note: 'Studied as PSP extract' },
      researchFocus: 'Gut microbiome',
      studies: [
        {
          label: 'Pallav et al. 2014',
          href: 'https://pubmed.ncbi.nlm.nih.gov/25006989/',
        },
      ],
    },
    {
      name: 'PQQ',
      perScoop: { amount: '20 mg' },
      evidence: { kind: 'studied', range: ['20 mg/day'] },
      researchFocus: 'Memory and attention',
      studies: [
        {
          label: 'PQQ cognition trial 2023',
          href: 'https://pubs.rsc.org/en/content/articlelanding/2023/fo/d2fo01515c',
        },
        {
          label: 'BioPQQ brain blood flow trial',
          href: 'https://pubmed.ncbi.nlm.nih.gov/27526146/',
        },
      ],
    },
    {
      name: 'Curcumin',
      qualifier: '95% curcuminoids',
      perScoop: { amount: '500 mg' },
      evidence: { kind: 'studied', range: ['500 mg/day'] },
      researchFocus: 'Inflammation and oxidative stress markers',
      studies: [
        {
          label: 'Panahi et al.',
          href: 'https://dro.deakin.edu.au/articles/journal_contribution/Curcuminoids_plus_piperine_improve_nonalcoholic_fatty_liver_disease_A_clinical_trial/26815318',
        },
      ],
    },
    {
      name: 'Piperine',
      qualifier: '95%',
      perScoop: { amount: '10 mg' },
      evidence: { kind: 'studied', range: ['5–20 mg/day'] },
      researchFocus: 'Curcumin absorption',
      studies: [
        {
          label: 'Shoba et al. 1998',
          href: 'https://pubmed.ncbi.nlm.nih.gov/9619120/',
        },
      ],
    },
  ],
  flavorSystem: 'vanilla flavor, stevia, salt, beta-cyclodextrin.',
  expertPerspective: STAMETS_PERSPECTIVE,
}
