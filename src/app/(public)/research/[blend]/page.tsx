import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import Link from 'next/link'
import { notFound } from 'next/navigation'

import { BlendResearch } from '@/components/organisms'
import { blends, getBlend } from '@/content/blends'

type BlendResearchPageProps = {
  params: Promise<{ blend: string }>
}

// Only the four blends exist; any other slug is a 404
export const dynamicParams = false

export const generateStaticParams = (): { blend: string }[] =>
  blends.map(({ slug }) => ({ blend: slug }))

export const generateMetadata = async ({
  params,
}: BlendResearchPageProps): Promise<Metadata> => {
  const blend = getBlend((await params).blend)

  if (!blend) {
    return {}
  }

  return {
    title: `${blend.name} research`,
    description: `Every active in ${blend.name}, its dose per scoop, the studied range and the studies behind it.`,
  }
}

const BlendResearchPage = async ({
  params,
}: BlendResearchPageProps): Promise<ReactNode> => {
  const blend = getBlend((await params).blend)

  if (!blend) {
    notFound()
  }

  return (
    <>
      <div className='mx-auto max-w-300 px-4 pt-10 sm:px-10'>
        <Link
          href='/research'
          className='font-mono text-[13px] tracking-[0.06em] text-primary-hover underline hover:text-primary'
        >
          All blends
        </Link>
      </div>
      <BlendResearch blend={blend} headingLevel='h1' />
      <div className='h-14' />
    </>
  )
}

export default BlendResearchPage
