# Claude-Biber: project to-do list

---

## Phase 1 — Bluebook RAG corpus

- [ ] Acquire 22nd edition Bluebook (PDF or physical)
- [ ] Extract text from PDF into structured plain text or JSON
- [ ] Design chunk boundaries — by rule subdivision (R15.1, R15.2 etc.) rather than fixed token count
- [ ] Prepend parent rule number and title to every child chunk as metadata
- [ ] Design metadata schema: `rule_number`, `rule_title`, `section`, `source_type`, `register` (bluepages / whitepages / both), and any flags for archival rules of personal interest
- [ ] Chunk the abbreviation tables (T6, T10, T13 etc.) separately — they are lookup targets, not rule prose
- [ ] Tag all chunks with `register` field — most rule chunks will be bluepages or whitepages exclusively; shared rules (e.g. signal words under R1) get `both`
- [ ] Choose and install a local embedding model (`sentence-transformers`, probably `all-MiniLM-L6-v2` as a starting point)
- [ ] Embed all chunks and tables; build vector index (Chroma or FAISS for local hobby use)
- [ ] Write a simple query router: given a source description, returns likely rule number(s) and register before retrieval
- [ ] Implement register as a document-level configuration parameter — practitioner vs. law review is a document-wide property, not a per-citation inference problem
- [ ] Implement two-stage Bluepages/Whitepages retrieval: first stage filters to Bluepages only; LLM flags `whitepages_fallback_needed` if ambiguity is unresolved; second stage fires against Whitepages for the same query and adds those chunks to context
- [ ] Tune the LLM's threshold for declaring Whitepages fallback necessary — calibrate against a handful of known-ambiguous cases to avoid over- or under-escalation
- [ ] Test retrieval quality across common source types: case, statute, book, journal article, archival item
- [ ] Decide whether to include supplementary material (e.g. local court citation rules relevant to your interests)

---

## Phase 2 — Core citation logic

- [ ] Define the set of BibLaTeX entry types you care about initially — books, journal articles, archival sources — and defer the rest
- [ ] Write a prompt template that assembles: retrieved Bluebook chunks + `.bib` entry + surrounding `.tex` context + question scaffolding
- [ ] Implement the questioning loop: LLM identifies what it cannot resolve from available information and surfaces pointed questions
- [ ] Implement graceful failure: if required information is genuinely unavailable, produce a partial citation with explicit gaps flagged rather than silent guessing
- [ ] Test on simple cases first (R15 books, no edition complications) before edge cases
- [ ] Test edition-contingent cases specifically — the Scott example: edition omitted vs. included depending on context
- [ ] Test publisher-contingent cases: publisher ordinarily omitted, included only when later editions change publisher
- [ ] Build a small regression suite of known-correct citations to run against as the prompt evolves

---

## Phase 3 — Sidecar system

- [ ] Design sidecar file format (JSON is the natural choice): keyed by cite key + invocation location
- [ ] Each sidecar entry to store: cite key, location, document-order sequence number, footnote number from `.aux`, context embedding vector, question/answer pairs, decision rationale, formatted citation string, canonical long-form citation string — footnote numbers are what allow Claude-Biber to write resolved *supra* strings directly into the `.bbl`
- [ ] Implement context extraction from `.tex`: given a `\cite{key}`, retrieve N tokens of surrounding prose
- [ ] Handle edge cases in context extraction: citations inside footnotes, table cells, custom environments
- [ ] Implement context embedding using the same local model chosen in Phase 1
- [ ] On each run, load previous sidecar and compute cosine similarity between stored embeddings and freshly embedded current contexts — full matrix comparison across all entries, not pairwise lookup, to handle document reorganization
- [ ] Define similarity thresholds: silent acceptance / lightweight confirmation / full re-interrogation
- [ ] Implement the lightweight confirmation interaction: surface previous Q&A and ask whether it still applies rather than re-asking from scratch
- [ ] Store document-order sequence numbers per invocation to support short-form citation reasoning — sequence must be recomputed from `.aux` on each run and compared against previous sidecar ordering
- [ ] Ensure sidecar write is atomic — partial runs should not corrupt the previous sidecar
- [ ] Consider sidecar versioning or a simple diff log so that the history of decisions is preserved across document revisions

---

## Phase 4 — .bib enrichment

- [ ] Distinguish clearly in the LLM output between source-level discoveries (belong in `.bib`) and invocation-level decisions (belong in sidecar)
- [ ] Implement proposed additions output: tool writes a structured proposal file rather than modifying `.bib` directly
- [ ] Build a simple confirmation interface for reviewing proposals — even a plain text review-and-confirm loop in the terminal is fine initially
- [ ] On confirmation, write approved additions back to `.bib` with a comment marking them as Claude-Biber additions (aids future auditing)
- [ ] Decide on Zotero coexistence strategy: if `.bib` is Zotero-managed, confirmed additions may need a separate supplementary `.bib` file that is included alongside it rather than merged into it

---

## Phase 5 — BibLaTeX / TeX integration

- [ ] Decide between classic BibTeX pipeline and BibLaTeX + Biber — BibLaTeX strongly preferred for flexibility
- [ ] Design `.dbx` data model extension for legal source types: `@case`, `@statute`, `@regulation`, `@administrative` with fields: `parties`, `volume`, `reporter`, `page`, `court`, `year`, `pinpoint`
- [ ] Design `@archival` entry type to match 22nd edition archival citation rules once acquired
- [ ] Write a minimal BibLaTeX style driver (`.bbx` / `.cbx`) that consumes pre-formatted citation strings produced by Claude-Biber — the driver does not need to implement Bluebook logic itself, only to pass through the formatted output
- [ ] Implement `.aux` file parsing: extract cite keys, their locations, and document-order sequence from the document
- [ ] Wire up the full pipeline as a standalone script: reads `.bib` + `.tex` + `.aux`, runs LLM, writes `.bbl` + sidecar + proposals file
- [ ] Test full LaTeX multi-pass compilation: pass 1 generates `.aux`, Claude-Biber runs, passes 2 and 3 resolve citations and stabilize page references — note that citation string length changes can reflow pages, requiring latexmk to run until `.aux` stabilizes
- [ ] Write a `latexmk` configuration (`.latexmkrc`) that invokes Claude-Biber in place of Biber between passes
- [ ] Ensure Claude-Biber output is stable across runs for the same inputs — sidecar caching is what provides this; instability here causes latexmk to spin unnecessary extra passes
- [ ] Test document reorganization: move sections, re-run, verify sidecar similarity search correctly matches displaced citations to their previous entries
- [ ] Decide on interaction model for the questioning step during a build — blocking terminal prompt is simplest and most unixy to start

---

## Phase 6 — Short-form citations

- [ ] LLM's job is Bluebook reasoning only: given the sequence of citations so far, does Rule 5 call for *id.*, a short form, or a full citation? If *supra*, which earlier invocation does it reference? Claude-Biber reads footnote numbers from the `.aux` and writes resolved short-form strings (e.g. "Scott, *supra* note 4, at 15") directly into the `.bbl` — `\cite` typesets these as normal with no knowledge that they are short forms
- [ ] Implement document-sequence awareness in the LLM prompt: pass the ordered list of preceding citations in the current footnote run so the model can reason about *id.* chain eligibility and intervening authority
- [ ] Handle *id.* chain breakage: an intervening citation to a different authority breaks the chain; LLM must detect this from the sequence and fall back to short form or full citation as appropriate
- [ ] Test *id.* stability across document edits: adding a citation between two previously *id.*-linked invocations should trigger re-interrogation of the affected chain
- [ ] Test *supra* label stability across document reorganization — sequence number changes should be detected via sidecar comparison and flagged for review

---

## Phase 7 — Table of authorities

- [ ] ToA is a projection over the sidecar: one entry per unique cite key, using the canonical long-form citation string already stored there — no new citation generation needed
- [ ] Categorization into ToA sections (Cases / Statutes / Constitutional Provisions / Other Authorities) maps directly onto `.dbx` entry types — no additional classification logic required
- [ ] Page location collection uses LaTeX's standard index machinery — each `\cite` invocation writes a record to an auxiliary file; LaTeX assembles page lists across passes
- [ ] Write the ToA LaTeX package / style commands that consume the sidecar's canonical citation strings and the page location auxiliary file
- [ ] Test ToA page number stability — ToA is typeset last and its own pages can shift if citation strings change length; confirm latexmk stabilizes correctly

---

## Invocation-time advisories and UX

These are cases where Claude-Biber cannot validate correctness itself
but can surface a targeted reminder to the author at cite time.

- [ ] Multi-judge parentheticals (R9): when context contains a
      parenthetical listing multiple judges (detected by "JJ." or
      multiple "J." references), surface an advisory reminding the
      author to verify ordering against the official reporter for
      that court; for SCOTUS specifically, seniority order is
      stable enough to look up or maintain as a convenience, but
      treat as perishable data rather than hardcoding it
- [ ] Signal-aware pincite validation (R1.2(f)): flag missing
      pincite unless the surrounding signal is "see generally"
- [ ] Signal-aware parenthetical validation (R1.2): flag missing
      explanatory parenthetical when signal is "see also", "cf.",
      "but cf.", "Compare", "Contrast", or "see generally"
- [ ] Supra/hereinafter source-type advisory (R4.2): when supra
      or hereinafter is used for a case, statute, constitution,
      legislative material (other than hearings), restatement,
      model code, or regulation, surface a note that this is
      atypical and confirm the author intends it; do not block

---

## Invocation-time advisories and UX

These are cases where Claude-Biber cannot validate correctness itself
but can surface a targeted reminder to the author at cite time.

- [ ] Multi-judge parentheticals (R9): when context contains a
      parenthetical listing multiple judges (detected by "JJ." or
      multiple "J." references), surface an advisory reminding the
      author to verify ordering against the official reporter for
      that court; for SCOTUS specifically, seniority order is
      stable enough to look up or maintain as a convenience, but
      treat as perishable data rather than hardcoding it
- [ ] Signal-aware pincite validation (R1.2(f)): flag missing
      pincite unless the surrounding signal is "see generally"
- [ ] Signal-aware parenthetical validation (R1.2): flag missing
      explanatory parenthetical when signal is "see also", "cf.",
      "but cf.", "Compare", "Contrast", or "see generally"
- [ ] Supra/hereinafter source-type advisory (R4.2): when supra
      or hereinafter is used for a case, statute, constitution,
      legislative material (other than hearings), restatement,
      model code, or regulation, surface a note that this is
      atypical and confirm the author intends it; do not block

---

## Deferred / out of scope for now

- Cross-reference rules
- Multi-volume works, looseleaf services, and other R15 edge cases beyond edition and publisher
- Non-English and foreign legal sources
- Parallel citations
