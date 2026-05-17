# Claude-Biber Schema Design — Open Items

Design decisions and open questions that gate schema work. These are not
implementation tasks; they are schema-level choices that must be resolved
before the affected entry types or relation types can be finalized.

Items marked **[OPEN]** are unresolved. Items marked **[CLOSED]** record
the resolution for reference.

---

## Relation types

- [ ] **[OPEN] Open relation between work and relevant other work.**
  R12.7.4 and R12.8 permit open-ended explanatory parentheticals with
  bibliographer-chosen connector phrases ("corresponds to," "requiring
  agencies to…," etc.). The "corresponds to" approximate historical
  lineage case (Judiciary Act of 1789 → 28 U.S.C. § 1652) is one
  instance of this broader open-ended mechanism; naming it as a closed
  typed relation (`@HistoricalCounterpart` or similar) fights the
  Bluebook's own design. Preferred approach: a `BaseRelation` subtype
  with a bibliographer-supplied `connector: string` field, documented
  with "corresponds to" as the conventional phrase for approximate
  historical lineage. Exact type name and field shape to be determined.

- [ ] **[OPEN] Subdivide `@Codified` into semantically distinct types.**
  The current `@Codified` conflates at minimum: (1) session law →
  operative code provision, both ends live (`@Codified` proper);
  (2) prior form → superseding form, prior no longer operative
  (`@Superseded`); (3) treaty provision → redesignated provision in
  successor instrument (`@RedesignatedSuccessor`). The `status` and
  `lineage_mode` fields are the smell. `positive_law` also does not
  belong on the relation — it is a property of the target statute entry.
  The `distribution` field (`single | scattered_sections`) belongs on
  `@Codified` to handle "codified at scattered sections of 26 U.S.C."
  `scattered_titles` withheld pending a concrete example (YAGNI).
  ULC/uniform act → state enactment confirmed as not a relation type
  (no rendered connector; independent citations per R12.9.4).

- [ ] **[OPEN] `positive_law` placement.** Currently on `@Codified`
  relation; belongs on the `@statute` entry type (or a shared fragment)
  so it is available when a statute is cited without any codification
  relation in the bib. Extends to state codes (same distinction applies
  per R12.2(c)); does not extend to CFR entries (the regulatory
  authority structure is sui generis and `positive_law` is a statutory
  concept).

- [ ] **[OPEN] `@PhotoReprint` named subtype.** Possible pre-boiled
  subtype of `@Edition`. Schema-level validation value is low; deferred
  until a concrete need is confirmed. See `temporal_lifecycle_relation_draft.md`.
