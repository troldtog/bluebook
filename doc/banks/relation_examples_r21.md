# Inter-Work Relationship Examples: R21 Bank
## Working draft — R21.4 through R21.16

Tracks citation patterns from R21 that involve a relationship between
two works, between a work and a containing structure, or between a
work and an access pathway. Cross-references to earlier banks are
noted where a pattern appears analogous, but each pattern is first
recorded on its own terms.

R21 introduces no genuinely new relation types. Its primary value for
the bank is confirming that patterns established in R10–R20 extend to
international law sources, and surfacing structural observations about
access records, locators, and the boundary between subdivision and
independent entry. These are recorded here; sections of R21 reviewed
and found to contain only rendering rules or institutional naming
conventions are not documented.

---

## Confirmations of existing patterns

### C5 — Reporter access infrastructure confirmed for international courts

The standard I.C.J. citation form (volume + reporter + page/case
number + court/date parenthetical) is C5-type reporter access
infrastructure applied to international courts. No structural
difference from domestic case reporters; the pattern extends without
modification. Confirmed also for GATT B.I.S.D., ITLOS Rep., and
international arbitral reporters.

### C6 / ECLI — Persistent identifier confirmed for international courts

The ECLI system (post-2011 EU Court citations), Inter-American Court
series numbers (e.g., Inter-Am. Ct. H.R. (ser. C) No. 147), WTO
document symbols (WT/DS152/R), and U.N./IMF/IAEA document symbols
are all persistent identifiers intrinsic to the document, independent
of any publication vehicle. Structurally identical to C6 (public
domain citation) from the R10 bank. The `org_doc_symbol` cross-cutting
field handles all of these; `org_sales_number` handles U.N. and IGO
sales publication identifiers as a parallel independent identifier on
the same entry.

### C13 — Opinion-level sub-citation confirmed for international courts

> Military and Paramilitary Activities in and Against Nicaragua
> (Nicar. v. U.S.), Judgment, 1986 I.C.J. 14, ¶ 3 (June 27)
> (separate opinion by Ago, J.).

> Prosecutor v. Katanga, ICC-01/04-01/07-3436-AnxI, Minority Opinion
> of Judge Wyngaert, ¶ 320 (Mar. 7, 2014).

C13a (named-judge opinion parenthetical) confirmed for I.C.J. separate
opinions and ICC minority opinions. The first page of the judgment
plus pincite for the specific opinion is the same ordered locator pair
as in domestic cases. The short-form instruction — omit first page
when short citing — is consistent with first-page-as-edge-datum: in
short form the edge is established, so the first page is suppressed.

### Parties separator as `proceeding_type` — confirmed for international courts

The v. / slash distinction (R21.5.1(b)) maps directly onto the
existing `Parties.proceeding_type` enum: `adversarial` renders "v."
(unilateral application); `special_agreement` renders "/" (joint
submission). Advisory opinions with no parties listed map to
`advisory`. All three enum values confirmed for international courts
without modification.

### "Reprinted in" — seventh and eighth confirmed contexts

**Seventh context (R21.7.8):**

> Report of the International Law Commission to the General Assembly,
> 19 U.N. GAOR Supp. No. 9, at 1, U.N. Doc. A/5509 (1963),
> reprinted in [1963] 2 Y.B. Int'l L. Comm'n 187,
> U.N. Doc. A/CN.4/SER.A/1963/Add.1.

The original U.N. document is the authoritative primary; the yearbook
is the verbatim reprint host. Both ends independently identified with
their own document symbols. Rule text confirms direction: "should be
cited to the original source."

**Eighth context (R21.13, R21.15):**

> International Atomic Energy Agency [IAEA], Assembly Res. A15-7
> (1964) (no longer in force), in Assembly Resolutions in Force,
> at I-21, ICAO Doc. 9509 (1986).

The resolution is the primary citation target, independently
identified by resolution number and date. The compilation host is
independently identified with its own ICAO document symbol. Both ends
key-bearing; "in" connector; independent locators at each end.
Pattern H: the resolution has prior independent citation identity
asserted alongside its position in the host compilation. The same
structure confirmed for ITU Staff Regulations cited "in" their
compilation host.

Across all eight confirmed contexts: authoritative primary, keyed
verbatim host, independent locators at each end. The connector is
entry-type-agnostic and stable.

### Pattern I — Annex as named subdivision

**U.N. resolutions (R21.7.2):**

> G.A. Res. 47/135, annex, Declaration on the Rights of Persons
> Belonging to National or Ethnic, Religious and Linguistic Minorities
> (Dec. 18, 1992).

The annex has its own title but no independent citation identity
outside the host resolution. "Annex" is a type-label locator in the
same functional position as "Foreword" or "Preface" in Pattern I.
Confirmed extension to U.N. resolution annexes and U.N. conference
report annexes.

**Treaty protocols (R21.4.1, R21.4.3):**

> Declaration on the Neutrality of Laos, Protocol, July 23, 1962,
> 14 U.S.T. 1104, 456 U.N.T.S. 301.

Supplementary protocols and appended documents cited as subdivisions
of the host treaty. The appended document has a name and type label
but its identity is completed by the host treaty.

### Access record priority hierarchies — confirmed for treaty and international sources

R21.4.5 establishes the most elaborate priority ordering yet confirmed
in the bank. Three tiers for U.S.-party agreements (domestic official
→ international organization → unofficial); two tiers for non-U.S.-
party agreements (international organization → signatory official →
unofficial). The fallback chain bottoms out at books, periodicals, or
online sources per R15, R16, R18. The same hierarchical structure
confirmed for civil law cases (R20.3.2(b)), EU court citations
(R21.5.2), ECHR citations (R21.5.3), and WTO materials (R21.11).

### S1/S2 — Service access records confirmed for EU court parallel citations

> Case 148/78, Pubblico Ministero v. Ratti, 1979 E.C.R. 1629,
> 1 C.M.L.R. 96 (1980).

> Case 48/69, Imperial Chem. Indus. v. Comm'n, 18 E.C.R. 619,
> [1971–1973 Transfer Binder] Common Mkt. Rep. (CCH) ¶ 8161 (1972).

C.M.L.R. and Common Mkt. Rep. parallel citations are S1/S3-type
service access records. Transfer-binder designation is S2-type. No
structural difference from domestic service citations in R19.

### `@courtfiling` confirmed for international proceedings

WTO panel communications (Preliminary Ruling, Request for
Consultations, Request for Establishment of a Panel) and member
Written Submissions are procedural documents filed within a dispute
proceeding, in the same structural position as `@courtfiling` in the
domestic context. The dispute number (WT/DS267, WT/DS276) is the
parent proceeding; each document is a filing within it. The stripped
`case_key` relation is confirmed as genuinely needed in the
international context. The same structure applies to I.C.J. separately
published pleadings (R21.5.1(f)).

---

## Structural observations

### Separately published pleadings — two-date structure (R21.5.1(f))

> Memorial of United Kingdom, Corfu Channel (U.K. v. Alb.),
> 1949 I.C.J. Pleadings 19 (Sep. 30, 1947).

The pleading carries two independently meaningful dates: the filing
date (Sep. 30, 1947) and the Pleadings volume publication date (1949).
The event date is a property of the primary entry; the publication
date is a property of the access record. Third confirmed instance of
this structure across R10 (C9), R14 (Fed. Reg. adjudication notices),
and R21 (I.C.J. pleadings). Consolidated in schema observations
document.

### Application number as mandatory identifier (R21.5.3, R21.5.4)

Application numbers (`App. No. 60561/14`, `App. No. 7245/32`) are
mandatory when no reporter citation exists, in the same structural
position as the domestic docket number established in R10.8.1(a).
Confirmed for ECHR, European Commission on Human Rights, and
Inter-American Commission citations.

### Independently-keyed annex — between Pattern I and Pattern H (R21.11(d))

> Understanding on Rules and Procedures Governing the Settlement of
> Disputes art. 1, Apr. 15, 1994, Marrakesh Agreement Establishing
> the World Trade Organization, Annex 2, 1869 U.N.T.S. 401
> [hereinafter DSU].

The DSU has sufficient independent identity to hold its own key and
be cited in short form (`DSU art. 3.7`), but its full citation
requires the host treaty name and annex designation. This is between
Pattern I (identity completed by host) and Pattern H (both ends
independently key-bearing): the contained document is independently
key-bearing, but the containment relation must appear in the full
citation form. The annex number ("Annex 2") is a locator on the
containment edge, but here the contained document is a treaty-level
instrument rather than a named functional section.

### EC Treaty renumbering — codification-type forward pointer across treaty versions (R21.9(c))

> EC Treaty art. 49 (as in effect 2005) (now TFEU art. 56).

> EC Treaty art. 53 (as in effect 1994) (repealed by the Treaty
> of Amsterdam).

The "(now TFEU art. 56)" parenthetical is a forward pointer from a
historical provision to its current location under a renumbered
article in a successor instrument — structurally analogous to the L1
codification relation from R12 where session law and code provisions
carry different section numbers. The provision's article number
changes between instruments even when substantive content survives;
independent locator values at each end of the forward pointer are
required.

The "(repealed by the Treaty of Amsterdam)" form is N1b — full
citation of the repealing instrument embedded as a parenthetical. The
repealing instrument is named but holds no secondary bib key in this
rendering; K3-mode acknowledgment of the N1 relation.

### Named section as locator within orders and judgments (R21.5.5)

> Bámaca Velázquez v. Guatemala, Provisional Measures, Order of the
> Court, Inter-Am. Ct. H.R. (ser. E) No. 4, at 1, "Decides," ¶ 2
> (Sep. 5, 2001).

Quoted section names ("Decides," "Having Seen," "Resolves,"
"Considering") appear as locators within orders and judgments,
preceding paragraph pincites. First concrete confirmation of the
`Locator` type's `scheme: named_section` in practice. The named
section is a property of the document itself; it survives into the
online citation form where the print volume and page are dropped.

### Open question — access record holding a bib key (R21.4.5(c))

When the treaty source fallback chain reaches books, periodicals, or
online sources, the access record for a treaty entry becomes a pointer
to a full bib entry of another type. All prior access records were
strings or structured identifier fields. Whether the redesigned access
record model needs a key-bearing slot for this case is held open
pending the full pattern analysis at redesign stage.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| C5 (confirmed) — Reporter access for int'l courts | access | case | reporter | no (infrastructure) |
| C6 (confirmed) — ECLI / doc symbol as persistent id | intrinsic locator | case/document | — | n/a |
| C13 (confirmed) — Separate/minority opinion | intra-case directed | specific opinion | — | n/a (embedded) |
| "Reprinted in" (7th) — U.N. doc in yearbook | directed reprint | U.N. document | yearbook | yes (keyed; verbatim host) |
| "Reprinted in" (8th) — IGO resolution in compilation | directed reprint | resolution | compilation host | yes (keyed; verbatim host) |
| Pattern I (confirmed) — Annex as named subdivision | containment | annex | host resolution/treaty | yes (effectively keyed) |
| DSU-type — independently keyed annex | containment + independent identity | annex instrument | host treaty | yes (keyed; between I and H) |
| Pleading-to-case relation | filing relation | pleading | parent case | yes (keyed; stripped field) |
| EC Treaty renumbering — forward pointer across versions | version/codification | historical provision | successor instrument provision | yes (keyed; cross-instrument) |

**Priority ordering note.** R21.4.5 has the most elaborate access
record priority hierarchy confirmed in the bank. The fallback to
R15/R16/R18 entry types at the bottom of the chain is the first
confirmed case where an access record may point to a full bib entry
of another type rather than a string or identifier. Implementation
deferred.

**Two-date note.** The pleading filing-date / volume publication-date
split is the third confirmed instance of this structure across R10
(C9), R14 (Fed. Reg. adjudication notices), and R21 (I.C.J.
pleadings). Consolidated in the schema observations document.

**"Reprinted in" convergence note.** Eight confirmed contexts across
R15, R12, R13, R14, and R21 use the same connector with identical
structural character. The connector is entry-type-agnostic and stable
across all confirmed uses.