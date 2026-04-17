# Claude-Biber — Implementation Todo

Derived from `architecture.tex` (authoritative) and cross-referenced
against `claude_biber_latex_api_todo.md`, `entry_type_schema.md`, and
`claude_biber_types.ts`. Items marked **[DEFERRED]** are called out as
explicitly deferred in the source documents. Items marked **[PREREQ]**
must be resolved before dependent work can begin.

---

## 0. Prerequisites and design decisions

These are not implementation tasks but decisions that gate downstream
work. None of them are large; all of them cause rework if skipped.

- [ ] **[PREREQ] Enumerate semantic font command namespace.** The
  full set of `\BbXxx` commands must be listed and naming conventions
  finalized before any LLM rendering prompts are written, since command
  names are the LLM-to-TeX contract. Enumerate one command per rendered
  field (author, title, reporter, year, …) per source-type family.
  Draft the list; review against the entry type schema for coverage.

- [ ] **[PREREQ] Resolve parallel pincite syntax.** The `@{pincite}`
  notation handles a single locator. Cases with parallel reporters
  (e.g., `23 ME § 2, 997 A.2d at 344`) need syntax that names
  individual reporters from the `ReporterCitation` list
  (candidate: `@{me=2,a2d=344}`). Validate ergonomics against real
  multi-reporter cases before finalizing.

- [ ] **[PREREQ] Validate `catcode` safety for `>` and `@` activation.**
  Making `>` and `@` active at `\citesent` entry must be tested against
  `hyperref` (which touches `@`) and any other packages in the target
  preamble. Decide whether `\makeatletter`/`\makeatother` guards
  suffice or whether a different activation strategy is needed.

- [ ] **[PREREQ] Define the `.cbf` record schema and serialization format.**
  The architecture specifies five fields per `\cite` invocation (container
  type, container identifier, nesting depth, source file, source line) as
  a minimum; the format must also express `\citesent` nesting structure,
  `\source` grouping, and per-invoke annotations (signal type, pincite,
  parenthetical). These structural requirements are fixed regardless of
  serialization choice.

  Field name tokens are constrained to `[a-zA-Z0-9_]` throughout; all
  scalar values are similarly constrained to exclude whitespace and
  structural punctuation. This constraint is the load-bearing guarantee
  that makes significant-whitespace parsing unambiguous: a line's first
  non-space token is always unambiguously a field name, never a value
  continuation. TeX is the sole writer, so indentation errors are macro
  bugs rather than human error; the classical danger of significant
  whitespace does not apply. Multi-line field values are structurally
  impossible: TeX's input processor converts blank lines to `\par` tokens
  before any primitive sees them, and `\write` emits exactly one line per
  call, making accidental newline injection unreachable without explicit
  `^^J`.

  **Open fork — choose one before writing any TeX or Rust code:**

  - **Strict YAML subset.** Invoke nodes carry an explicit `id` field
    rather than an inline annotation; the annotated-container construct
    is abandoned. `serde_yaml` reads the output without a custom parser.
    Cost: one extra line per invoke node; no custom parser required.

  - **Annotated-container format.** A line may carry a single inline
    annotation token after the field name (`invoke 1`) and still have
    children; the node is simultaneously identified and a container.
    Not valid YAML; requires a custom Rust parser (estimated ~50 lines).
    Cost: custom parser and permanent "not quite YAML" explanation burden;
    gain: visually cleaner structure and no semantic flattening of the
    identity/field distinction.

- [ ] **[PREREQ] Define Rust ↔ LLM API shapes for both stages.**
  The two stages target different models — a sophisticated network
  model for Stage 1 and a fast local model (e.g. llama.cpp, Ollama)
  for Stage 2 — and require two distinct pairs of request/response
  shapes. These shapes are the boundary contract between the Rust and
  LLM layers; downstream prompt engineering and Rust deserialization
  both depend on them being settled first.

  **Stage 1 (Rust → network model).** Request: serialized bib entry
  (all fields) plus an array of RAG chunk objects (rule identifier,
  chunk text) assembled by Rust's retrieval router. Response: a
  `CitationSkeleton` struct — not a rendered string — containing the
  long-form template with typed INVOKE-conditional slots, explicit
  pre-rendered alternatives for each slot, the pincite scheme
  declaration, and the short-form template. Structured output via
  function calling is strongly preferred so Rust can deserialize the
  response without parsing free text. Truncation
  (`stop_reason = max_tokens`) must be treated as a hard error: a
  corrupt or partial skeleton must not enter the cache.

  **Stage 2 (Rust → local model).** Request: the `CitationSkeleton`
  from the Stage 1 cache, any small targeted Bluebook chunks Rust has
  selected based on which INVOKE-conditional slots the skeleton
  declares, the enriched `.cbf` record (source prose window,
  container type, nesting depth), and bib entries for sibling cites
  in the same container. Response: a single resolved citation string
  placed verbatim into `\cbInvokeForm{N}{...}`. A thin wrapper struct
  (`{"resolved": "..."}`) keeps the deserialization path uniform.
  Stage 2 failures are recoverable: Rust falls back to the skeleton's
  default-path rendering and emits a compile-time warning rather than
  an error.

  Specify the JSON schemas for `CitationSkeleton`, the RAG chunk
  object, and the Stage 2 wrapper before any Rust deserialization
  code or LLM rendering prompts are written.

---

## 1. TeX layer

### 1a. Pass 1 bookkeeping

- [ ] Implement the `\cite` command's Pass 1 behavior: write one
  `.cbf` record per invocation (container type, container id,
  nesting depth, source file, source line). Suppress all citation
  rendering during Pass 1.

- [ ] Implement `.cbf` file open/close around document processing.
  The `.cbf` file must be a well-formed sequence of records that
  Rust can read without TeX being present.

- [ ] Validate bibkey characters at bib-load time. Reject keys
  containing `>`, `@`, or `(` with a clear error message identifying
  the offending key and the constraint.

### 1b. Pass 2 consumption

- [ ] Implement `\cbInvokeForm{N}{string}`. When fired during body
  typesetting, emit `string` verbatim and consult the label lookup
  table populated by `\cbPlantLabel` to plant a `\label{}` at this
  invocation point if one is registered for sequence number `N`.

- [ ] Implement `\cbPlantLabel{label}{N}`. Read at preamble time;
  populate the invocation-number → label lookup table. Must execute
  during the preamble cold-read; the actual `\label{}` is deferred
  to when `\cbInvokeForm{N}{...}` fires during live typesetting.

- [ ] Implement `\idkey` register. Updated on every `\cite` expansion
  in Pass 2 to the current key. No Rust involvement; purely
  mechanical TeX state.

- [ ] Implement `\fullcite{key}`. Unconditionally emits the long-form
  citation for `key`. Rust decides the rendered string; TeX emits it
  and plants a label. Must write a `.cbf` record in Pass 1 with a
  flag distinguishing it from a normal `\cite`.

### 1c. Citation DSL

- [ ] Implement `key@pincite` sugar on `\cite`. The `@pincite` suffix
  is syntactically equivalent to `\cite[pincite]{key}`; both forms
  write the same `.cbf` record shape.

- [ ] Implement the signal commands (`\see`, `\seealso`, `\accord`,
  `\cf`, `\butsee`, `\compare`, `\contrast`) as structured data
  emitters in Pass 1. They write `.cbf` records indicating signal
  type and source membership; they perform no typesetting in Pass 1.
  In Pass 2 they expand to `\cbInvokeForm` calls in the order Rust
  determined.

- [ ] Implement `\eg{}` group qualifier. Wraps a source list inside
  any signal command; writes a group-qualifier marker into the
  `.cbf` record.

- [ ] Implement `\lp` and `\rp` escape commands for unmatched
  parentheses inside parenthetical prose.

- [ ] Implement the `\citesent` environment:
  - Make `>` and `@` active at environment entry; restore on exit.
  - Implement `\source{bibkey}` followed by a variable sequence of
    `>label@{pincite}(parenthetical)` triples.
  - Parser must skip whitespace and newlines between `>` invocations
    on the same `\source` line.
  - Resolve the `%` continuation requirement: determine whether the
    multi-invocation indented form requires explicit `%` and document
    the constraint clearly.
  - Local label scope: labels declared inside one `\citesent`
    environment are not visible outside it; conflict detection between
    local labels and bare bibkeys must error at environment parse time.

### 1d. Semantic font commands

- [ ] Define stub implementations of all `\BbXxx` commands enumerated
  in the prerequisite step. Stubs default to some visible rendered
  form (roman type, brackets, etc.) so that the pipeline produces
  legible output during development even before the final typographic
  decisions are made.

---

## 2. Rust orchestrator

### 2a. Input parsing

- [ ] Implement `.aux` file parser for Pass 1 output. Extract
  footnote structure and label targets; populate footnote-number
  registry.

- [ ] Implement `.cbf` file parser. Deserialize each record to the
  internal `CbfRecord` struct. Validate that every bibkey referenced
  in the `.cbf` is present in the loaded bib database.

- [ ] Implement source-text extraction. For each `.cbf` record,
  open the recorded source file and extract a window of text
  around the recorded line number. Determine window size (lines
  before and after); handle edge cases (file not found, line
  out of range).

### 2b. Bib database and RAG routing

- [ ] Implement Rust structs mirroring every entry type in
  `entry_type_schema.md`. The TypeScript definitions in
  `claude_biber_types.ts` are the reference; Rust structs must
  cover the same fields with the same conditional logic expressed
  as `Option<T>` plus validation.

- [ ] Annotate each struct field with which Bluebook rule sections
  govern it. The annotation drives RAG chunk retrieval: given a
  deserialized bib entry, Rust flags which fields are populated
  and retrieves the corresponding rule chunks.

- [ ] Implement the Bluebook RAG retrieval router. Accept a bib
  entry and a mode flag (bluepages / whitepages / both); return
  the relevant chunks for LLM context. Whitepages fills gaps when
  bluepages is selected and coverage is insufficient.

- [ ] Implement bib-file deserializer from `.bib` format to Rust
  structs. Validation errors must be surfaced per-entry with the
  offending field identified.

- [ ] Implement `ReporterCitation.id` collision detection at bib-load
time When deserializing a bib entry, validate that all `id` values
within a single entry's `reporters` list are distinct. Emit a hard error
identifying the entry key, the conflicting ID, and the two reporters that
produced it. Bib load must not proceed past a collision; downstream
cite-form selection assumes IDs are unique within an entry.

### 2c. Document-order state machine

- [ ] Implement the per-key state table, discriminated by short-form
  eligibility type:
  - **Supra-eligible** (R15–R16 types): occurrence count +
    most-recent full-cite label.
  - **Distance-eligible** (cases, statutes, other non-supra types):
    occurrence count + most-recent full-cite label +
    most-recent-cite footnote number.

- [ ] Implement citation form selection. For each `\cite` invocation
  in document order, decide: long form, short form, id. form, or
  supra string. Rules:
  - Long form on first appearance of any key.
  - Long form for distance-eligible keys when current footnote
    exceeds most-recent-cite footnote by more than five.
  - Long form on any `\fullcite` invocation regardless of key type.
  - Id. form when current key matches the immediately preceding key
    within the same footnote and the footnote has only one distinct
    key (consult the multi-key flag computed in step below).
  - Short / supra form otherwise.

- [ ] Implement multi-key detection per footnote. Walk all `\cite`
  invocations within a footnote, including those inside parenthetical
  content; count distinct keys. If count > 1, record the footnote
  as multi-key. Multi-key footnotes suppress id. eligibility for
  all invocations within them and cause a `\cbClearId`-equivalent
  signal to be written. *(Note: the todo.md named this
  `\cbClearId{N}`; verify whether the architecture.tex retains
  this command or subsumes it into `\cbInvokeForm` logic.)*

- [ ] Implement supra label table. For each full-cite emission event
  on a supra-eligible key, mint a label of the form
  `cb:fullcite:Key:N` and write a `\cbPlantLabel{label}{seq}` entry
  to the output `.aux`. Update the table entry for that key to point
  to the new label.

- [ ] Implement `\cbInvokeForm` emission. For each `\cite` invocation,
  after form selection and string resolution, write
  `\cbInvokeForm{N}{resolved_string}` to the output `.aux` in
  document order.

- [ ] Emit warnings when a surfaced reporter has no supplied pincite. 
When Rust matches the cite-time pincite map against the set of reporters
it has decided to surface, any surfaced reporter whose `id` is absent from
the pincite map is a missing-pincite case. Write a warning to the Rust build
log identifying the bib key and the reporter `id`. Emit `\BbMissingPincite`
in the corresponding slot of the `\cbInvokeForm` string. The warning must
appear in the Rust log regardless of how the TeX layer is configured to
render `\BbMissingPincite`, so the gap is surfaced at both layers
independently.

### 2d. Signal ordering

- [ ] Implement within-signal source ordering per Bluebook R1.3
  (supportive → comparative → contradictory → background). Rust
  determines the emission order of `\cbInvokeForm` calls within
  each signal group; TeX executes them in sequence.

### 2e. LLM orchestration

- [ ] Implement Stage 1 invocation. For each bib entry, call the
  LLM with the entry data and RAG context; receive long-form
  skeleton, short-form skeleton, and pincite scheme. Cache the
  result keyed on a hash of the bib entry contents; invalidate on
  entry change.

- [ ] Implement Stage 2 invocation. For each `\cite` invocation
  that requires INVOKE resolution, call the LLM with the Stage 1
  skeleton, the enriched `.cbf` record (including extracted source
  prose), and the bib entries for any sibling cites in the same
  container. Receive a fully-resolved citation string.

- [ ] Implement the Stage 1 cache invalidation graph. **[DEFERRED]**
  Track inter-entry dependency edges for `AccessedVia`,
  `RelatedAuthority`, and reprinted-in chains so that a change to
  entry B correctly invalidates the cached Stage 1 output for any
  entry A whose rendered form depends on B. Deferred until
  relational entry types are being rendered.

### 2f. Output

- [ ] Write the output `.aux` file containing all `\cbInvokeForm`
  and `\cbPlantLabel` commands in document order, ready for TeX
  Pass 2 consumption.

---

## 3. LLM (Claude-Biber rendering layer)

### 3a. Stage 1 prompts — per entry type

Write one rendering prompt (or prompt fragment) per entry type.
Each prompt must produce: a long-form citation string using
`\BbXxx` semantic font commands; a short-form skeleton (supra
string with `\cbSupraBackref{}` placeholder for supra-eligible
types; intrinsic short form for distance-eligible types); and a
pincite scheme declaration.

Group the work by Bluebook rule chapter, as rule complexity
concentrates there:

- [ ] R15 types: `@book`, `@incollection`, `@religioustext`
- [ ] R16 types: `@article`, `@magazine`, `@newspaper`
- [ ] R17 types: `@manuscript`, `@correspondence`, `@pressrelease`,
  `@interview`, `@speech`, `@workingpaper`
- [ ] R18 types: `@online`, `@film`, `@tvseries`, `@onlinevideo`,
  `@audio`, `@image`, `@emoji`, `@socialmediapost`, `@hardware`,
  `@software`
- [ ] R19 types: `@service`
- [ ] R10 types: `@case`, `@courtfiling` (with `ReporterCitation`
  list handling, short-form distance-eligible behavior,
  multi-reporter pincite once syntax is resolved)
- [ ] R11 types: `@constitution`
- [ ] R12 types: `@statute`, `@rule`, `@modelcode`, `@ethicsopinion`
- [ ] R13 types: `@bill`, `@hearing`, `@report`, `@committeeprint`,
  `@congressionaljournal`, `@debate`
- [ ] R14 types: `@regulation`, `@regulatorypetition`, `@admincase`
- [ ] R21 types: `@treaty`
- [ ] R22 tribal material rendering notes (applied to existing types
  above; no new prompts, but tribal-specific rendering forks must
  be covered in the relevant type's prompt)
- [ ] R23 types: `@archival`, `@courtpaper`, `@adminproceeding`,
  `@tangibleobject`
- [ ] Cross-cutting structs: `AccessedVia`, `ReportedBy`,
  `RelatedAuthority`, `DatabaseCitation` rendering as appendages
  to primary citation strings

### 3b. Stage 2 prompts — INVOKE resolution

- [ ] Write the Stage 2 prompt template. Inputs: Stage 1 skeleton,
  enriched `.cbf` record (source prose window, container type,
  nesting), sibling-cite bib entries. Outputs: fully-resolved
  citation string.

- [ ] Enumerate which fields are INVOKE and require Stage 2
  resolution vs. which are BIB and are fully handled in Stage 1.
  The schema marks these, but a consolidated list per entry type
  is needed for prompt engineering. Key examples from the schema:
  - `@case`: whether to surface `opinions`, `en_banc`, `vote_count`
  - `@book`: whether to include `edition` for a particular claim
  - `@report`: advisory about U.S.C.C.A.N. when post-1974
  - `@admincase`: `agency` parenthetical conditionality
  - `Author.tribal_affil`: output once per document (requires
    Rust to pass occurrence state to Stage 2)

- [ ] Implement short-form disambiguation collision detection in
  Stage 2. When two keys produce identical intrinsic short forms,
  Stage 2 must flag the collision; Rust surfaces it as a
  bibliographer warning.

### 3c. Bib-only mode (question generation)

This is the mode illustrated in the first architecture diagram and
used by the BibDesk replacement as a test harness.

- [ ] Write the bib-only prompt. Given a bib entry without document
  context, the LLM performs: source-type classification (verify
  entry type is appropriate), named-work detection (flag sources
  that should be cited by title under a recognized-title rule),
  and gap surfacing (produce a question list of fields that are
  absent but potentially relevant, with a rationale for each).

- [ ] Define the question list output format. The BibDesk
  replacement needs to parse question lists into displayable items;
  specify the structure (plain prose list? structured JSON?) before
  implementing the prompt.

- [ ] Write the `.bib` additions prompt. Given the bibliographer's
  answers to the question list, produce proposed enrichment as
  valid `.bib` field additions, ready for confirmation and write-back.

---

## 4. BibDesk replacement (Tauri / Svelte / Rust)

### 4a. Data model

- [ ] Implement Rust structs for all entry types (shared with the
  Biber replacement's Rust layer; factor into a shared crate).

- [ ] Implement `.bib` file serializer and deserializer in Rust.
  Round-trip fidelity: a `.bib` file deserialized and immediately
  re-serialized must produce identical output modulo whitespace.

- [ ] Implement TypeScript type definitions matching the Rust structs.
  The `claude_biber_types.ts` file is the current state; keep it
  in sync with the Rust structs as the schema evolves.

- [ ] Implement Tauri command layer bridging Rust structs to
  Svelte via JSON. Commands needed at minimum: load bib file,
  save bib file, get entry, update entry field, validate entry.

### 4b. GUI editor

- [ ] Implement per-field form components in Svelte for each
  compound type (`Author`, `Title`, `Date`, `Locator`,
  `ReporterCitation`, etc.). These are reused across entry types.

- [ ] Implement entry-type selector and field visibility logic.
  When the bibliographer selects an entry type, show only the
  fields relevant to that type; hide COND fields whose conditions
  are not met.

- [ ] Implement raw `.bib` text editor panel with live validation.
  Invalid edits (those that fail Rust deserialization) are not
  saved; the editor surfaces the validation error inline.

- [ ] Implement `ReporterCitation.id` auto-suggestion in the entry
 editor. When the bibliographer adds or edits a reporter within an
 entry, derive a candidate `id` from the reporter abbreviation 
 (lowercase, strip periods and spaces) and pre-populate the `id` field.
 If the derived candidate collides with an `id` already present in the
 same entry's `reporters` list, surface the collision inline and leave
 the field in an error state requiring manual resolution before the entry
 can be saved. Do not silently auto-disambiguate; the bibliographer must
 choose the canonical form.
### 4c. LLM harness

- [ ] Implement the bib-only question-generation workflow in the
  Tauri app. Send the current entry to the LLM in bib-only mode;
  display the returned question list; collect bibliographer answers;
  send answers back; display proposed `.bib` additions; on
  confirmation, write additions to the entry.

- [ ] Implement a citation preview panel. Given a loaded bib entry,
  invoke Stage 1 and display the rendered long-form and short-form
  skeletons as a sanity check without requiring a full TeX document.

---

## 5. Integration and testing

- [ ] Implement the three-pass compilation driver. Automate:
  LaTeX Pass 1 → Rust/LLM pass → LaTeX Pass 2. Wire into a
  `latexmkrc` rule or equivalent once a working implementation
  exists to observe.

- [ ] Build a round-trip integration test harness. A minimal `.tex`
  document with `\cite` invocations and a corresponding `.bib`
  file; assert that the output `.aux` contains the expected
  `\cbInvokeForm` strings for a representative sample of entry
  types.

- [ ] Build regression tests for citation form selection. Unit-test
  the Rust state machine against a table of (key, current-footnote,
  last-full-cite-footnote, last-cite-footnote, supra-eligible) →
  expected form. Cover: id. suppression in multi-key footnotes;
  distance-window expiration; supra backref update on re-cite.