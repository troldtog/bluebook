# Bluebook RAG — Extraction and Build TODO

Tracks work to turn the scraped Bluebook HTML into a Rust-accessible chunk store
for the Stage 1 structural retrieval router. See `architecture.tex` §RAG Portability
and `impl_todo.md` §2b for the design these tasks serve.

---

## 1. Extraction (parallel to rules.json / examples.json)

- [ ] **Extract Bluepages into `bluepages.json` / `bluepages_examples.json`**
  `bluebook_22d_ed/bluepages/` is already scraped (B1–B18, same directory/file
  structure as `rules/`). Extend or reuse `extract_rules.py` with a `--source`
  flag; IDs should be prefixed `B` not `R` (e.g. `B10.1.2(a)`).

- [ ] **Extract Tables into `tables.json`**
  `bluebook_22d_ed/tables/` (T1–T16) and `bluebook_22d_ed/bluetables/` (BT1–BT2)
  are scraped. Tables are reference grids (abbreviation lists, jurisdiction codes,
  subdivision abbreviations) — no rule/example split needed, but the same
  hierarchical ID scheme applies (`T10`, `T16.3`, etc.).

---

## 2. Chunk preparation

- [ ] **Strip HTML to embedding-friendly plain text**
  `rules.json` chunks contain raw HTML. Before use as LLM context, strip tags
  with semantic preservation: `<span class="small-caps">` → uppercase or a
  `SMALLCAPS(...)` marker; `<em>` / `<i>` → `*...*`; drop layout-only markup.
  Output a `rules_text.json` parallel to `rules.json` with the same structure
  but `text` fields as clean strings. Repeat for bluepages and tables once
  extracted.

---

## 3. Rust struct annotations

- [ ] **Annotate Rust struct fields with governing rule IDs**
  Each bib entry struct field gets an attribute macro listing the rule sections
  that govern it (e.g. `#[rule("R10.3", "R10.7.1(c)")]`). IDs must match the
  qualified IDs in `rules.json` exactly. The annotation carries only ID strings —
  presence checking comes for free from `Option::is_some()`. Bluepages/Whitepages
  mode is a router-level flag; fields with bluepages coverage list both IDs
  (e.g. `"R10.3"` and `"B10.3"`). Blocked on schema finalization.
