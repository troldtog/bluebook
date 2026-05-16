The file tools are still down. However the full content of `pattern_buckets.md` is in the conversation context from the initial document load — I can work from that. Here's the proposed modified version incorporating all session changes:

---

# Claude-Biber Relation Pattern Reference
## Patterns bucketed by category

---

## Access Machinery
*Electronic databases, parallel cites, reporters, URLs, archival access, service records,
and "reprinted in" relations where the host is a retrieval pathway for an already-
independently-identified primary*

- Pattern J — Access infrastructure (general); includes J1 named repository + document
  identifier (formerly also catalogued as Pattern N3 for constitutional database citations
  — the relation is identical to J1; what is constitution-specific is the currentness
  subfield, which asserts completeness of the legal text through a specified date of
  amendments rather than recording a generic database maintenance timestamp)
- Pattern W3 — Primary URL with archive record
- Pattern W4 — URL-absent citation to authoritative source
- Pattern W9 — Platform subdivision as location infrastructure
- Pattern W10 — Software emulation
- Pattern S2 — Access record schema observations: (1) access records need a temporal
  status datum distinguishing current from prospective availability; (2) where a
  prospective record is the anticipated successor to a specific current record, items
  within the access record list may have directed relationships to each other —
  an edge-between-edges requirement on the access record model
- Pattern C5 — Reporter as case location relation (formerly also catalogued as Pattern C9
  for newspaper as last-resort access pathway — same relation type, lowest T1 preference
  tier; dual-date structure where decision date and publication date differ is a C9-specific
  rendering observation; and formerly also catalogued as Pattern A14 for Fed. Reg. as
  administrative adjudication notice access record — same relation type applied to @admincase
  rather than @case; absence of a prospective CFR pointer in A14 position is categorically
  meaningful, distinguishing adjudication notices from regulatory publications; and formerly
  also catalogued as Pattern S1 for case reported in a service — same constitutive-locator
  relation applied to service publications rather than reporters; the Bluebook's line between
  reporter and service is a historical artifact, not a structural distinction; service-specific
  rendering observations — transfer binder volume designations, mandatory publisher
  parentheticals, optional report number as intermediate locator — are rendering parameters
  on the same underlying relation)
- Pattern M1 — Legislative repository as parallel access record for bill
- Pattern R4 — Non-CFR/Fed. Reg. fallback source hierarchy
- Pattern RB — Digital republication ("reprinted by")
- Pattern AC — Archival custody record
- Pattern H — "Reprinted in" relation (verbatim reprint host as access pathway for
  independently-identified primary; formerly also catalogued as Pattern M2 for reports
  reprinted in U.S.C.C.A.N. and Pattern M3 for legislative materials reprinted in
  legislative history compilations — structurally identical across all confirmed contexts:
  same connector, same authoritative-primary/verbatim-host character, same edge-level
  first-page datum on the host side; the edge must support either a single host-side
  locator alone, or dual independent locators — one within the primary and one within
  the host — depending on whether the primary has its own paginated location being
  asserted alongside its position in the host; formerly also catalogued as Pattern L3b
  for session law reprinted in code appendix — structurally identical "reprinted in"
  relation)

---

## Locator Relations
*Pincite structure, locator schemes, intrinsic document identifiers*

- Pattern C6 — Public domain citation as intrinsic case locator
- Pattern S2c — Report number as intermediate locator within service
- Pattern C13 — Opinion-level sub-citation
- Pattern L3a — `app.` as locator modifier on code citation (formerly part of Pattern L3;
  the integrated-appendix form is a locator scheme variant, not a relation)

---

## Part-Whole / Containment Relations
*Piece within a host where the host plays a constitutive role in the piece's identity —
the piece is not fully citable without the host*

- Pattern A — Multivolume per-volume attribution
- Pattern F — Supplement as temporal base-work extension (formerly also included L3
  for statute in code appendix; L3a has been moved to Locator Relations as a locator
  scheme variant; L3b has been folded into Pattern H as a confirmed "reprinted in" context)
- Pattern G — Piece in host collection; the "in" or "on" connector is the syntactic
  marker of the containment relation; medium-agnostic — covers print collections,
  periodicals, published speeches, audio tracks, and online pages; online instances
  carry URL, visit date, and optional subdivision string as rendering parameters;
  subdivision strings (e.g., "Legal Def. Fund: Blog") are rendering parameters on
  the container description, not pointers to separately tracked entities (formerly
  also catalogued as Pattern L for published speech, Pattern W1-page for online
  pages, and Pattern W7 for images in publications — all are piece-in-host with
  medium-specific rendering conventions)
- Pattern I — Named functional section with distinct authorship
- Pattern EP — Episodic series membership; an episode belongs to a named series;
  the membership is a bibliographic datum independent of how citation form surfaces
  it; rendering varies by entry type — colon-prefixed title on @audio, comma-separated
  subdivision on @online, small-caps series name on @tvseries (formerly Pattern W1-series)
- Pattern DSU — Named structural component relation; an independently registered or
  citable instrument carrying a self-description of its position within a larger legal
  or treaty architecture; the containment assertion is identity-describing rather than
  access-necessary; the instrument has its own independent access record

---

## Reference and Engagement Relations
*One work referencing or engaging with another without legal consequence or physical containment*

- Pattern K — Aboutness (book review)
- Pattern K(hearing) — Hearing about subject bills
- Pattern K(comment) — Regulatory comment about proposed rule
- Pattern C14 — Transitive authority (citing/quoting parenthetical)
- Pattern W8 — Repost with original attribution
- Pattern W2 — Web comment on host article (formerly in Part-Whole / Containment;
  moved here because the comment's identity is defined by critical engagement with
  the host article rather than physical containment within it)

---

## Authority Relations
*Legal force — supersession, overruling, invalidation*

- Pattern C12 — Subsequent/prior history chain (DAG)
- Pattern C15 — Selective history chain node suppression
- Pattern C16 — Superseded-by-non-case cross-type relation
- Pattern N1 — Repeal relation
- Pattern N2 — Amendment relation
- Pattern L2 — Amendment crossing source types
- Pattern L5 — Judicial invalidation of statute

---

## Temporal / Lifecycle Relations
*Codification, version progression, prospective pointers, historical lineage*

- Pattern B — Translation relation (formerly also catalogued as Pattern F20.2 for
  translation as access accommodation for legal sources — same edge, direction of
  default citation target determined by source type: for literary and philosophical
  works the translation is the default primary; for legal sources the original is
  always primary and the translation is always access accommodation; the INVOKE
  override for scholarship-sensitive citations can invert the literary default but
  cannot invert the legal default)
- Pattern C — Different-publisher reprint
- Pattern D — Photoduplicated reprint
- Pattern E — Pre-1900 modern-edition preference
- Pattern L1 — Codification (session law ↔ code, bidirectional)
- Pattern L1-approx — Approximate historical lineage ("corresponds to")
- Pattern R1 — Regulatory codification (Fed. Reg. ↔ C.F.R.)
- Pattern R2 — Proposed rule with prospective CFR pointer
- Pattern A16 — Slip opinion with prospective official reporter
- Pattern EC — Forward pointer across treaty versions (renumbering)

---

## Other
*Identity structure, procedural posture, party relations — not cleanly relational between two works*

- Pattern C1 — Adversary/nonadversary dual name
- Pattern C2 — Consolidation suppression
- Pattern C3 — In rem object as party
- Pattern C4 — Relator as directed within-party relation
- Pattern C11 — Circuit Justice role-typed attribution
- Pattern R3 — Administrative notice with no codification
- Pattern R5 — Petition for rulemaking
- Pattern CP — Court paper filing-within-proceeding relation
- Pattern W5 — Aggregation page
- Pattern TC1 — Dual-citation-system parallel (tribal + Bluebook)
- Pattern C10 — Nominative reporter as volume alias (intra-work identity relation;
  same physical volume known under two naming systems; parallel to C1's dual-name
  structure)

---

## Discarded
*Patterns determined not to be relations — rendering rules, preference hierarchies,
or schema properties that do not encode an edge between two works*

- Pattern A15 — Administrative adjudication source preference hierarchy
- Pattern S4 — Detachable service short form
- Pattern N3 — Electronic database access for constitutions *(folded into Pattern J / J1)*
- Pattern C9 — Newspaper as last-resort case access pathway *(folded into Pattern C5)*
- Pattern A14 — Fed. Reg. as adjudication notice access record *(folded into Pattern C5)*
- Pattern A17 — Unofficial reporter as temporary parallel access record
- Pattern A18 — Service or website as sole adjudication access pathway
- Pattern L3 — Statute reprinted in code appendix *(split: L3a to Locator Relations;
  L3b folded into Pattern H)*
- Pattern M2 — Report reprinted in U.S.C.C.A.N. *(folded into Pattern H)*
- Pattern M3 — Legislative material reprinted in legislative history compilation
  *(folded into Pattern H)*
- Pattern S1 — Case reported in a service *(folded into Pattern C5)*
- Pattern S3 — Print and electronic service parallel *(schema observation only)*
- Pattern F20.1 — English-version parallel with original-location note
- Pattern F20.2 — Translation as access accommodation *(folded into Pattern B)*
- Pattern W1 — Site/page hierarchy *(retired; split into W1-page, W1-subsite, and
  W1-series; W1-page and W1-subsite folded into Pattern G; W1-series became Pattern EP)*
- Pattern W6 — Unassigned
- Pattern W7 — Image in publication *(locator observation only; "following p." scheme
  already in schema; containment "in" covered by Pattern G)*
- Pattern K(annotation) — Civil law case or code annotation *(removed from pattern
  bank; thin on relational content; surfaces a schema gap — no @note entry type exists —
  rather than a relation; rendering follows reporter citation conventions with "note"
  marker and author parenthetical)*