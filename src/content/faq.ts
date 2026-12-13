import type { Link } from './blends'

export type FaqItem = {
  question: string
  answer: [string, ...string[]]
  // Optional follow-up link shown under the answer
  link?: Link
}

export const FAQ: FaqItem[] = [
  {
    question: 'Can I take more than one blend?',
    answer: [
      "That's how they're built. Drive and Cognition go together in the morning, Recover and Guardian at night.",
      "Cognition and Guardian both carry lion's mane. Taken together they add up to 2.5 g a day, still inside the studied range.",
    ],
    link: { label: 'See the daily routine', href: '/blends' },
  },
  {
    question: 'When and how do I take each one?',
    answer: [
      'One 5 g scoop of each. Stir the morning blends into coffee or a protein shake, and the night blends into an evening shake. With or without food is fine.',
    ],
  },
  {
    question: 'What does "Supporting" mean on the research pages?',
    answer: [
      "A Supporting ingredient backs up the blend's anchor at an amount under or outside the one used in human trials. Every one of them is tagged and carries a note saying exactly that, so nothing passes as more proven than it is.",
    ],
    link: { label: 'Read the research', href: '/research' },
  },
  {
    question: 'Is it tested?',
    answer: [
      'Every ingredient is bought against a certificate of analysis, and the mushrooms are third-party tested for heavy metals and mold.',
    ],
    link: { label: 'How we source', href: '/story' },
  },
  {
    question: 'Is there caffeine? Is it vegan?',
    answer: [
      "None of the four blends has caffeine. Drive is made to go in your coffee, and its L-theanine smooths out the caffeine you're already drinking.",
      "We don't label any blend vegan yet: Drive's vitamin D3 doesn't come from a vegan source. Every ingredient and its amount is listed on each blend's research page.",
    ],
  },
  {
    question: 'Can I take it with medication, or while pregnant?',
    answer: [
      'Talk to your doctor first, especially if you take thyroid, blood pressure, blood sugar or blood-thinning medication. Ingredients like ashwagandha and curcumin can interact with them.',
      'Not for use while pregnant or nursing, or by anyone under 18.',
    ],
  },
  {
    question: 'How long until I notice anything?',
    answer: [
      'Some effects show up fast, like the calm from L-theanine or better sleep from glycine and magnesium. Most of the studies behind our doses ran 4 to 12 weeks, so give it at least a month of daily use.',
    ],
  },
  {
    question: 'What does it taste like?',
    answer: [
      'Drive is caramel mocha, Cognition double chocolate, Recover chocolate covered cherry and Guardian very vanilla. The morning and night pairs were flavored to go together, and all four are sweetened with stevia, not sugar.',
    ],
  },
  {
    question: 'When does it ship?',
    answer: [
      "We haven't launched yet. Join the waitlist and you'll get 10% off your first order when we do.",
    ],
    link: { label: 'Join the waitlist', href: '#waitlist' },
  },
]
