export type BlendSlug = 'drive' | 'recover' | 'cognition' | 'guardian'

export type Link = {
  label: string
  href: string
}

// One amount, with an optional second line (e.g. elemental content)
export type Amount = {
  amount: string
  detail?: string
}

// Studied actives list the human-trial range. Supporting actives sit under
// or outside a studied amount, so they carry a note in place of the range.
export type Evidence =
  | { kind: 'studied'; range: [string, ...string[]] }
  | { kind: 'supporting'; note: string }

export type Active = {
  name: string
  // Standardization or form, shown softer after the name
  qualifier?: string
  perScoop: Amount
  evidence: Evidence
  researchFocus: string
  studies: [Link, ...Link[]]
}

// Phase 3 store fields attach here
export type BlendCommerce = {
  sku: string
  priceCents: number
}

export type Blend = {
  slug: BlendSlug
  name: string
  timeOfDay: 'AM' | 'PM'
  flavor: string
  scoopGrams: number
  summary: string
  actives: Active[]
  // Extra notes shown under the table, ahead of the flavor line
  notes?: string[]
  flavorSystem: string
  // Field experts, shown under the table and never as a citation
  expertPerspective?: Link
  commerce?: BlendCommerce
}
