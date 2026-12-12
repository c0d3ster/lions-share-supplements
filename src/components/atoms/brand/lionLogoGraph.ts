import type { Point } from './graphDrawing'

import {
  distance,
  keyOf,
  parseSegments,
  pointsOf,
  spreadDrawing,
} from './graphDrawing'

// Geometry of public/lion-logo.svg: every line of the mark is an edge between two nodes
const EDGES_PATH =
  'M94 260.8L123.1 300M94 260.8L143 238M94 260.8L169 256M94 260.8L173 300M101.9 340.9L123.1 300M101.9 340.9L150.1 362.5M101.9 340.9L173 300M101.9 340.9L197 335M123.1 300L173 300M131 198.5L143 238M131 198.5L147 178M131 198.5L181.4 212M143 238L169 256M147 178L177.3 185.9M147 178L181.4 212M147.9 413.4L150.1 362.5M147.9 413.4L195.9 408.2M147.9 413.4L197 335M147.9 413.4L210.5 382M150.1 362.5L197 335M169 256L173 300M169 256L181.4 212M169 256L186.8 256M169 256L190.5 228M172.3 154L177.3 185.9M172.3 154L206.3 161.1M172.3 154L216 188M173 300L197 335M173 300L237.8 278M177.3 185.9L181.4 212M181.4 212L190.5 228M181.4 212L216 188M186.8 256L190.5 228M186.8 256L212.3 238M186.8 256L214.1 270M190.5 228L212.3 238M190.5 228L225.1 214M195.9 408.2L201.6 454.4M195.9 408.2L210.5 382M197 335L205 355M201.6 454.4L210.5 382M201.6 454.4L232 424.8M201.6 454.4L236 404M205 355L210.5 382M206.3 161.1L216 188M206.3 161.1L229.2 145.9M210.5 382L236 404M210.5 382L256 358M212.3 238L236 252M214.1 270L236 252M216 188L225.1 214M216 188L229.2 145.9M216 188L256 182M225.1 214L256 220M228.7 309L237.8 278M228.7 309L256 340M228.7 309L283.3 309M229.2 145.9L256 163.1M229.2 145.9L256 182M232 424.8L236 404M232 424.8L241.2 461.3M236 404L241.2 461.3M236 404L256 414M237.8 278L256 246M241.2 461.3L256 414M241.2 461.3L256 430M256 163.1L256 182M256 163.1L282.8 145.9M256 182L256 220M256 182L282.8 145.9M256 182L296 188M256 220L256 246M256 220L286.9 214M256 246L274.2 278M256 340L256 358M256 340L283.3 309M256 358L301.5 382M256 414L256 430M256 414L270.8 461.3M256 414L276 404M256 430L270.8 461.3M270.8 461.3L276 404M270.8 461.3L280 424.8M274.2 278L283.3 309M274.2 278L339 300M276 252L297.9 270M276 252L299.7 238M276 404L280 424.8M276 404L301.5 382M276 404L310.4 454.4M280 424.8L310.4 454.4M282.8 145.9L296 188M282.8 145.9L305.7 161.1M286.9 214L296 188M286.9 214L321.5 228M296 188L305.7 161.1M296 188L330.6 212M296 188L339.7 154M297.9 270L325.2 256M299.7 238L321.5 228M299.7 238L325.2 256M301.5 382L307 355M301.5 382L310.4 454.4M301.5 382L316.1 408.2M301.5 382L364.1 413.4M305.7 161.1L339.7 154M307 355L315 335M310.4 454.4L316.1 408.2M315 335L339 300M315 335L361.9 362.5M315 335L364.1 413.4M315 335L410.1 340.9M316.1 408.2L364.1 413.4M321.5 228L325.2 256M321.5 228L330.6 212M321.5 228L343 256M325.2 256L343 256M330.6 212L334.7 185.9M330.6 212L343 256M330.6 212L365 178M330.6 212L381 198.5M334.7 185.9L339.7 154M334.7 185.9L365 178M339 300L343 256M339 300L388.9 300M339 300L410.1 340.9M339 300L418 260.8M343 256L369 238M343 256L418 260.8M361.9 362.5L364.1 413.4M361.9 362.5L410.1 340.9M365 178L381 198.5M369 238L381 198.5M369 238L418 260.8M388.9 300L410.1 340.9M388.9 300L418 260.8'

export const VIEW_BOX = '80 131.9 352 343.4'

const EYES: Point[] = [
  { x: 212.3, y: 254 },
  { x: 299.7, y: 254 },
]

// Each eyeball is the diamond of four nodes and four lines around its pupil
const EYEBALL_RADIUS = 28

// Timing in ms: the pupils open while the eyeballs fade in around them, then the
// drawing spreads out from the eyeballs at a constant speed, timed to end at SPREAD_END_MS
const EYEBALL_START_MS = 0
export const EYEBALL_FADE_MS = 500
const SPREAD_START_MS = EYEBALL_START_MS + EYEBALL_FADE_MS
export const SPREAD_END_MS = 2500

// Idle, once drawn: a wave replays the spread out from the eyes every cycle
const ECHO_START_MS = SPREAD_END_MS + 3000
export const ECHO_CYCLE_MS = 9000

export type LogoNode = Point & {
  delay: number
  // Eyeball parts fade in; everything else pops (nodes) or draws (lines)
  fade: boolean
  echoDelay: number
}

export type LogoEdge = {
  from: Point
  to: Point
  delay: number
  duration: number
  fade: boolean
  echoDelay: number
}

export type LogoEye = Point & { delay: number }

export type LionLogoGraph = {
  nodes: LogoNode[]
  edges: LogoEdge[]
  eyes: LogoEye[]
  totalMs: number
}

export const buildLionLogoGraph = (): LionLogoGraph => {
  const segments = parseSegments(EDGES_PATH)
  const eyeballNodes = [...pointsOf(segments).values()].filter((point) =>
    EYES.some((eye) => distance(point, eye) <= EYEBALL_RADIUS)
  )
  const eyeballKeys = new Set(eyeballNodes.map(keyOf))
  const isEyeballNode = (point: Point): boolean => eyeballKeys.has(keyOf(point))

  const spread = spreadDrawing({
    segments,
    seeds: eyeballNodes,
    startMs: SPREAD_START_MS,
    endMs: SPREAD_END_MS,
  })
  // The echo starts at the eyeballs, then follows the spread's timing
  const echoOf = (delay: number, fade: boolean): number =>
    ECHO_START_MS + (fade ? 0 : delay - SPREAD_START_MS)

  const nodes = spread.nodes.map((node) => {
    const fade = isEyeballNode(node)
    const delay = fade ? EYEBALL_START_MS : node.delay
    return { ...node, delay, fade, echoDelay: echoOf(node.delay, fade) }
  })

  const edges = spread.edges.map((edge) => {
    const fade = isEyeballNode(edge.from) && isEyeballNode(edge.to)
    return fade
      ? {
          ...edge,
          delay: EYEBALL_START_MS,
          duration: EYEBALL_FADE_MS,
          fade,
          echoDelay: echoOf(edge.delay, fade),
        }
      : { ...edge, fade, echoDelay: echoOf(edge.delay, fade) }
  })

  const totalMs = Math.max(
    ...edges.map(({ delay, duration }) => delay + duration)
  )

  return {
    nodes,
    edges,
    eyes: EYES.map((eye) => ({ ...eye, delay: 0 })),
    totalMs,
  }
}

export const lionLogoGraph = buildLionLogoGraph()
