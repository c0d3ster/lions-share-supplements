// Shared geometry for marks drawn as graphs (the lion, the molecules): every line is an
// edge between two nodes, and a drawing spreads out from seed nodes at a constant speed

export type Point = { x: number; y: number }

export type Segment = [Point, Point]

export type DrawnNode = Point & { delay: number }

export type DrawnEdge = {
  from: Point
  to: Point
  delay: number
  duration: number
}

export type Drawing = {
  nodes: DrawnNode[]
  edges: DrawnEdge[]
  // Distance from the seeds along the drawing, by node key
  dist: Map<string, number>
}

export const keyOf = ({ x, y }: Point): string => `${x},${y}`

export const distance = (a: Point, b: Point): number =>
  Math.hypot(a.x - b.x, a.y - b.y)

// Reads paths made only of M x y L x y pairs, one per line
export const parseSegments = (path: string): Segment[] =>
  Array.from(
    path.matchAll(/M(-?[\d.]+) (-?[\d.]+)L(-?[\d.]+) (-?[\d.]+)/g),
    ([, x1, y1, x2, y2]) => [
      { x: Number(x1), y: Number(y1) },
      { x: Number(x2), y: Number(y2) },
    ]
  )

export const pointsOf = (segments: Segment[]): Map<string, Point> =>
  new Map(segments.flat().map((point) => [keyOf(point), point]))

// Neighbor keys of every node
export const linksOf = (segments: Segment[]): Map<string, string[]> =>
  segments.reduce((links, [a, b]) => {
    links.set(keyOf(a), [...(links.get(keyOf(a)) ?? []), keyOf(b)])
    links.set(keyOf(b), [...(links.get(keyOf(b)) ?? []), keyOf(a)])
    return links
  }, new Map<string, string[]>())

// Dijkstra from the seeds: each node's distance along the lines
export const shortestDistances = (
  points: Map<string, Point>,
  segments: Segment[],
  seeds: Point[]
): Map<string, number> => {
  const links = linksOf(segments)
  const dist = new Map<string, number>(
    Array.from(points.keys(), (key) => [key, Infinity])
  )
  seeds.forEach((seed) => dist.set(keyOf(seed), 0))
  const done = new Set<string>()

  while (done.size < points.size) {
    const [key, base] = [...dist.entries()]
      .filter(([candidate]) => !done.has(candidate))
      .reduce((best, entry) => (entry[1] < best[1] ? entry : best))
    if (base === Infinity) break
    done.add(key)
    const point = points.get(key)
    ;(links.get(key) ?? []).forEach((other) => {
      const neighbor = points.get(other)
      if (!point || !neighbor) return
      const through = base + distance(point, neighbor)
      if (through < (dist.get(other) ?? Infinity)) dist.set(other, through)
    })
  }

  return dist
}

type SpreadOptions = {
  segments: Segment[]
  seeds: Point[]
  startMs: number
  // The last line finishes drawing exactly now
  endMs: number
}

// Times every node and line so the drawing spreads from the seeds at a constant speed
export const spreadDrawing = ({
  segments,
  seeds,
  startMs,
  endMs,
}: SpreadOptions): Drawing => {
  const points = pointsOf(segments)
  const dist = shortestDistances(points, segments, seeds)
  const distOf = (point: Point): number => dist.get(keyOf(point)) ?? 0
  // The farthest a line's far end sits from the seeds, along the drawing
  const reach = Math.max(
    ...segments.map(([a, b]) => Math.min(distOf(a), distOf(b)) + distance(a, b))
  )
  const speed = reach / (endMs - startMs)
  const timeAt = (point: Point): number => startMs + distOf(point) / speed

  const nodes = Array.from(points.values(), (point) => ({
    ...point,
    delay: timeAt(point),
  }))
  // Each line grows out of whichever end the drawing reaches first
  const edges = segments.map(([a, b]) => {
    const [from, to] = timeAt(a) <= timeAt(b) ? [a, b] : [b, a]
    return {
      from,
      to,
      delay: timeAt(from),
      duration: distance(from, to) / speed,
    }
  })

  return { nodes, edges, dist }
}

// The node closest to the middle of the drawing's bounds
export const centerNode = (segments: Segment[]): Point[] => {
  const points = [...pointsOf(segments).values()]
  const xs = points.map(({ x }) => x)
  const ys = points.map(({ y }) => y)
  const middle = {
    x: (Math.min(...xs) + Math.max(...xs)) / 2,
    y: (Math.min(...ys) + Math.max(...ys)) / 2,
  }
  const closest = points.reduce<Point | undefined>(
    (best, point) =>
      !best || distance(point, middle) < distance(best, middle) ? point : best,
    undefined
  )
  return closest ? [closest] : []
}
