// Everything on the /instruments pages that will change as the project ships: links, the
// sound samples, the editor screenshots and the downloads. The pages and the components in
// src/components/instruments/ only read this file, so adding a recording, a screenshot or a
// release means editing one list here — no markup. The pages exist in English (/instruments/)
// and German (/de/instruments/); every text a visitor reads is given in both (`T`).

export type Lang = "en" | "de"
export type T = { en: string; de: string }
export const tr = (t: T | string, lang: Lang) => (typeof t === "string" ? t : t[lang])

/** The address of an Instruments page in the given language ("" is the overview). */
export const page = (lang: Lang, sub: "" | "piano" | "pipeline" = "") =>
  `${lang === "de" ? "/de" : ""}/instruments${sub ? `/${sub}` : "/"}`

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
  maestro: "https://magenta.tensorflow.org/datasets/maestro",
  ccByNcSa: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  ccBy: "https://creativecommons.org/licenses/by/4.0/",
}

// ------------------------------------------------------------------- listen
// A sample is either ready (has `src`) or a slot that shows as "coming". `kind` says what the
// listener hears, so a work-in-progress render is never mistaken for the finished instrument.
export interface Sample {
  title: T
  note: T // one plain sentence: what to listen for
  length?: string
  src?: string // an audio file URL (ogg, mp3, m4a); absent = placeholder
  kind: "render" | "played" | "comparison"
  credit?: T // where the notes come from and the recording's licence, shown under the player
}

// The current renders come from the `listening` branch of the Instruments repository
// (scripts/publish-demos.sh), so they refresh whenever the piano's sound changes.
const MAESTRO_CREDIT: T = {
  en: "Performance from the MAESTRO dataset (Hawthorne et al., 2019; International Piano-e-Competition). Recording licensed CC BY-NC-SA 4.0.",
  de: "Darbietung aus dem MAESTRO-Datensatz (Hawthorne et al., 2019; International Piano-e-Competition). Aufnahme unter CC BY-NC-SA 4.0.",
}
const OWN_CREDIT: T = {
  en: "Written for the demos. Recording licensed CC BY 4.0.",
  de: "Für die Demos geschrieben. Aufnahme unter CC BY 4.0.",
}

export const samples: Sample[] = [
  { title: { en: "Schubert — Impromptu in G-flat major, Op. 90 No. 3", de: "Schubert — Impromptu Ges-Dur, op. 90 Nr. 3" }, note: { en: "A singing melody over soft, flowing triplets, held together by the pedal.", de: "Eine singende Melodie über leisen, fließenden Triolen, vom Pedal getragen." }, length: "1:34", src: `${LISTENING}schubert-impromptu-op90-3.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Chopin — Nocturne in D-flat major, Op. 27 No. 2", de: "Chopin — Nocturne Des-Dur, op. 27 Nr. 2" }, note: { en: "Wide left-hand arpeggios under an ornamented melody, with rubato.", de: "Weite Arpeggien der linken Hand unter einer verzierten Melodie, mit Rubato." }, length: "1:34", src: `${LISTENING}chopin-nocturne-op27-2.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Debussy — Reflets dans l'eau", de: "Debussy — Reflets dans l'eau" }, note: { en: "Pedalled washes of sound across the keyboard, from very soft to loud.", de: "Mit Pedal verschwimmende Klangflächen über die ganze Tastatur, von sehr leise bis laut." }, length: "1:34", src: `${LISTENING}debussy-reflets-dans-leau.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Bach — Prelude and Fugue in A major, BWV 864", de: "Bach — Präludium und Fuge A-Dur, BWV 864" }, note: { en: "Clear counterpoint, mostly without pedal: every voice audible.", de: "Klarer Kontrapunkt, meist ohne Pedal: jede Stimme hörbar." }, length: "1:34", src: `${LISTENING}bach-wtc1-prelude-fugue-a-bwv864.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Chopin — Étude in C-sharp minor, Op. 10 No. 4", de: "Chopin — Etüde cis-Moll, op. 10 Nr. 4" }, note: { en: "Fast and loud: the hammers working hard.", de: "Schnell und laut: die Hämmer haben viel zu tun." }, length: "1:04", src: `${LISTENING}chopin-etude-op10-4.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Ballad voicings", de: "Balladen-Voicings" }, note: { en: "Jazz chords with long pedal.", de: "Jazz-Akkorde mit langem Pedal." }, length: "0:57", src: `${LISTENING}ballad.ogg`, kind: "render", credit: OWN_CREDIT },
  { title: { en: "A pianist plays it", de: "Live gespielt" }, note: { en: "A recording of a real performance on a keyboard, through the plugin.", de: "Eine echte Darbietung auf einem Keyboard, aufgenommen durch das Plugin." }, kind: "played" },
  { title: { en: "Side by side with the recorded piano", de: "Im Vergleich mit dem aufgenommenen Flügel" }, note: { en: "The same notes: the original recording, then the model.", de: "Dieselben Töne: erst die Originalaufnahme, dann das Modell." }, kind: "comparison" },
]

// --------------------------------------------------------------------- see
// Screenshots of the editor. `src` is a path under landing/public/; absent = placeholder.
export interface Screen {
  title: T
  caption: T
  src?: string
  width?: number
  height?: number
}

export const screens: Screen[] = [
  {
    title: { en: "The editor today", de: "Das Fenster heute" },
    caption: {
      en: "Tuning, string sustain and output level; the meters; the 88 keys, which light up as they sound and show which strings are free to ring.",
      de: "Stimmung, Saitensustain und Ausgangspegel; die Pegelanzeigen; die 88 Tasten, die beim Klingen aufleuchten und zeigen, welche Saiten frei schwingen.",
    },
    src: "/instruments/piano-editor-2026-12.png",
    width: 720,
    height: 400,
  },
  { title: { en: "Play view", de: "Spielansicht" }, caption: { en: "The redesigned editor: the controls you need while playing, the pedals and the keyboard.", de: "Das neu gestaltete Fenster: was Sie beim Spielen brauchen, die Pedale und die Tastatur." } },
  { title: { en: "Edit view", de: "Bearbeitungsansicht" }, caption: { en: "Choose a note, then one of its strings, and shape its tuning and decay.", de: "Wählen Sie einen Ton, dann eine seiner Saiten, und formen Sie Stimmung und Ausklang." } },
]

// ---------------------------------------------------------------- download
// One entry per platform. Set `href` (and `file`, `size`) when a release exists; until then the
// card says what to expect. `formats` are the plugin formats that platform's download contains.
export interface Download {
  os: "Windows" | "macOS" | "Linux"
  needs: T
  formats: string[]
  href?: string
  file?: string
  size?: string
  install: T[] // plain-language steps
}

export const release = {
  version: undefined as string | undefined, // e.g. "0.1.0" once released
  date: undefined as string | undefined,
  // shown while there is no release
  status: {
    en: "The piano plays and is being tuned; the first download comes when it has been checked in real music programs on all three systems.",
    de: "Das Klavier spielt bereits und wird noch abgestimmt; der erste Download kommt, sobald es in echten Musikprogrammen auf allen drei Systemen geprüft ist.",
  } as T,
}

export const downloads: Download[] = [
  {
    os: "Windows",
    needs: { en: "Windows 10 or 11, 64-bit", de: "Windows 10 oder 11, 64 Bit" },
    formats: ["CLAP", "VST3"],
    install: [
      { en: "Download and unzip the file.", de: "Datei herunterladen und entpacken." },
      { en: "Copy the plugin into C:\\Program Files\\Common Files\\CLAP (or \\VST3).", de: "Das Plugin nach C:\\Program Files\\Common Files\\CLAP (bzw. \\VST3) kopieren; der Explorer zeigt den Ordner als „Programme › Gemeinsame Dateien“." },
      { en: "Restart your music program and look for “MathStruct Piano”.", de: "Musikprogramm neu starten und nach „MathStruct Piano“ suchen." },
    ],
  },
  {
    os: "macOS",
    needs: { en: "macOS 12 or later, Apple silicon or Intel", de: "macOS 12 oder neuer, Apple Silicon oder Intel" },
    formats: ["CLAP", "VST3", "AU"],
    install: [
      { en: "Download and open the file.", de: "Datei herunterladen und öffnen." },
      { en: "Drag the plugin into the Plug-Ins folder shown in the window.", de: "Das Plugin in den angezeigten Plug-Ins-Ordner ziehen." },
      { en: "Restart your music program and look for “MathStruct Piano”.", de: "Musikprogramm neu starten und nach „MathStruct Piano“ suchen." },
    ],
  },
  {
    os: "Linux",
    needs: { en: "64-bit x86, a recent distribution", de: "64-Bit-x86, eine aktuelle Distribution" },
    formats: ["CLAP", "VST3"],
    install: [
      { en: "Download and unpack the file.", de: "Datei herunterladen und entpacken." },
      { en: "Copy the plugin into ~/.clap (or ~/.vst3).", de: "Das Plugin nach ~/.clap (bzw. ~/.vst3) kopieren." },
      { en: "Restart your music program and look for “MathStruct Piano”.", de: "Musikprogramm neu starten und nach „MathStruct Piano“ suchen." },
    ],
  },
]

// Hosts the plugin is meant to be checked in; shown as plain names.
export const hosts = ["Bitwig Studio", "Reaper", "Ardour", "FL Studio", "Studio One", "Logic Pro (AU)"]
