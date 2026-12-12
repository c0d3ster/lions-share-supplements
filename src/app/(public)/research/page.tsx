import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { BLEND_ACCENT } from '@/components/molecules'
import { BlendResearch } from '@/components/organisms'
import { blends } from '@/content/blends'

export const metadata: Metadata = {
  title: 'Research',
  description:
    "Every active ingredient in each Lion's Share blend, the amount in a scoop, the range used in human studies, and the studies themselves.",
}

const PRINCIPLES: { title: string; body: string }[] = [
  {
    title: 'Studied doses, not label doses',
    body: "Every active sits inside the range used in human trials. If an effective amount doesn't fit the scoop, the ingredient doesn't go in.",
  },
  {
    title: 'Standardized extracts',
    body: 'Extracts are bought by their active compound, and branded where the trials used a brand: KSM-66, PrimaVie, Bacognize.',
  },
  {
    title: 'Fruiting body mushrooms',
    body: 'Measured by beta-glucans, not polysaccharides. No mycelium grown on grain, whose starch inflates the numbers.',
  },
  {
    title: 'Nothing that touches the HPTA',
    body: 'No prohormones, DHEA or pregnenolone. Drive supports the free testosterone your body already makes rather than overriding the signal.',
  },
]

const ResearchPage = (): ReactNode => {
  return (
    <>
      <section className='mx-auto max-w-320 px-4 py-14 sm:px-10 sm:pt-20'>
        <p className='mb-5 font-mono text-[13px] tracking-[0.08em] text-primary-hover uppercase'>
          Research · Every dose, every study
        </p>
        <h1 className='mb-6 max-w-205 text-[40px] leading-[1.05] font-normal sm:text-5xl lg:text-[64px]'>
          Every dose, and the research behind it.
        </h1>
        <p className='mb-10 max-w-170 text-[17px] leading-relaxed text-text-soft sm:text-[19px]'>
          This is the page our labels point to. For each blend you&apos;ll find
          every active ingredient, the amount in a scoop, the range used in
          human studies, and the studies themselves.
        </p>
        <nav aria-label='Blends' className='flex flex-wrap gap-2.5'>
          {blends.map(({ slug, name }) => (
            <a
              key={slug}
              href={`#${slug}`}
              className={`border border-text px-4.5 py-3 font-mono text-sm text-text transition-colors ${BLEND_ACCENT[slug].hover}`}
            >
              {name}
            </a>
          ))}
        </nav>
      </section>

      <section className='border-y border-border bg-band'>
        <div className='mx-auto max-w-320 px-4 py-20 sm:px-10'>
          <h2 className='mb-10 text-[32px] font-normal sm:text-[40px]'>
            How we choose and dose
          </h2>
          <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-8'>
            {PRINCIPLES.map(({ title, body }) => (
              <div key={title} className='border-t border-text pt-4.5'>
                <h3 className='mb-2.5 text-[22px] font-normal'>{title}</h3>
                <p className='text-[15px] leading-relaxed text-text-soft'>
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {blends.map((blend) => (
        <BlendResearch key={blend.slug} blend={blend} />
      ))}

      <div className='h-14' />
    </>
  )
}

export default ResearchPage
