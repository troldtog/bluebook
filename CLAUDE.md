# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

Claude-Biber is a two-product project for legal citation in LaTeX:

1. **Biber replacement** (primary focus) — a RAG-backed LLM that generates Bluebook-compliant citation strings as a drop-in `biber` replacement. Entirely unwritten, but will someday live as a separate rust library to be used by the BibDesk replacement Tauri app, promoting this Tauri project to a monorepo of Rust CLI/library + Svelte frontend + Rust Backend. For now, only the architecture is documented here.
2. **BibDesk replacement** (dev tooling) — a Tauri desktop app for creating and editing `.bib` files. This repo. Accepted reluctantly as a necessary test harness; new features are resisted.

The `.bib` schema is the contract between the two halves and is the primary design surface. All schema decisions must be resolved before GUI work is meaningful.

## Canonical References — Read These First

The `doc/` folder is authoritative. When schema or rendering questions arise, consult these documents before looking at code:

- **`doc/entry_type_schema.md`** — the complete field-level schema for every entry type. Notation: `MANDATORY`, `OPTIONAL`, `COND`, `BIB`, `INVOKE`. This is the ground truth for what fields exist and what values they accept. Currently under renovation because the first draft was over-tangled in the ways it represented relations among citations. The active renovation work lives in `doc/entry_type_schema_stripped.md` (work-entry types with relational fields stripped), `doc/relational_schema.md` (consolidated relation entry types and their supporting compound types), and `doc/locator_design.md` (locator type system and fragment specifications); consult these before `entry_type_schema.md` for any relation or locator question.
- **`doc/architecture.tex`** — system architecture: TeX/Rust/LLM layer responsibilities, the two-stage LLM design (Stage 1 per-entry at bib-enrichment time; Stage 2 per-invocation at compile time), `.cbf` record design, and why the BibDesk replacement is intentionally kept minimal.
- **`doc/banks/`** — worked citation examples organized by Bluebook rule chapter (R10–R23). Each file records inter-work relationship patterns, rendering edge cases, and cross-references. These are the empirical basis for schema decisions around the new @Relation types of the second entry type schema draft; consult before adding or modifying any field.
- **`doc/impl_todo.md`** — open implementation prerequisites that gate downstream work. Check here before starting any implementation to avoid rework on unresolved engineering questions.
- **`doc/Schema_ToDo.md`** — open schema design decisions that gate schema finalization. Parallel to `impl_todo.md` but for design-level questions. Check here before making schema decisions to avoid re-litigating resolved questions or acting on unresolved ones.
- **`doc/reference/bluebook_22d_ed/`** — full copy of the Bluebook 22nd edition. The primary source for all rendering and schema decisions.

## Schema Design Principles

These govern every schema decision. They are recorded in `doc/entry_type_schema.md` and `doc/architecture.tex`; this is a summary:

- **BIB vs. INVOKE**: fields are either bibliographer-judgment at bib-creation time (BIB) or citation-context judgment at cite time (INVOKE). INVOKE fields are never stored in the bib entry — they are Rust/LLM decisions. Conflating the two is the most common schema error.
- **Field presence is semantic**: omitting an optional field carries meaning. Do not add fields not in the Bluebook schema; do not default-populate fields that should be absent.
- **Compound types are shared**: `Author`, `Date`, `Date3`, `Locator`, `AccessedVia`, `ReportedBy`, `RelatedAuthority`, `ReporterCitation`, `StatuteCitation`, `Jurisdiction`, etc. are defined once and reused. New entry types should use these rather than parallel inventions.
- **`AccessedVia` vs. `ReportedBy`**: `AccessedVia` hosts have independent scholarly identity (short-form eligible, ToA-included); `ReportedBy` hosts are location infrastructure (not short-form eligible, not ToA-included). The distinction is not the Bluebook's reporter/service taxonomy — it is whether the host constitutes an independent scholarly work.
- **Aliases, not new types**: `@regulatorycomment`, `@agencypublication`, `@tribalresolution` are parse-time aliases to existing types. Prefer aliases over new entry types when the rendering difference is a renderer note rather than a structural schema difference.
- **Tribal materials**: use existing entry types with tribal-specific renderer notes. Tribal nation names are never abbreviated. `tribal_citation` cross-cutting field available on all types per R22.

## Tech Stack (GUI Repo)

- **Svelte 5** (runes mode) + SvelteKit 2 + TypeScript 6 strict
- **Tauri 2** desktop wrapper; `@sveltejs/adapter-static`
- **Tailwind CSS 4** + **Skeleton Labs** (`cerberus` theme)
- **Storybook 10** + **Vitest 4** + **Playwright** (chromium) — story files are the test harness; no separate `npm test`
- **Prettier** (tabs, single quotes, 100-char width)

## Commands

```bash
npm run storybook    # Launch Storybook (port 6006) — primary component dev workflow
npm run dev          # Vite dev server (port 1420)
npm run check        # TypeScript + Svelte type validation
npm run lint         # Prettier check
npm run format       # Auto-format
npm run build        # Production build
```

## GUI Implementation Notes

The GUI is intentionally thin. Its job is to make `.bib` editing ergonomic enough to generate test data; it is not a product in its own right. Keep these in mind but do not over-engineer:

- **Data model** (`src/lib/models/bib/`): TypeScript interfaces discriminated by `type` literal, one file per Bluebook rule chapter (`R10.ts`–`R23.ts`). `core_types.ts` holds shared primitives. Must mirror `doc/entry_type_schema.md` exactly.
- **ViewModels** (`src/lib/models/*.svelte.ts`): bridge schema to UI. `$state` for reactivity, `from(entry)` to hydrate, `toSnapshot()` to strip empties and return `Snapshot<T>` (`= Partial<T>`, defined in `src/lib/models/bib/index.ts`). The `implements EntryType` declaration is for compile-time drift detection only — it holds because all compound types (`Author`, `Date`, etc.) have all-optional fields, so a defensively-populated `{}` satisfies them. Mandatory/optional enforcement is Rust's job at commit time; the ViewModel guarantees null-safety during editing, not correctness.
- **Components** (`src/lib/components/`): pure presentation, all state in ViewModel. No local state.
- **Svelte 5 runes only**: no stores, no `onMount` state. `.svelte.ts` extension required for runes outside `.svelte` files.
