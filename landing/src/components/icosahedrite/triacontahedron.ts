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

// ---------------------------------------------------------------- the two rhombohedra
// The triacontahedron is the zonohedron of its six five-fold axes: every point of it is a sum
// t1·g1 + … + t6·g6 with each t between 0 and 1, where g1 … g6 are the six axes (one corner of each
// opposite pair of the icosahedron) at the length of its edges. Such a solid falls apart into one
// parallelepiped per three of its axes, C(6, 3) = 20 of them; as all the axes have one length, each is
// a golden rhombohedron, the tall (prolate) one or the flat (oblate) one, ten of each. Where each sits
// comes from lifting the axes into four dimensions with heights of no special kind: the solid's lower
// facets there project onto a tiling of it (a standard construction for zonotopes).

const edge = dist(vertices[0], vertices[12])
const axes: Vec[] = ico.filter((v, i) => ico.findIndex((w) => dist(w, scale(v, -1)) < 1e-9) > i).map((v) => scale(v, edge))
const heights = [0.31, -0.74, 0.12, 0.93, -0.45, 0.58]
const det3 = (a: number[], b: number[], c: number[]) =>
  a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])
/** a vector of four dimensions at right angles to the three given (their generalised cross product) */
function normal4(a: number[], b: number[], c: number[]): number[] {
  const drop = (k: number) => (v: number[]) => v.filter((_, n) => n !== k)
  return [0, 1, 2, 3].map((k) => (k % 2 ? -1 : 1) * det3(drop(k)(a), drop(k)(b), drop(k)(c)))
}
const lifted = axes.map((g, l) => [...g, heights[l]])
const middle = scale(add(...axes), 0.5)

export interface Piece {
  /** the eight corners, the solid's centre at the origin */
  corners: Vec[]
  /** the six faces, as four corner indices in order around each */
  faces: number[][]
  centre: Vec
  prolate: boolean
}

export const pieces: Piece[] = []
for (let i = 0; i < 6; i++)
  for (let j = i + 1; j < 6; j++)
    for (let k = j + 1; k < 6; k++) {
      let u = normal4(lifted[i], lifted[j], lifted[k])
      if (u[3] > 0) u = u.map((x) => -x) // the lower facet
      const lw = (l: number) => lifted[l].reduce((sum, x, n) => sum + x * u[n], 0)
      const others = [0, 1, 2, 3, 4, 5].filter((l) => l !== i && l !== j && l !== k && lw(l) > 0)
      const base = add(scale(middle, -1), ...others.map((l) => axes[l]))
      const [a, b, c] = [axes[i], axes[j], axes[k]]
      // corner n has a, b, c in it as its bits 0, 1, 2 say
      const corners = [0, 1, 2, 3, 4, 5, 6, 7].map((n) =>
        add(base, n & 1 ? a : [0, 0, 0], n & 2 ? b : [0, 0, 0], n & 4 ? c : [0, 0, 0]),
      )
      const faces = [
        [0, 1, 3, 2], [4, 5, 7, 6], // without and with c
        [0, 1, 5, 4], [2, 3, 7, 6], // without and with b
        [0, 2, 6, 4], [1, 3, 7, 5], // without and with a
      ]
      // the tall one has the larger volume, by φ
      const volume = Math.abs(det3(a, b, c))
      pieces.push({ corners, faces, centre: scale(add(...corners), 1 / 8), prolate: volume > edge ** 3 * 0.75 })
    }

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
 * and the corners with whether each is in front. +z points at the reader, +y up; `r` is the
 * radius it is drawn at. */
export function project(m: Mat, size: number, r = size * 0.44) {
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

// Which of two pieces hides the other. Any two of them are split by a plane (they fill the solid
// without overlapping and are convex), and that plane still splits them when they are moved apart,
// since each moves along the line through its own centre, which lies on its own side. Its normal is
// one of the 15 cross products of two axes: a face's normal or that of an edge of each. Seen along z,
// the piece on the side the normal points to is in front when the normal points at the reader.
// Sorting by the centres' depth instead is wrong for neighbours of different shapes: a flat piece's
// centre can be nearer the reader than that of the tall piece lying over it.
const pieceAxes: number[][] = []
for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) pieceAxes.push([i, j, k])
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const normals: Vec[] = []
for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) normals.push(unit(cross(axes[i], axes[j])))
/** for each pair of pieces, a normal with piece `a` on the side it points to and `b` on the other */
const splits: { a: number; b: number; n: Vec }[] = []
for (let a = 0; a < pieces.length; a++)
  for (let b = a + 1; b < pieces.length; b++) {
    const span = (piece: Piece, n: Vec) => {
      const t = piece.corners.map((v) => dot(v, n))
      return [Math.min(...t), Math.max(...t)]
    }
    const split = normals.flatMap((n) => {
      const [loA, hiA] = span(pieces[a], n)
      const [loB, hiB] = span(pieces[b], n)
      if (loA >= hiB - 1e-9) return [{ a, b, n }]
      if (loB >= hiA - 1e-9) return [{ a: b, b: a, n }]
      return []
    })[0]
    if (!split) throw new Error(`rhombohedra ${a} and ${b}: no plane between them`)
    splits.push(split)
  }

/** whether the outlines of two pieces on the screen overlap (more than along an edge): the outline
 * of a projected parallelepiped is a polygon whose sides run along its three projected axes, so the
 * lines across those six directions are the only ones that can keep the two apart */
function overlap(p: Vec[], q: Vec[], dirs: Vec[]) {
  return dirs.every(([x, y]) => {
    const l = Math.hypot(x, y)
    if (l < 1e-9) return true
    const t = (v: Vec) => (v[0] * -y + v[1] * x) / l
    const tp = p.map(t)
    const tq = q.map(t)
    return Math.max(...tp) > Math.min(...tq) + 1e-6 && Math.max(...tq) > Math.min(...tp) + 1e-6
  })
}

/** What to draw when the solid is taken apart by `apart` (0 whole, 1 well apart): the faces of the
 * rhombohedra turned toward the reader, each piece after those it hides, so nearer ones lie over the
 * farther. Each piece moves out along the line from the centre through its own centre. Also the
 * radius the solid is drawn at, which shrinks as the pieces move out, so they stay in the square. */
export function projectPieces(m: Mat, size: number, apart: number) {
  const r = size * 0.44 * (1 / (1 + 0.55 * apart))
  const c = size / 2
  const f = (n: number) => n.toFixed(1)
  const light: Vec = unit([-0.35, 0.55, 0.76])
  const turned = axes.map((g) => apply(m, g))
  const out = pieces.map((piece) => {
    const shift = scale(piece.centre, 1.1 * apart)
    const p = piece.corners.map((v) => apply(m, add(v, shift)))
    const mid = apply(m, add(piece.centre, shift))
    const faces = piece.faces.flatMap((face) => {
      const q = face.map((n) => p[n])
      // outward: away from the piece's own centre
      const fc = scale(add(...q), 1 / 4)
      const e1: Vec = [q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]]
      const e2: Vec = [q[3][0] - q[0][0], q[3][1] - q[0][1], q[3][2] - q[0][2]]
      let n = unit(cross(e1, e2))
      if (dot(n, [fc[0] - mid[0], fc[1] - mid[1], fc[2] - mid[2]]) < 0) n = scale(n, -1)
      if (n[2] <= 1e-9) return []
      const d = `M${q.map((v) => `${f(c + r * v[0])} ${f(c - r * v[1])}`).join("L")}Z`
      return [{ d, lit: Math.max(0, dot(n, light)) }]
    })
    return { z: mid[2], prolate: piece.prolate, faces, p }
  })
  // behind[k]: the pieces piece k hides, which are drawn before it
  const behind: number[][] = out.map(() => [])
  for (const { a, b, n } of splits) {
    const nz = apply(m, n)[2]
    if (Math.abs(nz) < 1e-9) continue
    const dirs = [...pieceAxes[a], ...pieceAxes[b]].map((l) => turned[l])
    if (!overlap(out[a].p, out[b].p, dirs)) continue
    if (nz > 0) behind[a].push(b)
    else behind[b].push(a)
  }
  // a depth-first order in which each piece comes after those it hides, the farthest first where
  // nothing decides; there is no cycle to break, as the tiling comes from a lifting (a regular one)
  const order: number[] = []
  const state = out.map(() => 0)
  const visit = (k: number) => {
    if (state[k]) return
    state[k] = 1
    for (const j of behind[k].sort((x, y) => out[x].z - out[y].z)) visit(j)
    order.push(k)
  }
  out
    .map((_, k) => k)
    .sort((x, y) => out[x].z - out[y].z)
    .forEach(visit)
  return { r, pieces: order.map((k) => ({ z: out[k].z, prolate: out[k].prolate, faces: out[k].faces })) }
}
