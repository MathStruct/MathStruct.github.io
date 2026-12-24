---
title: icosahedrite
description: The engine that builds every MathStruct site, a vault of markdown notes in, a small static site out.
tags:
  - project
  - typescript
---

**Its records:** <https://mathstruct.org/Icosahedrite/>, where the work stands and the decisions
**How a site uses it:** [MATHSTRUCT.md](https://github.com/MathStruct/Icosahedrite/blob/main/MATHSTRUCT.md) ·
**Source:** <https://github.com/MathStruct/Icosahedrite>

## What it is

icosahedrite builds every MathStruct website, this one included: a vault of markdown notes in, a
small static site out. Each site keeps its notes and one configuration file (`site/site.config.ts`);
a fix or a new feature lands in the engine once, and every site has it on its next build. It is built
on [Astro](https://astro.build) and named after the first quasicrystal found in nature, whose
symmetry is the icosahedron's.

Until December 2026 the sites were built with MathStruct's version of
[Quartz](https://quartz.jzhao.xyz); icosahedrite was rebuilt from it, and much of it is ported from
Quartz. Both are MIT-licensed.

## What a note can use

- Wiki-links, embeds, callouts, tags, and translations beside the note
- Typst and LaTeX chosen per formula, with macros in one file of the vault
- TikZ and Mermaid drawn at build time, TikZ with a dark-mode variant
- Theorems that are numbered and linked to by name; proofs, hints and solutions that fold
- Citations as Pandoc writes them, from a BibTeX or Hayagriva file
- Julia and Lean code read from its source: docstrings and definitions as they are today
- Flashcards and decks with typed edges, exported for Anki
- A list of links to pages that are not published; in CI the build stops if a live page would go

## Small by design

The sites are static files on GitHub Pages. No page loads more than 5.6 KB of script, and CI holds
every page to 10 KB of script and data. When the six sites switched on 2026-12-22, a median page
with its scripts and stylesheets went from 236–239 KB to 14–25 KB gzipped on the project sites, and
no address, file or title was lost.

## Who uses it

mathstruct.org, [Lenticulum.jl](https://mathstruct.org/Lenticulum.jl/),
[LenticulumLM](https://mathstruct.org/LenticulumLM/), [Sophia](https://mathstruct.org/Sophia/),
[Moonkale](https://mathstruct.org/Moonkale/),
[the Category Theory & ML Wiki](https://mathstruct.org/CategoryTheory-ML-Wiki/) and
[FiniteFields](https://mathstruct.org/FiniteFields/), and two sites outside the organisation.
