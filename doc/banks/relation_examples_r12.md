# Inter-Work Relationship Examples: R12 Bank
## Working draft — R12.2 through R12.9 (Statutes)

Tracks citation patterns from R12 that involve a relationship between
two works or between two forms of the same law. Cross-references to
earlier banks are noted where a pattern appears analogous, but each
pattern is first recorded on its own terms.

R12's primary relational content is the codification relation between
session laws and codes, the amendment and repeal relations (confirmed
and extended from R11), and a new cross-type invalidation relation.
The source preference ordering rules in R12.2 and R12.3 are not
themselves relational but constrain how the access record list on a
statute entry is structured. Sections of R12 containing no inter-work
relations are not documented here.

---

## Pattern L1 — Codification as bidirectional session law ↔ code relation

The codification relation connects the historical enactment of a
statute (the session law) to its current operative form (the code).
Which end is the citation primary determines the rendering form of the
relation, but the underlying edge is the same in all cases.

**L1a — Session law primary, forward pointer to code**

> Tax Reduction Act of 1975, Pub. L. No. 94-12, 89 Stat. 26 (codified
> as amended in scattered sections of 26 U.S.C.).

> Two years later, Congress passed the Voting Rights Act of 1965,
> Pub. L. No. 89-110, 79 Stat. 445 (codified as amended at
> 42 U.S.C. §§ 1971, 1973 to 1973bb-1).

The session law is the citation target because the historical fact of
enactment is what is being supported. The code location is a
parenthetical pointing forward to where the current operative text
lives. The "codified as amended at" form acknowledges that the
codified text may reflect subsequent amendments not present in the
session law.

**L1b — Session law primary, "current version at" pointer**

> Clayton Act, ch. 323, § 7, 38 Stat. 730, 731–32 (1914) (current
> version at 15 U.S.C. § 18).

Structurally identical to L1a but the parenthetical phrase makes
explicit that the code location is the current version, not merely a
codified location. Used when the session law is obsolete rather than
merely historical.

**L1c — Session law primary, prospective pointer**

> The Sarbanes-Oxley Act of 2002 increased criminal penalties for
> mail and wire fraud. See Pub. L. No. 107-204, § 903(a)–(b),
> 2002 U.S.C.C.A.N. (116 Stat.) 745, 805 (to be codified at
> 18 U.S.C. §§ 1341, 1343).

The code location does not yet exist at time of citation. This is the
statute-level analogue of S2's prospective bound-form parallel from
R19: a forward-pointing access record anticipating a future
publication state.

**L1 reverse — "originally enacted as" / "original version at"**

> 28 U.S.C. § 1652 (originally enacted as Act of June 25, 1948,
> ch. 646, § 1652, 62 Stat. 869, 944).

> Clayton Act § 7, 15 U.S.C. § 18 (original version at ch. 323,
> § 7, 38 Stat. 730, 731–32 (1914)).

The code provision is primary; the originating session law is
secondary. "Originally enacted as" and "original version at" are
reverse-direction forms of the L1a and L1b forward pointers. The
same edge, traversed from code to session law.

**Notes.** L1a, L1b, and L1c are rendering variants of the same
relation, distinguished by the temporal status of the code end:
L1a (code exists and is current), L1b (code exists but session law
text is now obsolete), L1c (code location anticipated but not yet
published). The parenthetical phrase is the rendering marker of which
variant applies.

The L1 codification relation is structurally unlike any prior pattern
in the banks. The session law and the code are neither the same text
nor genuinely different works — they are two authoritative forms of
the same law at different points in its publication lifecycle, and the
code form may reflect amendments that postdate the session law. The
edge therefore carries temporal and textual-authority attributes that
no prior pattern has required.

L1 is bidirectionally traversable. The connector phrase changes
participial form to signal direction ("codified as amended at" →
"originally enacted as") but the underlying edge type is the same.
The schema should represent a single directed edge traversable from
either end rather than paired forward/reverse relation types.

The forward pointer across all L1 variants is a context-dependent BIB
judgment (R12.4(f)): it may be omitted "if the statute is not being
cited for its present application." When the session law is cited for
the historical fact of enactment, the forward pointer is optional
elaboration. The L1 edge is always present as a fact about the statute
when codification exists, but whether to surface it is an INVOKE
judgment driven by why the statute is being cited.

---

## Observation — Section number divergence as L1 edge attribute

> Labor Management Relations (Taft-Hartley) Act § 301(a),
> 29 U.S.C. § 185(a).

The session law section number (§ 301(a)) and the code section number
(§ 185(a)) differ. Both appear in the same citation, identifying the
same operative provision at the two ends of the L1 codification edge.

The codification edge must carry independent locator values at each
end: the session law section number and the code section number are
frequently different. A model that carries only one locator value and
assumes it applies to both ends of the L1 edge cannot express this
citation correctly.

This is structurally parallel to the provision locator observation in
R11: the edge anchors at the provision level, not the document level,
and the anchor locator at each end is an independent datum on the
edge. The revision applies to all L1 variants (L1a, L1b, L1c, and
L1 reverse).

---

## Pattern L2 — Amendment relation crossing source types

> 31 U.S.C. § 3724 (1988), amended by, Act of Dec. 7, 1989,
> 31 U.S.C.S. § 3724 (Law. Co-op. Supp. 1990).

The primary citation is to the code (1988 edition). The amending act
is cited in a hybrid form: identified as a session-law event with its
current location given in an unofficial code supplement. The "amended
by" connector joins a code citation to a citation spanning both
session law and unofficial code — two levels of the source preference
hierarchy simultaneously.

This is the statute-level analogue of N2b (constitutional amendment,
full citation form) from R11, extended in two ways: (1) the connector
crosses source types rather than connecting two provisions of the same
document; (2) the amending act's citation is itself a composite
locating record. The "amended by" connector phrase is the same typed
edge vocabulary item as in N2; the schema must accommodate source-type
divergence between the primary and secondary ends of the edge without
changing the edge type.

The rule 12.7.3 trigger — current version determinable only by
reference to multiple sources — mandates the full-citation form here,
unlike the BIB-judgment alternative structure of N1b/N2b in R11.

---

## Observation — Three-level ordered locator set as L2 edge attribute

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

The first two locators anchor the L2 amendment edge at the provision
level on each end. The third belongs to neither instrument but to the
session laws volume as access pathway.

This surfaces an unresolved placement question: if the amending
instrument owns a section locator schema and the access record (Stat.)
owns a page locator schema, § 8(a)(3) — the amended provision's
locator — has no clean home in either. It is a locator on the far end
of the L2 amendment edge, identifying what is being changed in the
prior instrument. Whether it lives on the edge itself, on a sub-entry
for the amended provision, or as a third locator slot specific to
amendment citations is an open design question. Flagged as a use case
the redesigned model must eventually make work.

The typographic distinction (sec. vs. §) is the citation's only
marker that two locators belong to different instruments — a rendering
rule that carries genuine structural information about which locator
belongs to which end of the edge.

---

## Pattern L3 — Statute reprinted in code appendix (R12.3)

**L3a — Statute integrated into code numbering**

> 50 U.S.C. app. § 5.

The statute appears in a code appendix and is numbered and printed as
if it were part of the code. The `app.` designation is a locator
modifier on a standard code citation; no secondary entry is needed.
This is a locator scheme variant, not a relation.

**L3b — Statute not integrated; session law primary with appendix
pointer**

> Act of Aug. 31, 1970, ch. 842, 1970 Mass. Acts 732, reprinted in
> Mass. Gen. Laws Ann. ch. 40 app. at 180 (West 1985).

The session law is the citation target and primary entry. The code
appendix location is given via a "reprinted in" connector. Both ends
have full independent citable identity.

This is Pattern H (reprinted piece, R15–17 bank) applied to statutory
materials. The distinction from L1 is that L1 connects a session law
to its codified operative form — the code provision is derived from
the session law and is subject to amendment. L3b connects a session
law to a verbatim reprint — the appendix text is the session law text
exactly, not a potentially amended codification. The "reprinted in"
connector is what signals this distinction; "codified as amended at"
in L1 would misrepresent the L3b relationship.

L3b is the first confirmed instance in the R12 bank where a code
publication is the secondary key-bearing entry in a directed relation
rather than the primary citation target.

---

## Pattern L5 — Invalidation as cross-type statute-to-case directed
relation (R12.7.1)

> Religious Freedom Restoration Act (RFRA) of 1993, Pub. L. No.
> 103-141, 1993 U.S.C.C.A.N. (107 Stat.) 1488, invalidated by,
> City of Boerne v. Flores, 521 U.S. 507 (1997).

The statute is the primary citation target. The invalidating case is
cited in full as a secondary entry with its own bib key. The
"invalidated by" connector is a typed edge marker between them.

This is the mirror image of C16 (superseded by non-case) from the
R10 bank. C16 ran from a case to a statute or constitutional
amendment that legislatively overrode it; L5 runs from a statute to
a case that judicially voided it. Both are cross-type directed edges;
the entry types at each end are simply reversed. The "invalidated by"
connector is a new typed vocabulary item alongside "superseded by
statute" and "superseded by constitutional amendment" from C16.

C16 carried an optional "as recognized in" witness case; L5 has no
equivalent. The invalidating case is itself the terminal authority.

---

## Observation — N1/N2 confirmed for statutes with source-type variants
(R12.7.2–12.7.3)

The N1/N2 repeal and amendment patterns from R11 are confirmed for
statutes across all three disclosure forms, with refinements.

**Repeal parenthetical — confirmed:**

> Law of June 1, 1895, ch. 4322, § 23, 1895 Fla. Laws ch. 3, 20–21
> (repealed 1969).

N1a confirmed for statutes in identical form to R11.

**Repeal, full citation — session law to session law:**

> Act of Jan. 24, 1923, ch. 42, 42 Stat. 1174, 1208, repealed by,
> Budget and Accounting Procedures Act of 1950, ch. 946, § 301(97),
> 64 Stat. 832, 844.

Both ends of the edge are session law citations. The N1b pattern
(constitution → constitution) is confirmed here at the session law
tier (session law → session law). The three-level locator structure
from the L2 observation appears at the secondary end: section number
(§ 301(97)) and page (844) are simultaneous locators on the repealing
instrument.

**Amendment, full citation — code to code:**

> 33 U.S.C. § 1232 (1982), amended by, 33 U.S.C. § 1232(f)
> (Supp. I 1983).

Both ends of the edge are code citations at different dates. The
amendment adds a new subsection designation (§ 1232(f)) that did not
exist in the primary — the amendment both modified the existing text
and added a new enumerated subsection. The locator at the secondary
end of the amendment edge can therefore differ from the locator at
the primary end even within the same code section.

**Amendment reverse — "amending":**

> 33 U.S.C. § 1232(f) (Supp. I 1983) (amending 33 U.S.C. § 1232
> (1982)).

N2b traversed in reverse. The current code provision is primary; the
prior version it amended is secondary. "Amending" is the
reverse-direction form of "amended by" — the same typed edge
vocabulary item, direction-flagged by the participial form.

**Notes.** N1 and N2 edges are bidirectionally traversable, the same
as L1. The connector phrase changes participial form to signal
direction but the underlying edge type is the same. Independent
locator fields at each end are required in all cases — the amendment
edge locator divergence applies not only across source types
(Taft-Hartley) but within the same code tier when the amendment adds
new enumerated subdivisions.

The three disclosure forms (parenthetical year, full "amended by"
citation, "current version at" forward pointer) are BIB-judgment
alternatives of equal standing for statutes — equivalent to the
N1a/N2a and N1b/N2b alternatives in R11. The rule 12.7.3 full-citation
trigger (current version only determinable by reference to multiple
sources) mandates the full-citation form in specific circumstances,
narrowing the BIB judgment to a rule-driven condition.

---

## Observation — "Corresponds to" as approximate historical lineage
(R12.7.4)

> 28 U.S.C. § 1652 (corresponds to the Judiciary Act of 1789, ch. 20,
> § 34, 1 Stat. 73, 92).

"Corresponds to" is semantically distinct from "originally enacted
as." The provision descends from the 1789 act through a 1948
recodification that reorganized and renumbered the entire federal
code. The 1948 act is the direct enacting session law; the 1789 act
is the historical antecedent from which the provision's substance
derives. "Corresponds to" acknowledges approximate lineage across a
reorganization boundary rather than asserting direct derivation.

This is a weaker and semantically distinct connector from "originally
enacted as": the latter asserts an unbroken derivation chain; the
former asserts historical substantive continuity across a
recodification that may have altered text, structure, or both. Both
connectors occupy the reverse-L1 citation position but encode
different claims about the nature of the historical relationship.
This is a specific instance of the open connector-string relation tracked
in `Schema_ToDo.md`: a `BaseRelation` subtype with bibliographer-supplied
`connector: string`, of which "corresponds to" is the conventional phrase
for approximate historical lineage across a recodification boundary.

---

## Observation — Amendment disclosure as document-level vs.
provision-level datum (R12.9.4)

> Unif. Prob. Code § 2-706 (amended 2020), 8 pt. 1 U.L.A. 291 (2013).

> Model Bus. Corp. Act § 2(f) (1969) (A.B.A., amended 1973).

For statutes, the N2 amendment edge anchors at the provision level:
the cited provision was amended, and the disclosure identifies what
changed at that provision.

For model codes and uniform acts, the amendment disclosure anchors at
the document level: the entire instrument's last-amendment date is a
mandatory datum on every citation regardless of whether the cited
section was touched. The rule's instruction to give "the year of the
last amendment, even when citing a portion not amended at that time"
makes this explicit. The parenthetical year is not a degraded
alternative to the full "amended by" citation — it is the correct
form when the amendment is not attributable to the specific cited
provision, because a full "amended by" citation would misrepresent the
relationship by implying the cited provision was the amendment's
target.

The relation is the same edge type — subsequent amendment history —
but the anchor level differs. At the provision level the amendment is
a fact about the cited text. At the document level it is a fact about
the cited edition. The omission permission is therefore not a
relaxation of the N2 disclosure requirement — it is a recognition
that document-level and provision-level amendment disclosures are
different claims.

---

## Observation — L1c prospective pointer across the full source
hierarchy (R12.6)

R12.6 extends L1c across every tier of the source preference ordering.
The prospective pointer is not specific to codification — it applies
wherever the statute's canonical location is anticipated but not yet
published:

**Tier 1 — In U.S.C.C.A.N., Stat. location anticipated:**

> Act of July 19, 1985, Pub. L. No. 99-68, 1985 U.S.C.C.A.N.
> (99 Stat.) 166.

U.S.C.C.A.N. is the current access record. The parenthetical Stat.
volume number is a forward pointer to where the statute will appear
in Statutes at Large — the same prospective structure as L1c but
pointing to the next tier down rather than up to the code.

**Tier 2 — In U.S.C.C.A.N., code location also anticipated:**

> Act of July 9, 1985, Pub. L. No. 99-61, § 110, 1985 U.S.C.C.A.N.
> (99 Stat.) 113, 115 (to be codified at 31 U.S.C. § 5112).

Two simultaneous prospective pointers: Stat. volume parenthetical
pointing forward to session law publication, and "to be codified at"
pointing forward to eventual codification. Both ends of the L1 edge
are anticipated; U.S.C.C.A.N. is the only current access record.

**Tier 3 — In a service, session law and code locations anticipated:**

> Presidential and Executive Office Accountability Act of 1996,
> Pub. L. No. 104-331, [1 Lab. Rel.] Lab. L. Rep. (CCH) ¶ 660 (1997).

A service is the current access record — S1-type from the R19 bank.
Future session law and code locations may be given parenthetically
per R12.8 while canonical publication is pending.

**Tier 4 — No published source at all:**

> Alabama Corporate Income Tax Reform Act, No. 85-515 (May 8, 1985).

The statute has no published access record of any kind. The citation
carries only identifying datums intrinsic to the statute itself —
name, number, enactment date — plus a future location parenthetical
if known. This is the floor of what constitutes a citable statute,
and confirms that a statute's identity is entirely separable from any
access record attached to it.

---

## Observation — Source preference ordering as access record attribute
(R12.2)

The preference hierarchy for statute citations — official code >
unofficial code > session laws > privately published session laws >
commercial database > looseleaf > internet source > newspaper — is a
property of the access record list for a given statute entry, parallel
to the T1 preference ordering for case reporter citations in C5.

The critical difference from C5 is that statute preference ordering
affects which text is authoritative, not merely which publication is
preferred. Case parallel citations always present the same text; the
T1 ordering is purely a question of source reliability. For statutes,
the session law form and the code form may contain materially
different language when the relevant title has not been enacted into
positive law. In that situation the preference ordering collapses from
an access record selection rule into a textual authority
determination.

This means the codification relation cannot be modeled as a simple
parallel citation between two access records of the same content.
When the title has not been enacted into positive law, the session law
and the code must be flagged as potentially non-identical, and the
authority priority must be expressible as an attribute on the edge.

---

## Observation — Exclusion notation as negative currentness bound
(R12.5)

> 18 U.S.C.A. § 1956 (West, Westlaw through Pub. L. No. 113-93
> (excluding Pub. L. No. 113-79)).

The currentness subfield on a database access record can carry a
negative bound alongside the positive one: the database reflects
legislation through Pub. L. No. 113-93 except for one specific public
law that is absent. A database may have an irregular coverage gap
within its stated range, and the citation must express that gap when
legally material. A simple upper-bound date or public law number is
insufficient when the coverage has known holes. Whether the exclusion
is a structured subfield (positive bound + list of exclusions) or a
freeform string is a design question, but the datum must be
representable.

---

## Observation — U.L.A. as `@PublishedIn` for uniform acts (R12.9.4)

> Unif. Adoption Act § 10, 9 U.L.A. 45 (1988).

When a uniform act is cited to the Uniform Laws Annotated, the U.L.A.
is the publication venue, not an access record. The uniform act is the
piece; the U.L.A. compilation is the host; volume (9) and first page (45)
are edge-level data on a `@PublishedIn` relation. Removing the U.L.A.
reference leaves the citation incomplete — it is constitutive of standard
Bluebook form, not supplementary to it. The earlier characterization of
this as an "access record" was incorrect; it is structurally and
semantically identical to a case in a reporter or an article in a journal.

---

## Observation — Uniform act vs. enacted state law as distinct citation
targets (R12.9.4)

> U.C.C. § 2-314 (A.L.I. & Unif. L. Comm'n 1977).
> Okla. Stat. tit. 12A, § 2-314 (2004).

The rule explicitly distinguishes citing "a uniform act itself" from
citing it "as the law of a particular state." Both citations can point
to the same substantive provision, but they are different citation
targets with different entry types: the uniform act as model
(`@modelcode`) and the enacted state code (`@statute`). The state
enactment may differ from the model text, and the authority asserted
by each citation is different in kind. The L1 codification relation
runs between the model act and each state enactment; those state
enactments are independent entries rather than access records on the
model code entry.

---

## Observation — Reporter volume as J-type access record for rules
(R12.9.3)

> Sup. Ct. R. 8, 306 U.S. 690 (1939) (repealed 1954).

A repealed rule is located by its appearance in a reporter volume —
306 U.S. 690 is where the rule text was published, not a case
citation. This is C5-type reporter access infrastructure applied to a
non-case entry. The N1a repeal parenthetical is confirmed for rules.
No new relation type.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| L1a — Codification, forward pointer | session law → code | session law | code location | yes (same law; potentially non-identical text) |
| L1b — Codification, "current version at" | session law → code | session law (obsolete) | current code location | yes (same law; operative text) |
| L1c — Codification, prospective | session law → anticipated code | session law | future code location | yes (anticipated; not yet published) |
| L1 reverse — "originally enacted as" / "original version at" | code → session law | code provision | originating session law | yes (keyed; reverse L1) |
| L2 — Amendment crossing source types | code → amending act | code citation | session law + unofficial code | yes (keyed; composite locating record) |
| L3a — Statute integrated into appendix | — | code (with app. locator) | — | n/a (locator variant only) |
| L3b — Statute reprinted in appendix | session law → appendix host | session law | code appendix | yes (keyed; verbatim reprint, not codification) |
| L5 — Invalidation | statute → case | statute | invalidating case | yes (keyed; cross-type) |
| N1 repeal — parenthetical (confirmed for statutes) | status flag | statute | — | yes (suppressed; year only) |
| N1 repeal — full citation, session law to session law | directed | primary session law | repealing session law | yes (keyed; same source type) |
| N2 amendment — full citation, code to code | directed | prior code version | amending code version | yes (keyed; same source type) |
| N2 amendment reverse — "amending" | directed | current version | amended prior version | yes (keyed; reverse N2b) |
| "Corresponds to" — approximate lineage | code → historical antecedent | code provision | historical antecedent across recodification | yes (keyed; approximate lineage) |

**L1 note — two-form authority, not two-publication access.** The
codification relation is not a parallel citation between two access
paths to the same text. Session law and code may contain materially
different language when the relevant title has not been enacted into
positive law. The edge must carry a textual-authority attribute, not
just a preference-ordering position.

**L1/N2 bidirectionality note.** Both edges are bidirectionally
traversable. The connector phrase changes participial form to signal
direction but the underlying edge type is the same. The schema should
represent single directed edges traversable from either end.

**L2 three-locator note.** The sec./§/page triple in amending session
law citations is an unresolved placement problem: the amended
provision's section locator belongs to neither the amending instrument
nor the access record but to the far end of the L2 edge. Open design
question.

**L3b note — "reprinted in" vs. "codified as amended at."** The
connector phrase distinguishes verbatim reprint (L3b) from derived
codification (L1). An L3b edge carries no textual-authority
qualification; an L1 edge does.

**L5 note — C16 mirror.** L5 and C16 are the same cross-type voiding
relation traversed in opposite directions. C16: case → statute/
amendment. L5: statute → case. Neither carries a witness citation.

**Amendment disclosure level note.** For statutes, the N2 amendment
edge anchors at the provision level. For model codes and uniform acts,
it anchors at the document level — the last-amendment date is
mandatory regardless of whether the cited section was touched. The
parenthetical-only form is not a degraded alternative for model codes
but the correct form when the amendment is not attributable to the
specific cited provision.

**"Corresponds to" note.** Semantically weaker than "originally
enacted as" — approximate historical lineage across a recodification
boundary, not direct derivation. This is a specific instance of the open connector-string relation
tracked in `Schema_ToDo.md`.