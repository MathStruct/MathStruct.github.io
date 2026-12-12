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
  pipeline: `${VAULT}architecture/model-pipeline`,
  modelFile: `${VAULT}architecture/piano-model-file`,
  standalone: `${VAULT}backlog/platform/t-026-standalone-app`,
  // the explanatory series written ahead of the next three instruments
  epiano: `${VAULT}electric-piano/electric-piano-00-overview`,
  hammond: `${VAULT}hammond-organ/hammond-organ-00-overview`,
  organ: `${VAULT}pipe-organ/pipe-organ-00-overview`,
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
  { title: { en: "Boogie in C", de: "Boogie in C" }, note: { en: "A rolling left hand in the bass, played hard and fast.", de: "Eine rollende linke Hand im Bass, kräftig und schnell." }, length: "0:57", src: `${LISTENING}boogie.ogg`, kind: "render", credit: OWN_CREDIT },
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
    title: { en: "Play", de: "Spielen" },
    caption: {
      en: "Tuning, touch, string sustain and output level; the meters; the three pedals; and the 88 keys, which you can play with the mouse and which show what is held, what is sounding and which strings are free to ring.",
      de: "Stimmung, Anschlag, Saitensustain und Ausgangspegel; die Pegelanzeigen; die drei Pedale; und die 88 Tasten, die sich mit der Maus spielen lassen und zeigen, was gehalten wird, was klingt und welche Saiten frei schwingen.",
    },
    src: "/instruments/piano-play-2026-12.png",
    width: 720,
    height: 400,
  },
  {
    title: { en: "Edit", de: "Bearbeiten" },
    caption: {
      en: "Choose a note and shape it on its own: tuning, level, brightness, sustain, release and hammer contact.",
      de: "Einen Ton wählen und ihn für sich formen: Stimmung, Pegel, Helligkeit, Sustain, Ausklang und Hammerkontakt.",
    },
    src: "/instruments/piano-edit-2026-12.png",
    width: 720,
    height: 400,
  },
  {
    title: { en: "Presets", de: "Presets" },
    caption: {
      en: "Factory and your own presets, and your whole setup saved to a file — note edits and tuning included — to open in another project.",
      de: "Werks- und eigene Presets, und Ihre ganze Einstellung als Datei — mit Ton-Bearbeitungen und Stimmung —, um sie in einem anderen Projekt zu öffnen.",
    },
    src: "/instruments/piano-presets-2026-12.png",
    width: 720,
    height: 400,
  },
]

// ---------------------------------------------------------------- download
// One entry per platform. Set `href` (and `file`, `size`) when a release exists; until then the
// card says what to expect. `formats` are what that platform's archive contains: the CLAP plugin
// and the standalone app (VST3 and AU come later, through clap-wrapper). The steps follow
// release/INSTALL.txt in the Instruments repository.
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
    en: "The piano plays, and the downloads for all three systems are already built and checked automatically; the first version is published once the piano has been tried in real music programs.",
    de: "Das Klavier spielt, und die Downloads für alle drei Systeme werden bereits automatisch gebaut und geprüft; die erste Version erscheint, sobald das Klavier in echten Musikprogrammen ausprobiert ist.",
  } as T,
}

export const downloads: Download[] = [
  {
    os: "Windows",
    needs: { en: "Windows, 64-bit (Intel or AMD)", de: "Windows, 64 Bit (Intel oder AMD)" },
    formats: ["CLAP", "Standalone"],
    install: [
      { en: "Download and unzip the file.", de: "Datei herunterladen und entpacken." },
      { en: "Copy Instruments.clap into C:\\Program Files\\Common Files\\CLAP (create the folder if it is missing).", de: "Instruments.clap nach C:\\Program Files\\Common Files\\CLAP kopieren (den Ordner anlegen, falls er fehlt); der Explorer zeigt ihn als „Programme › Gemeinsame Dateien“." },
      { en: "The plugin is not signed: if Windows warns, choose “More info”, then “Run anyway”.", de: "Das Plugin ist nicht signiert: Warnt Windows, „Weitere Informationen“ und dann „Trotzdem ausführen“ wählen." },
      { en: "Restart your music program and look for “Instruments Piano”.", de: "Musikprogramm neu starten und nach „Instruments Piano“ suchen." },
    ],
  },
  {
    os: "macOS",
    needs: { en: "macOS 11 or later, Apple silicon or Intel", de: "macOS 11 oder neuer, Apple Silicon oder Intel" },
    formats: ["CLAP", "Standalone"],
    install: [
      { en: "Download and unzip the file.", de: "Datei herunterladen und entpacken." },
      { en: "Copy the whole Instruments.clap into ~/Library/Audio/Plug-Ins/CLAP.", de: "Das ganze Instruments.clap nach ~/Library/Audio/Plug-Ins/CLAP kopieren." },
      { en: "The plugin is not notarised by Apple: if you trust the download, allow it once with the Terminal command in INSTALL.txt.", de: "Das Plugin ist nicht von Apple notarisiert: Wenn Sie dem Download vertrauen, erlauben Sie es einmal mit dem Terminal-Befehl aus INSTALL.txt." },
      { en: "Restart your music program and look for “Instruments Piano”.", de: "Musikprogramm neu starten und nach „Instruments Piano“ suchen." },
    ],
  },
  {
    os: "Linux",
    needs: { en: "64-bit Intel/AMD or ARM (Raspberry Pi too); glibc 2.35 or newer", de: "64 Bit Intel/AMD oder ARM (auch Raspberry Pi); glibc 2.35 oder neuer" },
    formats: ["CLAP", "Standalone"],
    install: [
      { en: "Download and unpack the file.", de: "Datei herunterladen und entpacken." },
      { en: "Copy Instruments.clap into ~/.clap.", de: "Instruments.clap nach ~/.clap kopieren." },
      { en: "Restart your music program and look for “Instruments Piano”. The plugin's window needs X11 (or XWayland) and OpenGL.", de: "Musikprogramm neu starten und nach „Instruments Piano“ suchen. Das Fenster des Plugins braucht X11 (oder XWayland) und OpenGL." },
    ],
  },
]

// Music programs that load CLAP plugins; shown as plain names.
export const hosts = ["Bitwig Studio", "Reaper", "FL Studio", "Studio One", "Ardour"]
