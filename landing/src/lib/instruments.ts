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
  room?: string // the same render through the modelled room (an audio file URL); absent = dry only
}

// The current renders come from the `listening` branch of the Instruments repository
// (scripts/publish-demos.sh), so they refresh whenever the piano's sound changes. Each piece is
// there twice: dry (demos/current/) and through the modelled room (demos/current/room/).
const MAESTRO_CREDIT: T = {
  en: "Performance from the MAESTRO dataset (Hawthorne et al., 2019; International Piano-e-Competition). Recording licensed CC BY-NC-SA 4.0.",
  de: "Darbietung aus dem MAESTRO-Datensatz (Hawthorne et al., 2019; International Piano-e-Competition). Aufnahme unter CC BY-NC-SA 4.0.",
}
const OWN_CREDIT: T = {
  en: "Written for the demos. Recording licensed CC BY 4.0.",
  de: "Für die Demos geschrieben. Aufnahme unter CC BY 4.0.",
}

export const samples: Sample[] = [
  { title: { en: "Schubert — Impromptu in G-flat major, Op. 90 No. 3", de: "Schubert — Impromptu Ges-Dur, op. 90 Nr. 3" }, note: { en: "A singing melody over soft, flowing triplets, held together by the pedal.", de: "Eine singende Melodie über leisen, fließenden Triolen, vom Pedal getragen." }, length: "1:34", src: `${LISTENING}schubert-impromptu-op90-3.ogg`, room: `${LISTENING}room/schubert-impromptu-op90-3.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Chopin — Nocturne in D-flat major, Op. 27 No. 2", de: "Chopin — Nocturne Des-Dur, op. 27 Nr. 2" }, note: { en: "Wide left-hand arpeggios under an ornamented melody, with rubato.", de: "Weite Arpeggien der linken Hand unter einer verzierten Melodie, mit Rubato." }, length: "1:34", src: `${LISTENING}chopin-nocturne-op27-2.ogg`, room: `${LISTENING}room/chopin-nocturne-op27-2.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Debussy — Reflets dans l'eau", de: "Debussy — Reflets dans l'eau" }, note: { en: "Pedalled washes of sound across the keyboard, from very soft to loud.", de: "Mit Pedal verschwimmende Klangflächen über die ganze Tastatur, von sehr leise bis laut." }, length: "1:34", src: `${LISTENING}debussy-reflets-dans-leau.ogg`, room: `${LISTENING}room/debussy-reflets-dans-leau.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Bach — Prelude and Fugue in A major, BWV 864", de: "Bach — Präludium und Fuge A-Dur, BWV 864" }, note: { en: "Clear counterpoint, mostly without pedal: every voice audible.", de: "Klarer Kontrapunkt, meist ohne Pedal: jede Stimme hörbar." }, length: "1:34", src: `${LISTENING}bach-wtc1-prelude-fugue-a-bwv864.ogg`, room: `${LISTENING}room/bach-wtc1-prelude-fugue-a-bwv864.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Chopin — Étude in C-sharp minor, Op. 10 No. 4", de: "Chopin — Etüde cis-Moll, op. 10 Nr. 4" }, note: { en: "Fast and loud: the hammers working hard.", de: "Schnell und laut: die Hämmer haben viel zu tun." }, length: "1:04", src: `${LISTENING}chopin-etude-op10-4.ogg`, room: `${LISTENING}room/chopin-etude-op10-4.ogg`, kind: "render", credit: MAESTRO_CREDIT },
  { title: { en: "Boogie in C", de: "Boogie in C" }, note: { en: "A rolling left hand in the bass, played hard and fast.", de: "Eine rollende linke Hand im Bass, kräftig und schnell." }, length: "0:57", src: `${LISTENING}boogie.ogg`, room: `${LISTENING}room/boogie.ogg`, kind: "render", credit: OWN_CREDIT },
  { title: { en: "Ballad and jazz voicings", de: "Ballade und Jazz-Voicings" }, note: { en: "Soft broken chords with the pedal changed every bar, then jazz chords in the tenor.", de: "Leise gebrochene Akkorde, das Pedal in jedem Takt gewechselt, dann Jazz-Akkorde in der Tenorlage." }, length: "0:57", src: `${LISTENING}ballad.ogg`, room: `${LISTENING}room/ballad.ogg`, kind: "render", credit: OWN_CREDIT },
  { title: { en: "A pianist plays it", de: "Live gespielt" }, note: { en: "A recording of a real performance on a keyboard, through the plugin.", de: "Eine echte Darbietung auf einem Keyboard, aufgenommen durch das Plugin." }, kind: "played" },
  { title: { en: "Side by side with the recorded piano", de: "Im Vergleich mit dem aufgenommenen Flügel" }, note: { en: "The same notes: the original recording, then the model.", de: "Dieselben Töne: erst die Originalaufnahme, dann das Modell." }, kind: "comparison" },
]

// --------------------------------------------------------------------- see
// Screenshots of the editor. `src` is a path under landing/public/; absent = placeholder. The
// current ones are 1100 × 600 points captured at 2× (scripts/gui-smoke-test.sh in the Instruments
// repository, light theme, GUI_SMOKE_SIZE=1100x600 GUI_SMOKE_SCALE=2).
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
      en: "Tuning and microtuning, touch, string sustain, output level and the room; the pedals and the resonance; the meters; and the 88 keys, which you can play with the mouse and which show what is held, what is sounding and which strings are free to ring. Oct − and Oct + at the top transpose the keyboard.",
      de: "Stimmung und Mikrostimmung, Anschlag, Saitensustain, Ausgangspegel und Raum; Pedale und Resonanz; die Pegelanzeigen; und die 88 Tasten, die sich mit der Maus spielen lassen und zeigen, was gehalten wird, was klingt und welche Saiten frei schwingen. Oct − und Oct + oben transponieren die Tastatur.",
    },
    src: "/instruments/piano-play-2026-12-24.png",
    width: 1100,
    height: 600,
  },
  {
    title: { en: "Edit", de: "Bearbeiten" },
    caption: {
      en: "Choose a note — in the list, or with a right click on its key — and shape it on its own: tuning, level, brightness, sustain, release and hammer contact, each showing how it relates to the setting for the whole piano.",
      de: "Einen Ton wählen — in der Liste oder per Rechtsklick auf seine Taste — und ihn für sich formen: Stimmung, Pegel, Helligkeit, Sustain, Ausklang und Hammerkontakt, jeweils mit dem Bezug zur Einstellung für das ganze Klavier.",
    },
    src: "/instruments/piano-edit-2026-12-24.png",
    width: 1100,
    height: 600,
  },
  {
    title: { en: "Presets", de: "Presets" },
    caption: {
      en: "Factory and your own presets, and your whole setup saved to a file — note edits and tuning included — to open in another project.",
      de: "Werks- und eigene Presets, und Ihre ganze Einstellung als Datei — mit Ton-Bearbeitungen und Stimmung —, um sie in einem anderen Projekt zu öffnen.",
    },
    src: "/instruments/piano-presets-2026-12-24.png",
    width: 1100,
    height: 600,
  },
]

// ---------------------------------------------------------------- download
// One entry per platform. `href` (and `file`, `size`) point at the published release's archive;
// `alt` is a second archive for the same system (Linux on ARM). `formats` are what that archive
// contains. The steps follow the release's own INSTALL.txt in the Instruments repository.
export interface Download {
  os: "Windows" | "macOS" | "Linux"
  needs: T
  formats: string[]
  href?: string
  file?: string
  size?: string
  alt?: { label: T; href: string; size?: string }
  install: T[] // plain-language steps
}

const RELEASE = "20261216.2"
const ASSET = `${REPO}/releases/download/${RELEASE}/Instruments-${RELEASE}`

export const release = {
  version: RELEASE as string | undefined,
  date: { en: "16 December 2026", de: "16. Dezember 2026" } as T | undefined,
  // a pre-release on GitHub: shown as an early preview, not as the finished piano
  preview: true,
  previewNote: {
    en: "Published on GitHub as a pre-release: the piano plays, but it has not yet been tried in many music programs, and the sound keeps improving.",
    de: "Auf GitHub als Vorabversion veröffentlicht: Das Klavier spielt, ist aber noch nicht in vielen Musikprogrammen ausprobiert, und der Klang wird weiter verbessert.",
  } as T,
  // what the next release adds; already built and checked on every change
  next: {
    en: "The next release adds the VST3 plugin, a window for the standalone app with a Setup page for audio and MIDI, and install packages for Debian, Ubuntu and Raspberry Pi OS (.deb) and Arch Linux (AUR). On Linux with Nix you can install the current state today: nix profile install github:MathStruct/Instruments#instruments.",
    de: "Die nächste Version bringt das VST3-Plugin, ein Fenster für die eigenständige App mit einer Setup-Seite für Audio und MIDI sowie Installationspakete für Debian, Ubuntu und Raspberry Pi OS (.deb) und Arch Linux (AUR). Unter Linux mit Nix lässt sich der aktuelle Stand schon heute installieren: nix profile install github:MathStruct/Instruments#instruments.",
  } as T,
  // shown while there is no release
  status: {
    en: "The piano plays, and the downloads for all three systems are already built and checked automatically.",
    de: "Das Klavier spielt, und die Downloads für alle drei Systeme werden bereits automatisch gebaut und geprüft.",
  } as T,
}

export const downloads: Download[] = [
  {
    os: "Windows",
    needs: { en: "Windows, 64-bit (Intel or AMD)", de: "Windows, 64 Bit (Intel oder AMD)" },
    formats: ["CLAP", "Standalone"],
    href: `${ASSET}-windows-x86_64.zip`,
    file: `Instruments-${RELEASE}-windows-x86_64.zip`,
    size: "12.8 MB",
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
    href: `${ASSET}-macos-universal.zip`,
    file: `Instruments-${RELEASE}-macos-universal.zip`,
    size: "24.9 MB",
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
    href: `${ASSET}-linux-x86_64.tar.gz`,
    file: `Instruments-${RELEASE}-linux-x86_64.tar.gz`,
    size: "14.4 MB",
    alt: { label: { en: "ARM 64-bit, Raspberry Pi", de: "ARM 64 Bit, Raspberry Pi" }, href: `${ASSET}-linux-aarch64.tar.gz`, size: "13.5 MB" },
    install: [
      { en: "Download and unpack the file (Intel/AMD, or the ARM file for a Raspberry Pi).", de: "Datei herunterladen und entpacken (Intel/AMD, oder die ARM-Datei für einen Raspberry Pi)." },
      { en: "Copy Instruments.clap into ~/.clap.", de: "Instruments.clap nach ~/.clap kopieren." },
      { en: "Restart your music program and look for “Instruments Piano”. The plugin's window needs X11 (or XWayland) and OpenGL.", de: "Musikprogramm neu starten und nach „Instruments Piano“ suchen. Das Fenster des Plugins braucht X11 (oder XWayland) und OpenGL." },
    ],
  },
]

// Music programs that load CLAP plugins; shown as plain names.
export const hosts = ["Bitwig Studio", "Reaper", "FL Studio", "Studio One", "Ardour"]
