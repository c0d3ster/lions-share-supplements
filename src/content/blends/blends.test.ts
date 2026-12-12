import { describe, expect, it } from 'vitest'

import { blends, getBlend, getPair } from '.'

const allActives = blends.flatMap((blend) =>
  blend.actives.map((active) => ({ blend: blend.name, ...active }))
)

// Research publishers and the expert-perspective host. Anything else (a
// supplier or retail store) fails the test.
const ALLOWED_HOSTS = new Set([
  'pmc.ncbi.nlm.nih.gov',
  'pubmed.ncbi.nlm.nih.gov',
  'informahealthcare.com',
  'link.springer.com',
  'jissn.biomedcentral.com',
  'www.ahajournals.org',
  'pubs.rsc.org',
  'dro.deakin.edu.au',
  'www.hubermanlab.com',
])

describe('blend data', () => {
  it('has the four blends in canvas order', () => {
    expect(blends.map(({ slug }) => slug)).toEqual([
      'drive',
      'recover',
      'cognition',
      'guardian',
    ])
  })

  it.each(allActives)(
    '$blend $name has a dose, studied range and a study',
    ({ perScoop, evidence, studies }) => {
      expect(perScoop.amount.trim()).not.toBe('')

      if (evidence.kind === 'studied') {
        expect(evidence.range.every((line) => line.trim() !== '')).toBe(true)
      }

      expect(studies.length).toBeGreaterThan(0)

      for (const study of studies) {
        expect(study.label.trim()).not.toBe('')
        expect(study.href).toMatch(/^https:\/\//)
      }
    }
  )

  it('gives every Supporting row its studied-amount note', () => {
    const supporting = allActives.flatMap(({ name, evidence }) =>
      evidence.kind === 'supporting' ? [{ name, note: evidence.note }] : []
    )

    expect(supporting.map(({ name }) => name)).toEqual([
      'Cistanche',
      'Vitamin D3',
      'Acetyl-L-carnitine',
      'Chaga',
      'Turkey tail',
    ])

    for (const { note } of supporting) {
      expect(note.trim()).not.toBe('')
    }
  })

  it('links only to research and expert sources, never a supplier or store', () => {
    const hrefs = blends.flatMap((blend) => [
      ...blend.actives.flatMap(({ studies }) => studies.map(({ href }) => href)),
      ...(blend.expertPerspective ? [blend.expertPerspective.href] : []),
    ])

    for (const href of hrefs) {
      expect(ALLOWED_HOSTS).toContain(new URL(href).hostname)
    }
  })

  it('looks blends up by slug', () => {
    expect(getBlend('guardian')?.name).toBe('Guardian')
    expect(getBlend('forge')).toBeUndefined()
  })

  it.each(blends)('$name card anchor matches its first active dose', (blend) => {
    const [anchor] = blend.actives

    expect(blend.anchor.endsWith(`, ${anchor!.perScoop.amount}`)).toBe(true)
  })

  it('pairs blends by time of day', () => {
    const pairs = blends.map((blend) => [blend.slug, getPair(blend)?.slug])

    expect(pairs).toEqual([
      ['drive', 'cognition'],
      ['recover', 'guardian'],
      ['cognition', 'drive'],
      ['guardian', 'recover'],
    ])
  })
})
