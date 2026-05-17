# Locator Relations — Example Bank
## Claude-Biber Relation Pattern Reference

---

This bank covers the `Locator` struct and the citation patterns that
depend on locator structure: how positions within documents are
identified, how multiple locators operate simultaneously at different
levels of granularity, and how a citation can be directed at a
sub-unit of a primary entry rather than the entry as a whole. Two
cross-cutting structural observations — first page as edge datum, and
named section as locator — apply across entry types and are documented
alongside the primary patterns.

---

### Pattern C6 — Public domain citation as intrinsic case locator

A public domain (medium-neutral) citation is structurally distinct
from a reporter citation (C5) despite rendering in the same position.

A reporter citation is an access relation pointing to a secondary
entity — a publisher that has reproduced the case. A public domain
citation carries no such pointer. A jurisdiction-issued medium-neutral
citation identifies the decision and its enumerated paragraphs
independently of any publication vehicle. It travels with the case
rather than pointing to a publisher. The paragraph numbers it provides
are first-class locators that remain valid regardless of where the
case is subsequently reproduced. It is closer to a persistent
identifier — analogous to a DOI on a journal article — that the case
carries as its own datum.

**Schema implication.** The public domain citation is not an access
record on the case entry; it is an identifier datum on the case entry
itself, carrying its own locator scheme for the paragraph numbers it
provides. It does not point to a secondary entity.

**Mandatory co-citation.** When a public domain citation exists, it
must be provided, and a parallel regional reporter citation must
accompany it if available. This co-mandatory requirement reflects that
C5 and C6 are not alternatives within the same relation type — neither
substitutes for the other because they do not do the same thing. The
public domain citation establishes a stable locator schema intrinsic
to the case; the reporter citation locates the case within a specific
published volume. Both are necessary.

---

### Pattern S2c — Ordered locator pairs

Multiple locators can operate simultaneously and in sequence on a
single citation, each at a different level of granularity. The
locators are ordered: the coarser locator precedes the finer one, and
the finer one locates within the scope established by the coarser.

**Report number as intermediate locator within a service access record:**

> Rhode Island Insurance Agents Agree Not to Rig Bids, [Jan.–June]
> Antitrust & Trade Reg. Rep. (BL) No. 967, at D-11 (June 5, 1980).

> Domination of Markets, AMA Report Finds Consumers Have Few Options,
> [Jan.–Feb.] Antitrust & Trade Reg. Rep. (BL) No. 96, at 88 (2008).

The report number ("No. 967," "No. 96") identifies the issue or report
within the volume; the pincite ("at D-11," "at 88") locates within
that report. Two locators in sequence: issue-level then item-level.
The report number is optional ("may be given if it will assist the
reader") but when present occupies a fixed position before the pincite.

The ordered locator pair is confirmed across at least three independent
contexts: service report number + page (S2c); the Bluebook's own
rule-reference + page; and report part + page (R13.4, R15.8). The
`Locator` struct's list-capable design is what allows the renderer to
handle ordered pairs as a general requirement rather than a special
case.

**Open question.** Whether the report number in service citations is
intrinsic to the reported article (analogous to C6's document-
independent locator) or a serialization artifact of the publication
vehicle (edge data on the access record) is unresolved. If intrinsic,
the treatment converges toward C6; if a serialization artifact, it
remains as edge data on the service access record. The examples
consistently show the report number alongside pagination rather than
substituting for it, which is consistent with edge data, but the
question awaits resolution when the service access record model is
designed in detail.

---

### Cross-cutting observation — First page as edge datum

The first-page convention — mandatory in `@article`, present in
piece-in-collection citations (Pattern G), and appearing in service
citations — has consistently been treated as a field on the piece
entry. But the first page is not an intrinsic property of the piece
as an abstract work. The same article reprinted in a different journal,
or the same piece collected in a different anthology, would have a
different first page.

The first page describes the piece's position within a specific host
container. By the same argument as S2c's report number, the first
page belongs on the edge between piece and host, not on the piece node.
It is the mandatory locator on the containment relation — the minimum
location datum that makes the piece findable within its container prior
to any pincite judgment. The pincite is then a second locator on top
of that, applied at cite time.

This reframes the ordered locator pair pattern consistently across
citation types:

- Service with report number: report-number (issue-level) then
  pincite (item-level) — both on the access record.
- Journal article: first page (item-level, edge datum on the
  containment relation) then pincite (within-item, cite-time).
- Piece in collection: first page (piece-in-host position, edge datum)
  then pincite.

The pair structure is consistent across all three contexts; what varies
is which levels the two locators operate at. Corollary: any containment
edge that currently carries no locator field is a candidate for one,
and any piece-level first-page field on a node is a candidate for
migration to the edge.

---

### Pattern C13 — Opinion-level sub-citation

A citation can be directed not at a case as a whole but at a specific
`@opinion` node embedded within it. The opinion attribution
parenthetical is the syntactic marker of that directed relation; the
pincite resolves to within the targeted opinion, which may be at a
different page than the case's first-reported page.

C13 is always an INVOKE-time judgment. The BIB record captures all
opinions via `@case.opinions`; which opinion is cited depends on what
proposition is being supported and cannot be determined at bib-creation
time.

**C13a — Named Justice opinion:**

> Parker v. Randolph, 442 U.S. 62, 84 (1979) (Stevens, J., dissenting).

> Garcia v. San Antonio Metro. Transit Auth., 469 U.S. 528, 570 (1985)
> (5-4 decision) (Powell, J., dissenting).

The `(Lastname, J., opinion-type)` parenthetical directs the cite to
a specific authored opinion. This covers both the standard
majority/minority context and seriatim cases — cases where every
Justice wrote separately and no majority opinion exists. In seriatim
cases the syntax shifts to `(opinion of Lastname, J.)`, but this is a
rendering rule derived from the case-level absence of a majority
opinion, not a distinct opinion type. Seriatim is a property of the
case, not of the individual opinions within it; those opinions are
authored opinions like any other. The vote-count parenthetical
("5-4 decision") is separable from the opinion attribution — it is a
property of the case entry (`@case.vote_count`), not a locator.

**C13c — Per curiam and mem. as opinion-level nulls:**

A per curiam opinion is issued by the court as an institution with no
authoring Justice. The `(per curiam)` parenthetical is a property of
the `@opinion` node with `opinion_type = per_curiam`; the opinion node
exists but has no `author` field populated.

"Mem." is the limiting case: no opinion was written at all. A
memorandum disposition signals the absence of an opinion node — the
case was resolved without a written opinion and no `@opinion`-level
sub-citation target is available. The `(mem.)` parenthetical is the
citation marker of that absence. When a case has no opinion, prior
history nodes that do have opinions may be included to supply the
substantive content the mem. disposition cannot.

**C13d — In-chambers opinion:**

> Sacco v. Massachusetts, 1 Rapp 16 (1927) (Holmes, J., in chambers).
> Maryland v. King, 567 U.S. 1301 (2012) (Roberts, C.J., in chambers).

The same directed-to-opinion relation as C13a, targeting an `@opinion`
node with `opinion_type = in_chambers`. The access pathway has its own
preference ordering: U.S. Reports is preferred when the opinion appears
there; the Rapp compilation (*In Chambers Opinions by the Justices of
the Supreme Court of the United States*) is the fallback. The Rapp
form (`1 Rapp 16`) follows the standard volume-reporter-page structure
with the opinion attribution parenthetical appended in the same
position as C13a.

**Per curiam as weight-of-authority parenthetical vs. C12 edge
attribute — structural boundary.** The same information occupies
entirely different structural positions depending on what it describes:

> Wersba v. Seiler, 393 F.2d 937 (3d Cir. 1968) (per curiam).

> Wersba v. Seiler, 263 F. Supp. 838, 843 (E.D. Pa. 1967), aff'd
> per curiam, 393 F.2d 937 (3d Cir. 1968).

In the first citation `(per curiam)` is a weight-of-authority
parenthetical on the cited case — a property of the `@opinion` node.
In the second `aff'd per curiam` is a C12 edge attribute describing
the manner of the subsequent disposition, not a property of either
adjacent node. The structural test: if per curiam describes the opinion
of the case being cited it is a C13 parenthetical; if it describes how
a subsequent proceeding disposed of the cited case it is a C12
connector phrase qualifier.

---

### Cross-cutting observation — Named section as locator

Quoted section names within orders, judgments, and resolutions serve
as locators preceding paragraph pincites:

> Bámaca Velázquez v. Guatemala, Provisional Measures, Order of the
> Court, Inter-Am. Ct. H.R. (ser. E) No. 4, at 1, "Decides," ¶ 2
> (Sep. 5, 2001).

"Decides," "Having Seen," "Resolves," and "Considering" are named
structural sections within the document, appearing before the paragraph
pincite as a coarser-level locator — another instance of the S2c
ordered-pair structure. This is `scheme: named_section` in the
`Locator` struct, confirmed for Inter-American Court orders in R21.
Named-section locators survive into online citation forms where print
volume and page are dropped, confirming they are intrinsic document
locators rather than publication-specific ones.
(Note that paragraph numbering re-starts in each section, the named section is there to
resolve ambiguity between multiple "¶ 2"s)

---

### Cross-cutting observation — Three-level ordered locator set

> Labor-Management Relations Act, ch. 120, sec. 101, § 8(a)(3),
> 61 Stat. 136, 140–41 (1947).

This citation carries three simultaneous pincites operating at three
distinct levels:

- **sec. 101** — the amending act's own internal section structure;
  locator on the amending instrument itself
- **§ 8(a)(3)** — the provision being changed in the pre-existing
  enacted statute; locator on the amended instrument
- **140–41** — the page range in Statutes at Large where the relevant
  text appears; locator on the access record

S2c established that ordered locator pairs are a general requirement.
This example extends that to an ordered triple, with each locator
operating at a different level of the citation's structure: the
amending instrument, the amended instrument, and the access record.
The renderer must handle ordered sets of three `Locator` instances,
not just pairs, as a confirmed case.

---

## Confirmed `Locator` schemes

The following scheme values are confirmed across the relation banks:

| Scheme | Context |
|--------|---------|
| `page` | General; print page number |
| `section` | Code sections, CFR sections; `app.` is a string modifier within the value |
| `paragraph` | International court decisions, U.N. documents |
| `act_scene_line` | Dramatic works |
| `chapter_verse` | Religious texts |
| `line_number` | Poetry |
| `following_p` | Images in print publications |
| `timestamp` | Audio and video |
| `manuscript_at` | Archival manuscripts |
| `star_page` | Unreported cases in databases (`at *3`) |
| `part` | Reports with internal parts |
| `named_section` | Operative clauses in international orders and resolutions |

Multi-scheme simultaneous locators are confirmed in at least three
independent contexts: Bluebook rule-reference + page, report part +
page (R15.8, R13.4), and named section + paragraph (R21.5.5). The
renderer must handle ordered pairs of `Locator` instances at invocation
time as a general requirement, not a special case.

