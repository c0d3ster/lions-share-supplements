'use client'

import type { ReactNode } from 'react'

import { useEffect, useRef } from 'react'

import { useRevealed } from './revealContext'

type CountUpProps = {
  // Text that starts with a number, such as '2,000 IU' or '1.5 g'
  value: string
  delay?: number
  duration?: number
}

type ParsedValue = { target: number; decimals: number; rest: string }

const parseValue = (value: string): ParsedValue | null => {
  const number = /^\d[\d,]*(?:\.\d+)?/.exec(value)?.[0]
  if (!number) return null
  return {
    target: Number(number.replace(/,/g, '')),
    decimals: number.split('.')[1]?.length ?? 0,
    rest: value.slice(number.length),
  }
}

const easeOut = (t: number): number => 1 - (1 - t) ** 3

// Counts the leading number up from zero once its Reveal plays. The server renders the
// final text, and the count writes to the DOM directly so it never re-renders.
export const CountUp = ({
  value,
  delay = 0,
  duration = 900,
}: CountUpProps): ReactNode => {
  const ref = useRef<HTMLSpanElement>(null)
  const revealed = useRevealed()

  useEffect(() => {
    const element = ref.current
    const parsed = parseValue(value)
    if (!revealed || !element || !parsed) return
    // No matchMedia (old browsers, tests) means no animation
    const reduceMotion =
      !('matchMedia' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const { target, decimals, rest } = parsed
    const format = (amount: number): string =>
      `${amount.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${rest}`
    const start = performance.now() + delay
    let frame = 0
    const tick = (now: number): void => {
      const progress = Math.min(1, Math.max(0, (now - start) / duration))
      element.textContent = format(target * easeOut(progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    element.textContent = format(0)
    frame = requestAnimationFrame(tick)
    return (): void => {
      cancelAnimationFrame(frame)
      element.textContent = value
    }
  }, [revealed, value, delay, duration])

  return <span ref={ref}>{value}</span>
}
