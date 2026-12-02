// Everything on the /instruments pages that will change as the project ships: links, the
// sound samples, the editor screenshots and the downloads. The pages and the components in
// src/components/instruments/ only read this file, so adding a recording, a screenshot or a
// release means editing one list here — no markup.

const REPO = "https://github.com/MathStruct/Instruments"
const VAULT = "https://mathstruct.org/Instruments/"
const LISTENING = "https://raw.githubusercontent.com/MathStruct/Instruments/listening/demos/current/"

export const links = {
  home: "/instruments/",
  piano: "/instruments/piano",
  pipeline: "/instruments/pipeline",
  repo: REPO,
  releases: `${REPO}/releases`,
  issues: `${REPO}/issues`,
  // the documentation: the project's Quartz vault
  docs: VAULT,
  roadmap: `${VAULT}roadmap`,
  glossary: `${VAULT}glossary`,
  spec: `${VAULT}specifications/spec-001-physical-piano`,
  series: `${VAULT}piano/piano-00-overview`,
  hammer: `${VAULT}piano/piano-05-the-hammer`,
  decisions: `${VAULT}decisions/decisions`,
  salamander: "https://archive.org/details/SalamanderGrandPianoV3",
}

// ------------------------------------------------------------------- listen
// A sample is either ready (has `src`) or a slot that shows as "coming". `kind` says what the
// listener hears, so a work-in-progress render is never mistaken for the finished instrument.
export interface Sample {
  title: string
  note: string // one plain sentence: what to listen for
  length?: string
  src?: string // an audio file URL (ogg, mp3, m4a); absent = placeholder
  kind: "render" | "played" | "comparison"
}

// The current renders come from the `listening` branch of the Instruments repository
// (scripts/publish-demos.sh), so they refresh whenever the piano's sound changes.
export const samples: Sample[] = [
  { title: "Satie — Gymnopédie No. 1", note: "Slow, quiet chords: listen to how each one fades.", length: "1:34", src: `${LISTENING}satie-gymnopedie-1.ogg`, kind: "render" },
  { title: "Chopin — Prelude in E minor, Op. 28 No. 4", note: "A soft melody over repeated left-hand chords, with the pedal.", length: "1:34", src: `${LISTENING}chopin-prelude-op28-4.ogg`, kind: "render" },
  { title: "Bach — Prelude in C major, BWV 846", note: "Even broken chords across the middle of the keyboard.", length: "1:34", src: `${LISTENING}bach-prelude-c.ogg`, kind: "render" },
  { title: "Joplin — Maple Leaf Rag", note: "Fast, loud and bright: the hammer working hard.", length: "1:19", src: `${LISTENING}joplin-maple-leaf-rag.ogg`, kind: "render" },
  { title: "Ballad voicings", note: "Jazz chords with long pedal.", length: "0:57", src: `${LISTENING}ballad.ogg`, kind: "render" },
  { title: "A pianist plays it", note: "A recording of a real performance on a keyboard, through the plugin.", kind: "played" },
  { title: "Side by side with the recorded piano", note: "The same notes: the original recording, then the model.", kind: "comparison" },
]

// --------------------------------------------------------------------- see
// Screenshots of the editor. `src` is a path under landing/public/; absent = placeholder.
export interface Screen {
  title: string
  caption: string
  src?: string
  width?: number
  height?: number
}

export const screens: Screen[] = [
  {
    title: "The editor today",
    caption: "Tuning, string sustain and output level; the meters; the 88 keys, which light up as they sound and show which strings are free to ring.",
    src: "/instruments/piano-editor-2026-12.png",
    width: 720,
    height: 400,
  },
  { title: "Play view", caption: "The redesigned editor: the controls you need while playing, the pedals and the keyboard." },
  { title: "Edit view", caption: "Choose a note, then one of its strings, and shape its tuning and decay." },
]

// ---------------------------------------------------------------- download
// One entry per platform. Set `href` (and `file`, `size`) when a release exists; until then the
// card says what to expect. `formats` are the plugin formats that platform's download contains.
export interface Download {
  os: "Windows" | "macOS" | "Linux"
  needs: string
  formats: string[]
  href?: string
  file?: string
  size?: string
  install: string[] // plain-language steps
}

export const release = {
  version: undefined as string | undefined, // e.g. "0.1.0" once released
  date: undefined as string | undefined,
  status: "Not released yet. The piano plays and is being tuned; the first download comes when it has been checked in real music programs on all three systems.",
}

export const downloads: Download[] = [
  {
    os: "Windows",
    needs: "Windows 10 or 11, 64-bit",
    formats: ["CLAP", "VST3"],
    install: [
      "Download and unzip the file.",
      "Copy the plugin into C:\\Program Files\\Common Files\\CLAP (or \\VST3).",
      "Restart your music program and look for “MathStruct Piano”.",
    ],
  },
  {
    os: "macOS",
    needs: "macOS 12 or later, Apple silicon or Intel",
    formats: ["CLAP", "VST3", "AU"],
    install: [
      "Download and open the file.",
      "Drag the plugin into the Plug-Ins folder shown in the window.",
      "Restart your music program and look for “MathStruct Piano”.",
    ],
  },
  {
    os: "Linux",
    needs: "64-bit x86, a recent distribution",
    formats: ["CLAP", "VST3"],
    install: [
      "Download and unpack the file.",
      "Copy the plugin into ~/.clap (or ~/.vst3).",
      "Restart your music program and look for “MathStruct Piano”.",
    ],
  },
]

// Hosts the plugin is meant to be checked in; shown as plain names.
export const hosts = ["Bitwig Studio", "Reaper", "Ardour", "FL Studio", "Studio One", "Logic Pro (AU)"]
