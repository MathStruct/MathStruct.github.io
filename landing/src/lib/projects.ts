// The projects as the front page shows them. The long form of each is a Quartz page in
// content/projects/; keep the two in step.
export interface Project {
  layer: "models" | "code" | "interface" | "foundation"
  name: string
  page: string
  tagline: string
  description: string
  status: string
  stack: string
  highlights: string[]
  links: { label: string; href: string }[]
  related?: { label: string; href: string; note: string }
}

export const projects: Project[] = [
  {
    layer: "models",
    name: "Lenticulum.jl",
    page: "/projects/lenticulum-jl",
    tagline: "Learn relations, not functions.",
    description:
      "Probabilistic models you can condition on any variable, composed as factor graphs, with uncertainty carried through as distributions.",
    status: "Research prototype",
    stack: "Julia",
    highlights: [
      "Diffusion models and other implicit models, conditioned on any variable",
      "Every message is exact or explicitly marked as an approximation",
      "Message passing and variational free energies, tested against closed-form results",
    ],
    links: [
      { label: "Vault", href: "https://mathstruct.org/Lenticulum.jl/" },
      { label: "API", href: "https://mathstruct.org/Lenticulum.jl/api/dev/" },
      { label: "Source", href: "https://github.com/MathStruct/Lenticulum.jl" },
      { label: "DOI", href: "https://doi.org/10.5281/zenodo.23314723" },
    ],
    related: {
      label: "LenticulumLM",
      href: "/projects/lenticulumLM",
      note: "a language model assembled from such relations",
    },
  },
  {
    layer: "code",
    name: "Sophia",
    page: "/projects/sophia",
    tagline: "Code, keyed by its structure.",
    description:
      "A content-addressed store for code in any language: definitions keyed by the hash of their structure, with proofs, tests and cross-language equivalences attached as evidence.",
    status: "Early research",
    stack: "Rust",
    highlights: [
      "Code stored by the hash of its structure, so identical definitions are stored once",
      "A Datalog query language for asking what uses, proves or depends on what",
      "Shows which axioms each theorem in a large library of checked proofs rests on",
    ],
    links: [
      { label: "Vault", href: "https://mathstruct.org/Sophia/" },
      { label: "Source", href: "https://github.com/MathStruct/Sophia" },
    ],
    related: {
      label: "sophialang",
      href: "/projects/sophialang",
      note: "the store's own language, planned as an experiment",
    },
  },
  {
    layer: "interface",
    name: "Moonkale",
    page: "/projects/moonkale",
    tagline: "One graph, every editor a view.",
    description:
      "A graph-native editor: files, symbols, notes, databases and relations are one graph, and every editor is a view on it, for people and AI agents alike.",
    status: "Working prototype",
    stack: "Rust · Linux, web, Android",
    highlights: [
      "Code with language servers; Markdown with wiki-links, KaTeX and Typst",
      "GPU graph views of 100k nodes; databases as tables and graphs",
      "LLM agents that act only with your approval, and an MCP server for other AI tools",
    ],
    links: [
      { label: "Vault", href: "https://mathstruct.org/Moonkale/" },
      { label: "Download", href: "https://github.com/MathStruct/Moonkale/releases/latest" },
      { label: "Source", href: "https://github.com/MathStruct/Moonkale" },
    ],
  },
  {
    layer: "foundation",
    name: "Category Theory & ML Wiki",
    page: "/projects/category-theory-ml-wiki",
    tagline: "Knowledge you can run.",
    description:
      "MathStruct's shared knowledge graph: category theory where it shows up in learning, inference, databases and compilers, one note per concept, with code in Julia, Lean 4 and Haskell.",
    status: "Living wiki · first draft",
    stack: "Obsidian vault",
    highlights: [
      "One note per concept, bringing together textbooks and papers",
      "Exercises, each with a worked solution",
      "The theory that Lenticulum.jl and Sophia build on",
    ],
    links: [
      { label: "Wiki", href: "https://mathstruct.org/CategoryTheory-ML-Wiki/" },
      { label: "Source", href: "https://github.com/MathStruct/CategoryTheory-ML-Wiki" },
    ],
  },
]
