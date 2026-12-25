// The icosahedron of /projects/icosahedrite, shared by the page's build (the drawing without
// JavaScript) and its script (the drawing the reader turns), so both draw the same first view.

export type Vec = [number, number, number]
/** a rotation, as the rows of a 3 × 3 matrix */
export type Mat = [Vec, Vec, Vec]

const PHI = (1 + Math.sqrt(5)) / 2

// the 12 vertices: the cyclic permutations of (0, ±1, ±φ), scaled to the unit sphere
const raw: Vec[] = []
for (const a of [-1, 1]) for (const b of [-PHI, PHI]) raw.push([0, a, b], [a, b, 0], [b, 0, a])
const norm = Math.hypot(1, PHI)
export const vertices: Vec[] = raw.map(([x, y, z]) => [x / norm, y / norm, z / norm])

const dist = (p: Vec, q: Vec) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
const edgeLength = Math.min(...vertices.slice(1).map((v) => dist(vertices[0], v)))
const adjacent = (i: number, j: number) => Math.abs(dist(vertices[i], vertices[j]) - edgeLength) < 1e-6

/** the 30 edges, as pairs of vertex indices */
export const edges: [number, number][] = []
/** the 20 faces, as triples of vertex indices */
export const faces: [number, number, number][] = []
for (let i = 0; i < 12; i++)
  for (let j = i + 1; j < 12; j++) {
    if (!adjacent(i, j)) continue
    edges.push([i, j])
    for (let k = j + 1; k < 12; k++) if (adjacent(i, k) && adjacent(j, k)) faces.push([i, j, k])
  }
/** for each edge, the two faces it borders */
const edgeFaces = edges.map(([i, j]) =>
  faces.flatMap((f, n) => (f.includes(i) && f.includes(j) ? [n] : [])),
)

export const apply = (m: Mat, v: Vec): Vec => [
  m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2],
  m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2],
  m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2],
]
export const multiply = (a: Mat, b: Mat): Mat =>
  [0, 1, 2].map((r) => [0, 1, 2].map((c) => a[r][0] * b[0][c] + a[r][1] * b[1][c] + a[r][2] * b[2][c])) as Mat

/** the rotation by `angle` (radians) about the unit axis `u` (Rodrigues) */
export function axisAngle(u: Vec, angle: number): Mat {
  const [x, y, z] = u
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  const t = 1 - c
  return [
    [t * x * x + c, t * x * y - s * z, t * x * z + s * y],
    [t * x * y + s * z, t * y * y + c, t * y * z - s * x],
    [t * x * z - s * y, t * y * z + s * x, t * z * z + c],
  ]
}

/** the first view: vertex 0 turned toward the reader, then tipped a little so the solid reads as one */
export function initial(): Mat {
  const v = vertices[0]
  // turn v onto +z: about the axis v × z by the angle between them
  const axis: Vec = [v[1], -v[0], 0]
  const len = Math.hypot(axis[0], axis[1])
  const onAxis = axisAngle([axis[0] / len, axis[1] / len, 0], Math.acos(v[2]))
  return multiply(axisAngle([1, 0, 0], -0.38), multiply(axisAngle([0, 1, 0], 0.22), onAxis))
}

/** What to draw for rotation `m`, in a square of side `size`: the faces turned toward the reader
 * (with how much light each gets, 0 to 1), the edges in front and the edges behind as SVG paths,
 * and the vertices with whether each is in front. +z points at the reader, +y up. */
export function project(m: Mat, size: number) {
  const r = size * 0.42
  const c = size / 2
  const p = vertices.map((v) => apply(m, v))
  const xy = p.map((v) => [c + r * v[0], c - r * v[1]] as const)
  const f = (n: number) => n.toFixed(1)
  const light: Vec = [-0.35, 0.55, 0.76]
  const facing = faces.map((t) => {
    // the outward normal of a face of a centred convex solid points along its centroid
    const n = [0, 1, 2].map((a) => (p[t[0]][a] + p[t[1]][a] + p[t[2]][a]) / 3) as Vec
    const l = Math.hypot(...n)
    return { t, z: n[2] / l, lit: Math.max(0, (n[0] * light[0] + n[1] * light[1] + n[2] * light[2]) / l) }
  })
  const front = facing
    .filter((x) => x.z > 1e-9)
    .map((x) => ({ d: `M${x.t.map((i) => `${f(xy[i][0])} ${f(xy[i][1])}`).join("L")}Z`, lit: x.lit }))
  let near = ""
  let far = ""
  edges.forEach(([i, j], n) => {
    const d = `M${f(xy[i][0])} ${f(xy[i][1])}L${f(xy[j][0])} ${f(xy[j][1])}`
    if (edgeFaces[n].some((k) => facing[k].z > 1e-9)) near += d
    else far += d
  })
  // a vertex is seen if a face turned toward the reader has it (the outline's vertices too)
  const seen = new Set(facing.filter((x) => x.z > 1e-9).flatMap((x) => x.t))
  const points = xy.map(([x, y], i) => ({ x: f(x), y: f(y), front: seen.has(i) }))
  return { front, near, far, points }
}
