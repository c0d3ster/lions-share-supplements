'use client'

import type { ReactNode } from 'react'

import { useEffect, useRef, useState } from 'react'

import { RevealContext } from './revealContext'

type RevealProps = {
  children: ReactNode
  className?: string
  // Don't start before this many ms after page load, e.g. to follow the hero logo
  notBefore?: number
}

// Holds the motion-* animations inside it until it scrolls into view, then plays them once
export const Reveal = ({
  children,
  className,
  notBefore = 0,
}: RevealProps): ReactNode => {
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    // Tells the inline script in layout.tsx that hydration happened, so it
    // keeps holding Reveal content until it scrolls into view
    document.documentElement.dataset.hydrated = '1'
    const element = ref.current
    if (!element) return
    // Without IntersectionObserver (old browsers, tests), just show it
    if (!('IntersectionObserver' in window)) {
      const shown = setTimeout(setRevealed, 0, true)
      return (): void => clearTimeout(shown)
    }
    let timer: ReturnType<typeof setTimeout> | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        timer = setTimeout(
          setRevealed,
          Math.max(0, notBefore - performance.now()),
          true
        )
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    )
    observer.observe(element)
    return (): void => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [notBefore])

  return (
    <RevealContext value={revealed}>
      <div
        ref={ref}
        className={className}
        data-reveal=''
        data-revealed={revealed ? '' : undefined}
      >
        {children}
      </div>
    </RevealContext>
  )
}
