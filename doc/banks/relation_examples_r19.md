# Inter-Work Relationship Examples: R19 Bank
## Working draft — R19.1 (Services)

Tracks citation patterns from R19 that involve a relationship between
two works, between a work and a containing structure, or between a
work and an access pathway. Cross-references to the R15–R18 bank are
noted where a pattern appears analogous, but each pattern is first
recorded on its own terms.

---

## Pattern S1 — Case reported in a service

> In re Smithfield Ests., Inc., [1985–1986 Transfer Binder] Bankr. L.
> Rep. (CCH) ¶ 70,707 (Bankr. D.R.I. Aug. 9, 1985).
>
> SEC v. Tex. Int'l Airlines, 29 Fed. R. Serv. 2d (West) 408
> (D.D.C. 1979).
>
> Kovacs v. Comm'r, 74 A.F.T.R.2d (RIA) 354 (6th Cir. 1994).

The case is the citation target. The service (volume + abbreviated
title + publisher parenthetical + paragraph or page) is the access
pathway locating the case. This is J1-type access infrastructure
(named repository + document identifier) in print form: the service
is not independently key-bearing; it is where the case lives.

Court and date appear in the same parenthetical per R10.4, confirming
that short-form logic for cases in services follows R10.9. The
underlying case's entry type governs the citation form; the service
is an access record on that primary entry.

---

## Pattern S2 — Looseleaf with prospective bound-form parallel

> Marietta Concrete Co., 3 Lab. Rel. Rep. (BL) (84 Lab. Arb. Rep.
> (BL)) 1158 (May 7, 1985).

The looseleaf service location is the current access record. The
bound-form parenthetical is a prospective parallel — where the same
material will eventually be findable once the looseleaf binder is
superseded. The single underlying proceeding is the citation target;
the two service records represent the same content at different
stages of the same reporter's publication lifecycle.

The bound-form parenthetical is not a derivation relation (no new
work is created), not a containment relation, and not a simple J1
code: it is a forward-pointing parallel access record on the same
primary entry. When a bound-form volume number is available, it is
included inside the parenthetical.

**Analogy to statute session-law/codification parallel.** The
structure — current-form citation + parenthetical anticipating a
different-vehicle location for the same content — is superficially
identical to citing a session law alongside its eventual codified
location. The semantic character of the relationship is similar:
same underlying legal material, two access records representing
different publication states. Whether the statute parallel is exact
awaits the R12 pass; this pattern is flagged as a candidate for
alignment.

---

## Pattern S3 — Print service with electronic parallel citation

> Dynda Thomas, Conflict Minerals – You Have More to Worry About than
> Just the SEC, 38 Chem. Reg. Rep. (BL) 186, 38 CRR 186 (BL)
> (Feb. 10, 2014).

The article is the single citation target carrying two access records
simultaneously: the print service location and the electronic
database location. Both are service citations (volume + abbreviated
title + publisher + page) rather than a URL or database code, making
this two J1-type records rather than a J1 + J2 pair. The electronic
form uses an abbreviated title (CRR) while the print form is spelled
out, but both point to the same content.

This confirms that the access record on a service entry must be a
list rather than a single slot — consistent with the multi-access
record requirement established in the R15–17 bank for print/database
parallels there.

---

## Pattern S2c — Report number as ordered locator pair on the access record

> Rhode Island Insurance Agents Agree Not to Rig Bids, [Jan.–June]
> Antitrust & Trade Reg. Rep. (BL) No. 967, at D-11 (June 5, 1980).
>
> Domination of Markets, AMA Report Finds Consumers Have Few Options,
> [Jan.–Feb.] Antitrust & Trade Reg. Rep. (BL) No. 96, at 88 (2008).

The report number ("No. 967," "No. 96") is an intermediate locator
between the volume and the pincite — it identifies the issue or
report within the volume, and the pincite then locates within that
report. Both are properties of the access record rather than of the
primary cited work.

Two locators operate simultaneously and in sequence: report number
(issue-level) then page or paragraph (item-level). This is a second
confirmed instance of the ordered locator pair pattern established
in the R15–17 bank (alongside the Bluebook's own rule-reference +
page pair and report part + page). The scheme combination here is
report-number + page. The report number is optional ("may be given
if it will assist the reader") but when present occupies a fixed
position in the ordered pair.

---

## Cross-cutting observation — First page as edge datum

The first-page convention — mandatory in @article, present in
piece-in-collection citations (Pattern G), and appearing in service
citations — has consistently been treated as a field on the piece
entry. But the first page is not an intrinsic property of the piece
as an abstract work. The same article reprinted in a different
journal, or the same piece collected in a different anthology, would
have a different first page.

The first page describes the piece's position within a specific host
container. By the same argument as S2c's report number, the first
page belongs on the edge between piece and host, not on the piece
node. It is the mandatory locator on the containment relation — the
minimum location datum that makes the piece findable within its
container prior to any pincite judgment. The pincite is then a
second locator on top of that, applied at cite time.

This reframes the ordered locator pair pattern consistently across
citation types:
- Service with report number: report-number (issue-level) then
  pincite (item-level).
- Journal article: first page (item-level, edge datum) then pincite
  (within-item, cite-time).
- Piece in collection: first page (piece-in-host position, edge
  datum) then pincite.

The pair structure is consistent across all three contexts; what
varies is which levels the two locators operate at. Corollary: any
containment edge that currently has no locator field is a candidate
for one, and any piece-level first-page field on a node is a
candidate for migration to the edge.

---

## Pattern S4 — Service short form and the detachable access record

> 5 In re Looney, [1987–1989 Transfer Binder] Bankr. L. Rep. (CCH)
> at 93,591.
>
> 6 Defs. of Wildlife, [1982] 12 Envtl. L. Rep. (Envtl. Law Inst.)
> at 20,212.
>
> 7 This was the approach taken in Looney. See [1987–1989 Transfer
> Binder] Bankr. L. Rep. (CCH) ¶ 72,447.

In J-type access infrastructure as established in the R15–R18 bank,
the access record is always subordinate to and inseparable from the
primary entry. But in service short forms, the service locator can
stand alone as a sufficient short-form reference: footnote 7 strips
parties entirely, leaving only the service locator, because the
prose already named the case. The access record is doing independent
referential work detached from the primary entry's identity.

This detachability distinguishes service access records from the
J-type infrastructure established elsewhere in the bank. The service
relation is not pure infrastructure — it has enough independent
citation identity to carry a reference when context permits the
primary entry to be suppressed.

---

## Cross-cutting observation — Hosted content type as edge attribute

R19's short-form guidance reveals an implicit type tag on the service
relation: if the underlying work is a case, use R10.9 short-form
logic; if a statute, use R12 logic; if an article, use R15/R16 logic.
The rendering rules for the service access record are not
self-contained — they are derived from the type of the thing being
hosted.

The service relation therefore carries the host's content type as a
necessary attribute at cite time, not merely as background context.
This is a second confirmed case of an edge carrying its own attribute
field, alongside W10's platform attribute on the emulation relation.

Open question: whether this content-type attribute is stored on the
edge itself or derived from the primary entry's type at render time.
The W10 platform attribute had no derivation path — neither the
emulated software nor the emulator encodes the platform. Here the
type is potentially derivable from the primary entry. But the
short-form behavior diverges sharply across types, and the renderer
must resolve it explicitly at cite time regardless of whether the
attribute is stored or derived.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| S1 — Case in service | access | case | service reporter | no (infrastructure) |
| S2 — Looseleaf + bound parallel | access (prospective) | proceeding | bound-form record | no (infrastructure) |
| S3 — Print + electronic parallel | access (simultaneous) | article | electronic service record | no (infrastructure) |
| S2c — Report number locator pair | access | primary work | — | — (edge attribute) |
| S4 — Detachable service short form | access | case (suppressed) | service locator | no (but independently referential) |

**S4 note — detachable access record.** Unlike J-type access
infrastructure throughout the R15–R18 bank, service access records
can carry a short-form citation without surfacing the primary entry's
identity at all. The service locator has sufficient independent
referential weight to stand alone in document context.

**Edge attribute note.** Two cross-cutting observations surface edge
attributes not specific to any single pattern: (1) first page on
containment edges is a locator property of the edge, not the piece
node; (2) hosted content type on the service relation drives
short-form logic and is a necessary edge attribute, whether stored
or derived.

**Open question — S2 / statute alignment.** The looseleaf-to-bound
prospective parallel in S2 and the session-law/codification parallel
anticipated in R12 share the same semantic structure: same underlying
legal material, two access records at different publication stages.
Whether they warrant the same edge type awaits the R12 pass.