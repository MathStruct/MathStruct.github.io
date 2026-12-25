# MathStruct

The organisation website for [MathStruct](https://github.com/MathStruct). The front page, the about page and
a few promotional pages (`/projects/lenticulum-jl`, `/projects/lenticulumLM`, `/projects/sophia`, `/projects/sophialang`, `/projects/moonkale`, `/projects/category-theory-ml-wiki`, `/projects/icosahedrite`) are a small [Astro](https://astro.build)
site in `landing/`; everything else (blog, projects,
people, notes) is built with [icosahedrite](https://github.com/MathStruct/Icosahedrite) from an Obsidian vault, in the
same style as the project wikis.

**Live site:** <https://mathstruct.org/>

## Layout

```
.
├── content/           # the site — this is what you edit
│   ├── index.md       #   landing page
│   ├── about.md
│   ├── people/        #   one page per person; blog bylines link to them
│   ├── blog/          #   dated, signed posts (YYYY-MM-DD-slug.md)
│   ├── notes/         #   undated reference notes
│   ├── projects/      #   one page per project
│   ├── guides/        #   authoring guide
│   └── templates/     #   Obsidian templates (not published)
├── landing/           # the front page and promotional pages (Astro)
├── site/              # this site's options; the engine is MathStruct/Icosahedrite
└── .github/workflows/ # build and deploy to GitHub Pages
```

The repository root is the Obsidian vault — open it in Obsidian and write in
`content/`. The vault ships with **Inline TikZ**, **Wypst** and **Markdown
Tabs**, all of which have matching build-time support.

## Writing

See [the authoring guide](content/guides/authoring.md). The short version:

```yaml
---
title: Post title
authors: [Your Name]      # byline; add content/people/your-name.md
created: 2026-09-13       # publication date; blog is sorted by it, newest first
description: One sentence.
math: typst               # optional; omit for LaTeX/KaTeX
---
```

- **TikZ** — a ` ```tikz ` fence holding `\usepackage` lines plus a full
  `\begin{document} … \end{document}`. Compiled to SVG at build time by
  `node-tikzjax` and cached by content hash in `site/.tikz-cache` (committed, so
  CI does not recompile everything).
- **Maths** — notes may mix Typst and LaTeX freely; each formula is routed on
  its own. A backslash command (`\frac`, `\beta`) means LaTeX and goes to
  KaTeX; everything else is offered to Typst first and falls through to KaTeX if
  Typst rejects it. Pin a page with `math: typst` or `math: latex` to forbid the
  other syntax. A ` ```typst ` fence is always Typst and never falls back.

  The build prints `Mixed math in <file>: N with Typst, M with katex` for every
  note that used both, which is the list to work through if you want to make the
  vault pure.

## Front page

`landing/` holds Astro pages, which the engine builds with the vault (`pages` in
`site/site.config.ts`): each stands in place of the vault's page at the same address. Its
`package.json` lists only the fonts; Astro is the engine's. `public/` is copied as it is:

- `src/pages/index.astro`: the front page, `mathstruct.org/`;
- `src/pages/projects/lenticulum-jl.astro`: Lenticulum.jl's page, with the interactive circle
  model (`src/components/lenticulum/`). Its demos are a list in `src/lib/lenticulum-demos.ts`:
  add an entry, with the image or video in `public/projects/lenticulum-jl-media/`.
- `src/pages/projects/lenticulumLM.astro`: LenticulumLM's page. LenticulumLM is a plan, not code
  yet, and the page says so; its animations (`src/components/lenticulum-lm/`) are toys drawn in
  the browser: generation as iSAM2-style incremental smoothing, two denoising schedules, and the
  part of a store a query reaches.
- `src/pages/projects/sophia.astro`: Sophia's page, with a toy content-id normaliser that runs in
  the browser (`src/components/sophia/`). Its facts come from Sophia's README and vault.
- `src/pages/projects/sophialang.astro`: sophialang's page. sophialang is planned and an
  experiment (its syntax and core exist, nothing runs), and the page says so; its toys
  (`src/components/sophialang/`) show one definition in two profiles under one content id, the
  levels autoresolve → unsafe → safe chosen per section, and what an edit forces to be rebuilt.
- `src/pages/projects/moonkale.astro`: Moonkale's page, with the README's screenshots
  (`public/projects/moonkale-media/`) and a mock workspace where every editor is a view on one
  graph (`src/components/moonkale/`). Its facts come from Moonkale's README and vault.
- `src/pages/projects/icosahedrite.astro`: the page of icosahedrite, the engine that builds this
  site, smaller than the others; its one toy is a rhombic triacontahedron the reader turns
  (`src/components/icosahedrite/`). Its facts come
  from the engine's README, MATHSTRUCT.md and vault. It lives under `/projects/` because
  `/icosahedrite/` redirects to the engine's own site (`site/redirects/`). Linked from the header's
  side-projects menu, not from the front page's project list.
- `src/pages/people/index.astro` and `src/pages/people/[slug].astro`: the people page and one page
  per person, in English and Chinese (`src/pages/zh/people/`), all built from the list in
  `src/lib/people.ts` by `src/components/people/`. A new member is one entry there, plus their
  note in `content/people/`.
- `src/pages/projects/category-theory-ml-wiki.astro`: the Category Theory & ML Wiki's page. It shows
  the vault as it is (a first draft) and the knowledge graph it is being turned into, and says which
  is which; its learning map (`src/components/ctml/`) draws 22 notes as a prerequisite graph that
  the reader marks as known. Its facts and counts come from the wiki's vault and from the Lenticulum.jl
  and Sophia vaults that link to it.

A page here keeps its Markdown note in `content/` for the site's search, graph and link
previews; keep the two in step. A folder in `public/` must not have the name of a page
(`projects/lenticulum-jl/`), or GitHub Pages serves the folder instead of the page. It is black and white, with a light and a dark
theme that share the engine's `theme` setting, so a choice made on one page holds on all of them.

- The project list is `landing/src/lib/projects.ts`; keep it in step with `content/projects/`.
- The latest three blog posts are read from `content/blog/` at build time: nothing to update.
- `content/index.md` is not shown as a page any more, but it still feeds the site's search.

`site/build.sh --serve` shows them with the rest of the site.

## Local preview

```bash
site/build.sh --serve      # needs git and Node 22.18+
```

Then open <http://localhost:8080>; it rebuilds as you edit. In this mode `/` is the engine's
rendering of `content/index.md`, not the Astro front page (see above). `site/build.sh` alone
builds everything, front page included, into `site/public/`.

A pull request is built by CI too: the rendered site is attached to the
workflow run as the `site` artifact, so reviewers can look at it without
building anything.

## Deployment

Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes to GitHub Pages. For the site to live at
`https://mathstruct.github.io/`, the repository must be named
**`MathStruct.github.io`** and Pages must be set to deploy from GitHub Actions
(the workflow enables that automatically on first run). If you host it under a
different repository name, update `baseUrl` in `site/site.config.ts` to
match — for example `mathstruct.github.io/website`.

## The engine

The site is built with [icosahedrite](https://github.com/MathStruct/Icosahedrite),
shared by all MathStruct sites, with our plugins (TikZ with dark-mode
variants, Markdown Tabs, per-formula Typst/LaTeX, bylines) and the
shared theme and layout. `site/` holds only what is particular to this site:

- `site.config.ts` — its options (title, address, footer links, giscus);
- `build.sh` — fetches the engine into `site/.quartz/` (gitignored) and
  builds;
- `.tikz-cache/` — rendered diagrams, committed.
- `redirects/` — copied into the built site as it is: `mathstruct.org/sophia`
  and the other lowercase spellings redirect to the project sites, whose paths
  are the case-sensitive repository names. A new project site gets one here.
  `eit/` and `EIT/` forward to the ModularEIT wiki on danielboigk.github.io (not
  linked from the site).

A change to the plugins or the theme goes to MathStruct/Icosahedrite and reaches every
site on its next build; see its
[MATHSTRUCT.md](https://github.com/MathStruct/Icosahedrite/blob/main/MATHSTRUCT.md).
