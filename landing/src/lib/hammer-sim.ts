// A small modal simulation of one piano note: a key, a felt hammer thrown at two unison strings,
// and a damper. It drives the figure in src/components/instruments/HammerString.astro and is
// pure (no DOM), so it can be stepped and checked on its own.
//
// Units are the figure's: a string displacement of 1 is `scale` pixels, time is seconds of the
// animation (slowed down: the fundamental takes 0.62 s, so the motion can be seen).
//
// - String: N modes of a stiff string, sin(nπx) shapes, each damped; a twin string detuned by
//   0.45 % beats against it, as two strings of a unison do.
// - Hammer: a mass with a nonlinear felt, force = K·compression^2.2 (felt gets stiffer the harder
//   it is pressed, which is why loud notes are brighter). It touches the strings at `strike`
//   (a fraction of the length); the mode whose node lies there is not excited.
// - Key and action: pressing the key lifts the hammer through the jack; near the end of the
//   key's travel the jack escapes and the hammer flies free to the string, rebounds, and is caught
//   by the back check while the key stays down.
// - Damper: lifted by the key; when the key is released it falls back onto the strings and
//   damps every mode quickly.

export interface SimConfig {
  modes: number
  strike: number // strike point as a fraction of the string length
  gap: number // hammer travel from rest to the string, in string units
}

export type HammerMode = "rest" | "lift" | "flight" | "caught"

export interface StrikeEvent {
  velocity: number
  amps1: number[] // per-mode amplitude of each string when the hammer leaves them
  amps2: number[]
}

const T1 = 0.62 // period of the fundamental, s (slowed for the eye)
const W1 = (2 * Math.PI) / T1
const B = 0.0009 // inharmonicity: partial n sits at n·sqrt(1 + B n²)
const DETUNE = 1.0045 // the twin string
const K = 15000 // felt stiffness
const PE = 2.2 // felt exponent
const COUPLE = 0.15 // hammer force → modal force
const GRAVITY = 300
const LIFT_T = 0.32 // key travel time, s
const RETURN_T = 0.14
const ESCAPE = 0.85 // fraction of the gap the jack carries the hammer before it escapes
const CHECK = 0.42 // the back check catches the hammer at this fraction of the gap
const DAMP = 14 // extra damping (1/s) on every mode with the damper down

export class HammerString {
  readonly n: number
  readonly strike: number
  readonly gap: number
  readonly om1: number[] = []
  readonly om2: number[] = []
  readonly ga: number[] = []
  readonly couple: number[] = []
  q1: number[]
  v1: number[]
  q2: number[]
  v2: number[]
  p = 0 // hammer crown lift, string units (0 = rest, gap = touching the resting string)
  vp = 0
  compression = 0
  key = 0 // key travel 0..1
  keyDown = false
  damperLift = 0 // 0 = on the string, 1 = fully lifted
  mode: HammerMode = "rest"
  velocity = 0
  time = 0
  private touched = false
  private pending: StrikeEvent | null = null

  constructor(cfg: SimConfig) {
    this.n = cfg.modes
    this.strike = cfg.strike
    this.gap = cfg.gap
    for (let k = 1; k <= this.n; k++) {
      const w = W1 * k * Math.sqrt(1 + B * k * k)
      this.om1.push(w)
      this.om2.push(w * DETUNE)
      this.ga.push(0.45 + 0.12 * k)
      this.couple.push(Math.sin(k * Math.PI * this.strike))
    }
    this.q1 = Array(this.n).fill(0)
    this.v1 = Array(this.n).fill(0)
    this.q2 = Array(this.n).fill(0)
    this.v2 = Array(this.n).fill(0)
  }

  /** Displacement of string 1 or 2 at x ∈ [0, 1]. */
  at(x: number, which: 1 | 2 = 1): number {
    const q = which === 1 ? this.q1 : this.q2
    let y = 0
    for (let k = 0; k < this.n; k++) y += q[k] * Math.sin((k + 1) * Math.PI * x)
    return y
  }

  /** Press the key; `velocity` is the hammer's speed when the jack escapes. Pressing again while
   * the key is down and the hammer is caught repeats the note from a half-raised key, as a grand's
   * repetition lever allows. Refused while the hammer is moving. */
  press(velocity: number): boolean {
    if (this.mode === "flight" || this.mode === "lift") return false
    if (this.keyDown) this.key = Math.min(this.key, 0.55)
    this.keyDown = true
    this.velocity = velocity
    this.mode = "lift"
    return true
  }

  release() {
    this.keyDown = false
  }

  /** The strike that ended since the last call, if any (for sound). */
  takeStrike(): StrikeEvent | null {
    const e = this.pending
    this.pending = null
    return e
  }

  energy(): number {
    let e = 0
    for (let k = 0; k < this.n; k++) e += Math.abs(this.q1[k]) + Math.abs(this.v1[k]) / this.om1[k]
    return e
  }

  private strings(force: number, dt: number) {
    const extra = DAMP * (1 - this.damperLift)
    for (let k = 0; k < this.n; k++) {
      const g = this.ga[k] + extra
      const f = force * COUPLE * this.couple[k]
      this.v1[k] += (-this.om1[k] * this.om1[k] * this.q1[k] - 2 * g * this.v1[k] + f) * dt
      this.q1[k] += this.v1[k] * dt
      this.v2[k] += (-this.om2[k] * this.om2[k] * this.q2[k] - 2 * g * this.v2[k] + f) * dt
      this.q2[k] += this.v2[k] * dt
    }
  }

  step(dt: number) {
    // key and damper
    if (this.keyDown) this.key = Math.min(1, this.key + dt / LIFT_T)
    else this.key = Math.max(0, this.key - dt / RETURN_T)
    const lift = Math.min(1, Math.max(0, (this.key - 0.25) / 0.45))
    // while the key stays down the damper stays up, also through a repetition
    this.damperLift = this.keyDown ? Math.max(this.damperLift, lift) : lift

    let force = 0
    if (this.mode === "lift") {
      // the jack carries the hammer up with the key
      const target = this.key * ESCAPE * this.gap
      this.vp = (target - this.p) / dt
      this.p = target
      if (this.key >= 1) {
        this.mode = "flight"
        this.vp = this.velocity
        this.touched = false
      } else if (!this.keyDown) {
        this.mode = "flight" // released before escapement: the hammer falls back
        this.vp = 0
      }
    } else if (this.mode === "flight") {
      const s = Math.min(this.at(this.strike, 1), this.at(this.strike, 2))
      this.compression = Math.max(0, this.p - this.gap - s)
      force = this.compression > 0 ? K * Math.pow(this.compression, PE) : 0
      if (force > 0) this.touched = true
      else if (this.touched && this.vp < 0) {
        this.touched = false
        this.pending = { velocity: this.velocity, amps1: this.amps(1), amps2: this.amps(2) }
      }
      this.vp -= (force + GRAVITY) * dt
      this.p += this.vp * dt
      const floor = this.keyDown ? CHECK * this.gap : 0
      if (this.vp < 0 && this.p <= floor && this.compression === 0) {
        this.p = floor
        this.vp = 0
        this.mode = this.keyDown ? "caught" : "rest"
      }
    } else if (this.mode === "caught" && !this.keyDown) {
      this.mode = "flight" // the back check lets go and the hammer drops to its rail
      this.vp = 0
    }
    if (this.mode !== "flight") this.compression = 0
    this.strings(force, dt)
    this.time += dt
  }

  private amps(which: 1 | 2): number[] {
    const q = which === 1 ? this.q1 : this.q2
    const v = which === 1 ? this.v1 : this.v2
    const om = which === 1 ? this.om1 : this.om2
    return q.map((x, k) => Math.hypot(x, v[k] / om[k]))
  }
}
