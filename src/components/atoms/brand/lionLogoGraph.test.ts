import { describe, expect, it } from 'vitest'

import { lionLogoGraph } from './lionLogoGraph'

describe('lionLogoGraph', () => {
  const { nodes, edges, eyes, totalMs } = lionLogoGraph

  it('holds every line and node of the mark', () => {
    expect(edges).toHaveLength(136)
    expect(nodes).toHaveLength(72)
    expect(eyes).toHaveLength(2)
  })

  it('reaches every node, starting with the eyes', () => {
    const firstNode = Math.min(...nodes.map(({ delay }) => delay))

    nodes.forEach(({ delay }) => expect(Number.isFinite(delay)).toBe(true))
    eyes.forEach(({ delay }) => expect(delay).toBeLessThanOrEqual(firstNode))
  })

  it('starts each line once its first end is drawn', () => {
    const delayAt = new Map(
      nodes.map(({ x, y, delay }) => [`${x},${y}`, delay])
    )

    edges.forEach(({ from, to, delay }) => {
      const fromDelay = delayAt.get(`${from.x},${from.y}`) ?? Infinity

      expect(delay).toBeGreaterThanOrEqual(fromDelay)
      expect(delayAt.get(`${to.x},${to.y}`)).toBeGreaterThanOrEqual(fromDelay)
    })
  })

  it('fades in both eyeballs together before anything spreads', () => {
    const eyeballLines = edges.filter(({ fade }) => fade)
    const eyeballNodes = nodes.filter(({ fade }) => fade)
    const eyeballEnd = Math.max(
      ...eyeballLines.map(({ delay, duration }) => delay + duration)
    )

    expect(eyeballLines).toHaveLength(8)
    expect(eyeballNodes).toHaveLength(8)

    new Set(eyeballLines.map(({ delay }) => delay)).forEach((delay) =>
      expect(delay).toBe(eyeballNodes[0]?.delay)
    )
    edges
      .filter(({ fade }) => !fade)
      .forEach(({ delay }) => expect(delay).toBeGreaterThanOrEqual(eyeballEnd))
  })

  it('finishes at 2.5 seconds', () => {
    expect(totalMs).toBeCloseTo(2500)
  })
})
