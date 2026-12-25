// The rhombic triacontahedron of /projects/icosahedrite, shared by the page's build (the drawing
// without JavaScript) and its script (the drawing the reader turns), so both draw the same first view.
//
// Its 30 faces are golden rhombi, one for each edge of an icosahedron: the rhombus of edge (i, j) has
// the icosahedron's corners i and j as its sharp corners (where five rhombi meet) and the centres of
// the two triangles beside the edge as its blunt ones (where three meet), pushed out until all four
// lie in one plane. So it has 32 corners (12 + 20), 60 edges and the icosahedron's symmetry.

export type Vec = [number, number, number]
/** a rotation, as the rows of a 3 × 3 matrix */
export type Mat = [Vec, Vec, Vec]

const PHI = (1 + Math.sqrt(5)) / 2
const unit = (v: Vec): Vec => {
  const l = Math.hypot(...v)
  return [v[0] / l, v[1] / l, v[2] / l]
}
const add = (...vs: Vec[]): Vec => vs.reduce((a, v) => [a[0] + v[0], a[1] + v[1], a[2] + v[2]], [0, 0, 0] as Vec)
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const scale = (v: Vec, k: number): Vec => [v[0] * k, v[1] * k, v[2] * k]

// the icosahedron: the cyclic permutations of (0, ±1, ±φ), on the unit sphere
const ico: Vec[] = []
for (const a of [-1, 1]) for (const b of [-PHI, PHI]) ico.push(unit([0, a, b]), unit([a, b, 0]), unit([b, 0, a]))
const dist = (p: Vec, q: Vec) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
const side = Math.min(...ico.slice(1).map((v) => dist(ico[0], v)))
const adjacent = (i: number, j: number) => Math.abs(dist(ico[i], ico[j]) - side) < 1e-6
const icoEdges: [number, number][] = []
const icoFaces: [number, number, number][] = []
for (let i = 0; i < 12; i++)
  for (let j = i + 1; j < 12; j++) {
    if (!adjacent(i, j)) continue
    icoEdges.push([i, j])
    for (let k = j + 1; k < 12; k++) if (adjacent(i, k) && adjacent(j, k)) icoFaces.push([i, j, k])
  }

// the blunt corners sit on the directions of the triangles' centres, at the distance that makes each
// rhombus flat (the same for all of them, by symmetry)
const centres = icoFaces.map((f) => unit(add(...f.map((i) => ico[i]))))
const n0 = unit(add(ico[icoEdges[0][0]], ico[icoEdges[0][1]]))
const f0 = icoFaces.findIndex((f) => f.includes(icoEdges[0][0]) && f.includes(icoEdges[0][1]))
const blunt = dot(ico[icoEdges[0][0]], n0) / dot(centres[f0], n0)

/** the 32 corners: 0–11 the sharp ones, 12–31 the blunt ones; the farthest at distance 1 */
const far = Math.max(1, blunt)
export const vertices: Vec[] = [...ico.map((v) => scale(v, 1 / far)), ...centres.map((v) => scale(v, blunt / far))]

/** the 30 faces, each a rhombus of four corner indices in order around it, and its outward normal */
export const faces = icoEdges.map(([i, j]) => {
  const [a, b] = icoFaces.flatMap((f, n) => (f.includes(i) && f.includes(j) ? [12 + n] : []))
  return { corners: [i, a, j, b], normal: unit(add(ico[i], ico[j])) }
})

/** the 60 edges, as pairs of corner indices, each with the two faces it borders */
const edgeMap = new Map<string, { ends: [number, number]; faces: number[] }>()
faces.forEach((f, n) =>
  f.corners.forEach((c, k) => {
    const d = f.corners[(k + 1) % 4]
    const key = c < d ? `${c}-${d}` : `${d}-${c}`
    const e = edgeMap.get(key) ?? { ends: [c, d] as [number, number], faces: [] }
    e.faces.push(n)
    edgeMap.set(key, e)
  }),
)
export const edges = [...edgeMap.values()]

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

/** the first view: a sharp corner (where five rhombi meet) turned toward the reader, then tipped a
 * little so the solid reads as one */
export function initial(): Mat {
  const v = unit(vertices[0])
  // turn v onto +z: about the axis v × z by the angle between them
  const axis: Vec = [v[1], -v[0], 0]
  const len = Math.hypot(axis[0], axis[1])
  const onAxis = axisAngle([axis[0] / len, axis[1] / len, 0], Math.acos(v[2]))
  return multiply(axisAngle([1, 0, 0], -0.38), multiply(axisAngle([0, 1, 0], 0.22), onAxis))
}

/** What to draw for rotation `m`, in a square of side `size`: the faces turned toward the reader
 * (with how much light each gets, 0 to 1), the edges in front and the edges behind as SVG paths,
 * and the corners with whether each is in front. +z points at the reader, +y up. */
export function project(m: Mat, size: number) {
  const r = size * 0.44
  const c = size / 2
  const p = vertices.map((v) => apply(m, v))
  const xy = p.map((v) => [c + r * v[0], c - r * v[1]] as const)
  const f = (n: number) => n.toFixed(1)
  const light: Vec = unit([-0.35, 0.55, 0.76])
  const facing = faces.map((face) => {
    const n = apply(m, face.normal)
    return { corners: face.corners, z: n[2], lit: Math.max(0, dot(n, light)) }
  })
  const front = facing
    .filter((x) => x.z > 1e-9)
    .map((x) => ({ d: `M${x.corners.map((i) => `${f(xy[i][0])} ${f(xy[i][1])}`).join("L")}Z`, lit: x.lit }))
  let near = ""
  let back = ""
  for (const e of edges) {
    const [i, j] = e.ends
    const d = `M${f(xy[i][0])} ${f(xy[i][1])}L${f(xy[j][0])} ${f(xy[j][1])}`
    if (e.faces.some((k) => facing[k].z > 1e-9)) near += d
    else back += d
  }
  // a corner is seen if a face turned toward the reader has it (the outline's corners too)
  const seen = new Set(facing.filter((x) => x.z > 1e-9).flatMap((x) => x.corners))
  const points = xy.map(([x, y], i) => ({ x: f(x), y: f(y), front: seen.has(i) }))
  return { front, near, far: back, points }
}
