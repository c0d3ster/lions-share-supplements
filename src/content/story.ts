import type { BlendSlug } from './blends'

// Brand story copy, from the Lion's Share brand document (mission, positioning and
// each blend's back-of-label story)

export const MISSION =
  "Most supplement labels are a guessing game: proprietary blends that hide the numbers, doses too small to do anything, ingredients picked for the label instead of the results. Lion's Share exists to end the guessing. Four blends, split by what your body actually needs morning versus night, each one dosed to the same numbers used in real research, not sprinkled in for show."

export const NAME_STORY = [
  "The lion's share is the biggest portion, the one that goes to whoever earned it. That's the whole premise: the biggest, realest share of what actually works, instead of a little of everything for the sake of a long ingredient list.",
  'Each of the four blends is built around one clear anchor ingredient, so the products stay distinct from each other instead of blurring together. The anchor sets the purpose, and everything else in the jar is there to back it up.',
]

export const PROMISES: { title: string; body: string }[] = [
  {
    title: 'Real doses',
    body: 'Every ingredient is present at a dose supported by research, the same amounts used in published human trials, and every one of them is printed on the label.',
  },
  {
    title: 'No fairy dust',
    body: 'No proprietary blends hiding the numbers, and no ingredient at a tenth of its studied dose just so it can appear on the front of the jar.',
  },
  {
    title: 'No hidden hormones',
    body: "Nothing in the line feeds the hormonal feedback loop. No prohormones, no DHEA, no pregnenolone. Your body's own signal stays in charge.",
  },
]

// Each blend's back-of-label story
export const BLEND_STORIES: Record<BlendSlug, string> = {
  drive:
    "Anabolics and prohormones borrow strength today by shutting down your body's own signal. The hypothalamus senses the synthetic androgen, backs off, and natural production stalls, sometimes for months after you stop. Drive works differently. Nothing in it suppresses your HPTA. Tongkat ali and cistanche support the free testosterone your body already makes; they don't replace or override the signal that makes it. Vitality without the trade-off. A full pride, not a borrowed one.",
  recover:
    "Strength isn't just what you bring to the fight, it's what lets you recover from it. A lion spends most of its day resting, not because it's weak, but because real power needs real recovery to keep showing up. Ashwagandha and magnesium don't sedate you. They help your body do the repair work it's supposed to do overnight, so tomorrow's hunt starts from full strength instead of a deficit.",
  cognition:
    "Out there, the difference between the hunter and the hunted is who notices first. A lion survives on sharp attention, not brute force alone: reading the wind, catching the movement in the grass before it becomes a threat or an opportunity. Lion's mane and alpha-GPC aren't about grinding harder. They're about staying sharp enough to see what's coming before everyone else does.",
  guardian:
    "Being the biggest thing in the room doesn't mean you're invincible, it means you have more to protect. A lion's strength doesn't exempt it from injury or threat; it just raises the stakes when it isn't defended. Reishi and lion's mane work quietly in the background, so the strength you've built holds up over time instead of being one bad season away from falling apart.",
}

export const SOURCING: { title: string; body: string }[] = [
  {
    title: 'Fruiting body mushrooms',
    body: 'Lion\'s mane and reishi come from the mushroom itself, not "mycelium on grain," which is roots grown on rice or oats and sold with the starch still in it.',
  },
  {
    title: 'Measured by beta-glucans',
    body: 'Mushroom potency is judged by beta-glucans, the real active, not by "polysaccharides," a number grain starch inflates.',
  },
  {
    title: 'Standardized actives',
    body: "Extracts are bought by their active compound at a stated strength: tongkat ali at 2% eurycomanone, KSM-66 ashwagandha at 5% withanolides, PrimaVie shilajit. Unstandardized powder can't be dosed reliably.",
  },
  {
    title: 'Checked, not trusted',
    body: 'Ingredients are bought against a certificate of analysis, and the mushrooms are third-party tested for heavy metals and mold.',
  },
]
