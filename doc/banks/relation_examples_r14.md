# Inter-Work Relationship Examples: R14 Bank
## Working draft — R14.2 through R14.5 (Administrative and Executive Materials)

Tracks citation patterns from R14 that involve a relationship between
two works, between two forms of the same regulatory or administrative
instrument, or between an instrument and an access pathway.
Cross-references to earlier banks are noted where a pattern appears
analogous, but each pattern is first recorded on its own terms.

R14 is largely a domain extension of patterns already established in
R10, R12, and R13: the codification relation (L1/L1c) reappears
between the Federal Register and the Code of Federal Regulations; the
source preference ordering and temporal collapse rules from R10 and R12
apply to administrative adjudications; the J-type access infrastructure
taxonomy is confirmed across all administrative citation forms. New
structural content is identified specifically where it arises. Sections
containing no inter-work relations are not documented here.

---

## R14.2(a) — Final Rules and Regulations

### Pattern R1 — Regulatory codification as Fed. Reg. → CFR relation

The Federal Register (Fed. Reg.) publishes rules and regulations before
they are entered into the Code of Federal Regulations (C.F.R.). The
two publications stand in the same relation as session laws and the
U.S. Code: the Fed. Reg. is the publication-of-record for the
regulatory act as enacted; the C.F.R. is the periodically revised
codified form. The CFR is the preferred citation target whenever
available.

**R1a — CFR as primary (codified form available)**

> 47 C.F.R. § 73.609 (2024).
> 14 C.F.R. § 43 app. B(a)(3) (2024).

The CFR is the citation target. No Fed. Reg. citation appears. The
regulation's existence in the C.F.R. implies that it has passed
through the Federal Register; that prior publication is not
acknowledged and requires no secondary entry. This is the regulatory
analogue of citing the U.S.C. directly without a session law pointer —
the codified form is sufficient when the historical regulatory act is
not what is being cited.

The `app.` locator modifier (14 C.F.R. § 43 app. B(a)(3)) is the
same locator scheme variant as the statutory appendix in L3a — a
positional modifier within the codified title, not a relation.

**R1b — Fed. Reg. as primary with prospective CFR pointer**

> Importation of Fruits and Vegetables, 60 Fed. Reg. 50379, 50381
> (Sep. 29, 1995) (to be codified at 7 C.F.R. pts. 300, 319).
>
> Federal Acquisition Regulations for National Aeronautics and Space
> Administration, 55 Fed. Reg. 52782 (Dec. 21, 1990) (to be
> codified at 48 C.F.R. pt. 1).

The Fed. Reg. citation is the primary because the CFR location does
not yet exist at time of citation. The "(to be codified at)"
parenthetical is a forward pointer to the anticipated CFR location —
structurally identical to the L1c prospective pointer from R12 and
its extensions across the source preference hierarchy in R12.6. The
same connector phrase appears verbatim.

The CFR location parenthetical in R1b points to a part or set of
parts rather than a specific section, because the regulation has not
yet been assigned its final CFR section numbers. The pointer is
therefore less precise than the typical L1c forward pointer in the
statutory context, where the eventual codification section is usually
known. This is a precision attribute of the pointer, not a structural
difference in the relation type.

**Two-locator structure on Fed. Reg. citations.** The Importation
example carries two simultaneous page locators: 50379 (where the
rule or preceding discussion begins) and 50381 (where the cited
material appears). These are edge-level datums in the same sense as
the first-page-as-edge-datum observation from R19 and confirmed in
R13: the start-page locates the rule within the volume; the pincite
locates within the rule. The rule text makes both mandatory when
citing a specific part of a regulation. The NASA example cites the
whole regulation and carries only the start page — no pincite, no
second locator.

**R1 reverse — backward pointer from CFR to originating Fed. Reg.**
No confirmed Bluebook example shows a CFR-primary citation carrying a
backward pointer to the originating Fed. Reg. publication analogous to
the "originally enacted as" reverse-L1 form in R12. This is closable
as a non-gap: the "originally enacted as" form in R12 is driven by
substantive textual drift between a historical enactment and the
current codified form — it is a fact about two texts that have
diverged, not a feature of the session-law/code structural distinction
per se. A CFR citation could carry an equivalent backward pointer to
the originating Fed. Reg. publication when the textual relationship
warrants surfacing it; there is simply less occasion to do so in the
regulatory domain. No separate treatment needed.

**Notes.** R1 is the regulatory domain confirmation of the L1/L1c
pattern. The structural character of the codification relation is
identical across the statutory and regulatory domains: one publication
is the enactment vehicle; the other is the revised codified form; the
preferred citation target is the codified form when available; the
enactment vehicle is primary when the codified form is not yet
available or when the historical regulatory act is what is being
cited. The "to be codified at" connector is the same typed vocabulary
item in both domains.

The rule's instruction to "cite the most recent edition" of the CFR
is not a relation — it is a currency requirement on the single primary
entry. Each annual revision of a CFR title is a new citable edition;
citing the 2019 edition and the 2024 edition of the same section
produces two different primary entries, not a temporal chain
analogous to C12. No subsequent-history chain is constructed between
CFR editions.

---

### Observation — Regulation name as optional entry-level datum, not a relation

> FCC Broadcast Radio Services, 47 C.F.R. § 73.609 (2024).
> Credit Practices Rule, 16 C.F.R. § 444.1 (2024).

The regulation name and the abbreviated issuing body name are optional
identifiers on the primary CFR entry, included "if the rule or
regulation is commonly cited that way or the information would
otherwise aid in identification." No secondary entity, no directed
relation. The name is the regulatory analogue of the statute name
field on `@statute` — a commonly used label attached to the entry,
not a pointer to a separately keyed work.

The title-shortening permission — truncating an unwieldy Fed. Reg.
notice title to something unambiguous — is a BIB judgment about the
`name` field value on the primary entry, not a relation.

---

### Observation — Title 26 and FAR as rendering-rule exceptions, not relation types

The cross-reference to T1.2 for Treasury Regulations (Title 26) and
the "FAR" abbreviation for Title 48 are rendering conventions specific
to those titles. They modify how the CFR citation is formatted but
introduce no relational content. No secondary entry, no directed
relation.

---

## R14.2(b) — Proposed Rules, Notices, Comments, and Petitions

### Pattern R2 — Proposed rule as status-marked Fed. Reg. entry with prospective CFR pointer

> Control of Air Pollution from New Motor Vehicles and New Motor Vehicle
> Engines, 56 Fed. Reg. 9754 (proposed Mar. 7, 1991) (to be codified
> at 40 C.F.R. pt. 86).

A notice of proposed rulemaking is cited to the Federal Register in
the same form as a final rule (R1b), with two modifications: the date
parenthetical carries a status label ("proposed"), and the prospective
CFR pointer, when present, is the same "to be codified at" forward
pointer established in R1b and L1c.

No new relation type is introduced. The status label is a within-entry
datum on the Fed. Reg. primary entry — the regulatory analogue of the
`(enacted)` parenthetical on `@bill` entries in R13.2(b). The
prospective CFR pointer is the same R1b edge type with no structural
modification; the proposal status does not change the character of
the forward pointer.

**Notes.** A proposed rule that never becomes final will never have an
R1a-type CFR primary entry. The Fed. Reg. citation is the permanent
and only record of the proposed rule's existence. Whether this warrants
a flag distinguishing "prospective pointer to anticipated codification"
from "prospective pointer that may never resolve" is a BIB judgment
about the state of the regulatory proceeding, not a structural
difference in the edge type.

---

### Pattern R3 — Administrative notice with no CFR codification

> Meeting Notice, 65 Fed. Reg. 3415 (Jan. 21, 2000).

Administrative notices that are not transferred to the CFR are cited
to the Federal Register by volume, page, and date alone. No prospective
CFR pointer — the absence is meaningful. No secondary entity, no
directed relation. This is the floor of the Fed. Reg. citation form:
a single entry with no outgoing relations whatsoever, confirmed as a
valid and complete citation state.

---

### Pattern R4 — Non-CFR/non-Fed. Reg. source fallback hierarchy

For rules and announcements not appearing in the CFR or the Federal
Register, the rule specifies an ordered preference: (1) a service per
R19; (2) the original form of issuance; (3) an agency or governmental
website per R18.2.

This is a source preference hierarchy analogous to the T1 ordering
for case reporters (C5) and the statutory source ordering in R12.2,
applied to regulatory materials that fall outside the standard
CFR/Fed. Reg. pipeline. No new relation type; the hierarchy constrains
which access record is expressed as the primary citation pathway. The
same regulation at different tiers of this hierarchy would be
represented by access records of structurally different types, all
anchored to the same primary regulatory entry.

---

### K (comment) — Comment letter as K-type aboutness relation to proposed rule

> Chamber of Com. of the U.S., Comment Letter on Proposed Rule to
> Require Registration of Certain Hedge Fund Advisors Under the
> Investment Advisors Act of 1940 (Sep. 15, 2004),
> http://www.sec.gov/rules/...

The rule instructs: "provide the name of the commenter and the
proposed rule to which the comment pertains." The comment letter is
the citation target. The proposed rule it responds to is its subject
matter — K-type aboutness, structurally identical to the
hearing-about-bills pattern from R13.

The Chamber of Commerce example encodes the proposed rule in K2 mode:
the proposed rule is named within the comment letter's title as prose
rather than as a structured relation field. The proposed rule is
independently citable as an R2-type Fed. Reg. entry but holds no
secondary bib key in this example. No Bluebook example shows the
proposed rule cited as a structured parallel entry alongside the
comment letter; K2 title-embedded expression is the only confirmed
form here.

**`@regulatorycomment` alias gap.** The existing schema resolves
`@regulatorycomment` to `@correspondence (doctype = letter)` with
`to_party: the agency`. This correctly captures the filing
relationship (letter sent to the agency) but does not capture the
K-type aboutness relation to the proposed rule being commented on.
The proposed rule is not the `to_party` — the agency is — and the
proposed rule is not the `from_party`. The aboutness relation is
currently unrepresentable within the alias as defined. This gap is
parallel to the `@hearing.bills` gap in R13; both are deferred to
the relation model redesign stage.

---

### Pattern R5 — Petition for rulemaking

> Petition for Rulemaking and Request for Emergency Stay of Operation
> of Dedicated Short-Range Communications Service in the 5.850–5.9925
> GHz Band (5.9 GHz Band) 8 (Fed. Commc'ns Comm'n June 28, 2016),
> https://... [https://perma.cc/ZXL5-AXSA].

The citation form follows `@regulatorypetition` as already defined in
the schema: title, page, agency parenthetical (T6 abbreviation +
date), URL per R18.2. No inter-work relation. The W3 primary/archive
URL structure (J2 + J3 in brackets) is confirmed here for regulatory
petitions. The agency in the parenthetical is the filing destination,
not a secondary keyed entity.

---

### Observation — "As reprinted in" confirmed for administrative opinion letters

> U.S. Equal Emp. Opportunity Comm'n, Opinion Letter on Applicability
> of Age Discrimination in Employment Act to Appointed State Court
> Judges (Apr. 7, 1987), as reprinted in EEOC Compliance Manual (BL)
> at N:1001 n.2.

The opinion letter is the primary citation target. The EEOC Compliance
Manual (a BL looseleaf service) is the reprint host. The "as reprinted
in" connector signals verbatim reproduction — the same typed vocabulary
item confirmed across five prior contexts in the R12 and R13 banks
(Pattern H, L3b, M2, M3a, M3b). This is the sixth confirmed context.
The host is a looseleaf service rather than a code appendix or
legislative history compilation, but the structural character is
identical: authoritative primary entry, independently keyed verbatim
host, independent locators at each end of the edge.

The bare opinion letter form is also confirmed:

> U.S. Dep't of Lab., Wage & Hour Div., Opinion Letter (Sep. 14, 1992).

An opinion letter without a reprint host is a single-entry citation
in institutional-author form. The type label ("Opinion Letter") is a
functional designation rather than a substantive title, parallel to
K3-mode entries. Subject matter is optional when "available" per the
rule; its absence does not make the citation incomplete.

---

### Observation — R14.2(c) and R14.2(d) add no new relational content

Regular agency reports (R14.2(c)) are cited as periodical materials
under R16 with abbreviated agency names per T6 and T13. Other agency
publications (R14.2(d)) are cited as institutional-author books under
R15.1(c). Neither introduces inter-work relations beyond what the R15
and R16 banks already establish.

---

## R14.3 — Administrative Adjudications and Arbitrations

### Observation — Adjudicatory body parenthetical as agency-internal court analogue

> Tyson Farms, Inc., 72 Agric. Dec. 399 (U.S.D.A. A.L.J. 2013).
> Steve Lane, 77 Agric. Dec. 246 (U.S.D.A. Jud. Officer 2018).

When an agency has multiple layers of internal adjudication, the
deciding body is identified parenthetically alongside the date. This
is structurally identical to the court parenthetical in C5 and C13a:
it identifies which decision-making body within the agency resolved
the matter, and the information may suppress or modify other
parenthetical content depending on what is inferrable from the
reporter. The `adjudicatory_body` field in the existing schema
captures this. No inter-work relation.

---

### Observation — Stage parenthetical as within-entry status datum

> Bottled Green Olives from Spain, 50 Fed. Reg. 28237
> (Dep't of Com. July 11, 1985) (final admin. rev.).

The stage parenthetical ("final admin. rev.," "notice," "initiation,"
"prelim. neg.," "determination") labels the procedural stage of the
administrative proceeding at the event being cited. It is a
within-entry datum on the primary `@admincase` entry — the regulatory
analogue of the pending-case date labels from R10.5(c).

Successive stages of a subject-matter titled administrative proceeding
(initiation → preliminary → final → review) are distinct citation
targets, each generating its own Fed. Reg. notice with its own
volume, page, and date. Whether those stages form a C12-like temporal
chain with typed connector edges is resolved by R14.3's governing
instruction: "conform to rule 10, except as follows." The exceptions
are fully enumerated (naming conventions, source preference ordering,
issuing agency parenthetical); subsequent history chains are not among
them. R10's chain logic therefore applies to administrative
adjudications when the occasion arises, without requiring a separate
treatment or additional examples. No schema gap.

---

### Pattern A14 — Fed. Reg. as J-type access record for administrative adjudication notices

> Bottled Green Olives from Spain, 50 Fed. Reg. 28237
> (Dep't of Com. July 11, 1985) (final admin. rev.).

The Federal Register appears here not as a regulation publication
vehicle (R1a/R1b) but as the access pathway for an administrative
adjudication notice. The proceeding is the citation target; the Fed.
Reg. volume and page are where the agency's notice appears. The
agency and date in the court-position parenthetical identify the
deciding body and decision date — the same information the court
parenthetical carries in C5.

This is C5-type reporter access infrastructure applied to
administrative adjudications, with the Federal Register occupying the
access record position. The same publication serves as the primary
vehicle for regulations (R1) and as a J-type access pathway for
adjudication notices, depending on what is being cited. For
regulations it is the enactment vehicle; for adjudication notices it
is the publication of record for a proceeding event.

The absence of a prospective CFR pointer is categorically meaningful:
adjudication notices are outside the CFR publication pipeline by rule,
not merely pending codification.

---

### Observation — Arbitration name-type fork as BIB decision

> Kroger Co. v. Amalgamated Meat Cutters, Local 539,
> 74 Lab. Arb. Rep. (BL) 785, 787 (1980) (Doering, Arb.).
>
> Charles P. Ortmeyer, 23 Indus. Arb. 272 (1980) (Stern, Arb.).

Arbitrations are cited as court cases when adversary parties are
named, and as administrative adjudications when they are not. The
fork is a BIB-level judgment driven by how the reporter identifies
the proceeding, not by the nature of the dispute.

The Kroger example is S1-type access infrastructure from R19: a
service reporter in the reporter position, with the arbitrator
identified parenthetically. The arbitrator parenthetical is the
arbitration-specific analogue of the court parenthetical — the
`arbitrator` field on both `@case` and `@admincase` captures it.
No new relation type.

---

## R14.3.2–14.3.3 — Which Source(s) to Cite; Issuing Agency

### Pattern A15 — Source preference hierarchy for administrative adjudications

R14.3.2 establishes a preference ordering structurally parallel to T1
(court cases) and R12.2 (statutes). Tiers in descending preference:

1. Official reporter (14.3.2(a))
2. Official release or slip opinion (14.3.2(b))
3. Unofficial reporter, service, or other source — in that order (14.3.2(b) parallel)
4. Service or agency website (14.3.2(c))

This is a property of the access record list on the primary
`@admincase` entry, not a relation between two independent entries.

---

### Pattern A16 — Slip opinion with prospective official reporter parallel

> Rosenberg Libr. Ass'n, 269 NLRB No. 197 (Apr. 24, 1984).

When an opinion will later be published in an official bound volume,
the anticipated volume number and initial page are recorded alongside
the case number. This is the administrative adjudication analogue of
L1c and R1b: a forward-pointing access record anticipating a future
publication state. Where the initial page is not yet known, the case
number is retained as a placeholder — the minimum identifier
available, parallel to the docket-number-as-mandatory-identifier
observation in R10.8.1(a).

**The temporal collapse rule.** The Rosenberg sequence illustrates
the same temporal collapse confirmed for court cases (C5) and statutes
(R12.2):

> Rosenberg Libr. Ass'n, 269 NLRB No. 197, 1983–1984 NLRB Dec.
> (CCH) ¶ 16,238 (Apr. 24, 1984).  [slip opinion + unofficial parallel]
>
> Rosenberg Libr. Ass'n, 269 NLRB 1173 (1984).  [official reporter issued]

Once the official reporter issues, the slip opinion citation and its
unofficial parallel are unconditionally suppressed. This temporal
collapse is more absolute than the statutory domain (R12.2), where
session law and code remain co-primary with different textual authority
attributes. Here earlier tiers are discarded, not retained alongside
the official reporter. The BIB record converges to a single access
record at the end of the publication lifecycle.

**Schema note.** No `provisional` flag is warranted. The temporal
collapse is a bibliographer update obligation: the bib file reflects
the current state of the citation at the time it is maintained. The
renderer emits whatever access records are present; lifecycle management
is out of scope for the schema.

---

### Pattern A17 — Parallel citation to unofficial reporter as temporary access record

> Rosenberg Libr. Ass'n, 269 NLRB No. 197, 1983–1984 NLRB Dec.
> (CCH) ¶ 16,238 (Apr. 24, 1984).

The unofficial parallel citation is an S1-type service access record
appended to the slip opinion primary while the official reporter is
pending. It is a parallel access record of the same kind as S3
(print + electronic parallel) from the R19 bank, but with an explicit
expiration condition: the parallel citation is suppressed as soon as
the official reporter issues. The transfer-binder designation and
paragraph number are edge-level datums on the service relation.

---

### Pattern A18 — Service and website as sole access pathway

> Carr, [1990–1992 Transfer Binder] Comm. Fut. L. Rep. (CCH)
> ¶ 24,933 (Oct. 2, 1990).
>
> MatchNet PLC v. Gordon, Case No. AF-001060 (eResolution Dec. 4,
> 2001), http://www.disputes.org/decisions/1060.htm (on file with
> the Yale Law Journal).

When no official reporter or slip opinion exists, the service or
website is the sole access record. S1-type service infrastructure
(Carr) and J2/J4-type URL-plus-custodian (MatchNet) in the same
structural position as Pattern S1 and W3 from the R18 and R19 banks,
applied to administrative adjudications.

The MatchNet example confirms two points in the administrative context:
the case number ("Case No. AF-001060") is a mandatory identifier when
no reporter exists (docket-number-as-mandatory-identifier from
R10.8.1(a)); and J2 + J4 coexistence (primary URL + on-file custodian)
is confirmed for administrative arbitrations.

---

### Observation — Issuing agency parenthetical as implicit-suppression parallel to C5

> Gen. Dynamics Corp., 50 Fed. Reg. 45949 (U.S. Dep't of Lab.
> Nov. 5, 1985).

The issuing agency is included in the date parenthetical when not
apparent from the source name — the exact analogue of C5's
reporter-implies-court-and-jurisdiction suppression. The `agency`
field on `@admincase` captures this; the INVOKE condition for federal
agencies is confirmed by rule text.

---

## R14.4 — State Materials

R14.4 extends established patterns to state-level analogues. No new
relation types.

**R14.4(a)** — State code of regulations and state register citations
follow the R1a/R1b structure with T1.3 governing abbreviations.

**R14.4(b)** — State reports and publications conform to R14.2(c) and
R14.2(d) respectively.

**R14.4(c) — State administrative adjudications.** The preference
ordering mirrors R14.3.2: official reporter when available; electronic
database when not; slip opinion URL when not yet on a database.

Pincite handling for unreported decisions confirms one detail not
previously explicit: the "at" pincite anchors to whichever access
record is present — electronic database citation if available, case
number if not:

> Dep't of Nat. Res. ..., No. DNR-16-0006, 2017 WL 8222649, at *3
> (Wis. Div. of Hearings & Appeals 2017).
>
> Frank Boslet, No. 21-0763, at 5 (Pa. Liquor Control Bd. 2024),
> https://...

The star-page (`at *3`) and bare page (`at 5`) locator schemes both
confirm `Locator` instances attaching to the access record rather than
to a named reporter page — the same structure as the slip opinion
"slip op. at N" form from R10.8.1(b). The two-locator structure
(case number as identity locator + "at N" as position locator) is a
confirmed instance of the ordered-pair pattern from R19.

---

## R14.5 — Commercial Electronic Databases

> FTC Credit Practices Rule, 16 C.F.R. § 444.1 (2000), WL 16 CFR § 444.1.
> Reichhold Chems., Inc., 91 F.T.C. 246 (1978), 1978 WL 206094.
> 39 Op. Att'y Gen. 484 (1940), 1940 US AG LEXIS 16.
> Rev. Rul. 86-71, 1986-1 C.B. 102, 1986 IRB LEXIS 189.

All four are J1-type parallel access records (named repository +
document-specific identifier) appended to an official primary
citation. No new relation type. Two confirmatory observations:

**Bare-parallel form confirmed.** The database identifier follows the
primary citation without a connector phrase — the same bare-parallel
form established in R13.7(a) for legislative materials, distinguishing
J1 access records from "as reprinted in" reprint relations.

**Identifier self-evidence rule confirmed.** "WL" and "LEXIS" are
self-identifying; no database name parenthetical appears. This is the
same conditional-suppression logic confirmed for court case database
citations in R10.8.1(a).

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| R1a — CFR as primary | — | CFR provision | — | — (single entry) |
| R1b — Fed. Reg. primary, prospective CFR pointer | Fed. Reg. → anticipated CFR | Fed. Reg. publication | future CFR location | yes (anticipated; not yet published) |
| R2 — Proposed rule, prospective CFR pointer | Fed. Reg. → anticipated CFR | proposed rule (Fed. Reg.) | future CFR location | yes (anticipated; not yet published) |
| R3 — Notice with no CFR codification | — | notice (Fed. Reg.) | — | — (single entry; no pointer) |
| R4 — Non-CFR/Fed. Reg. fallback hierarchy | access | regulation | service / original / website | varies by tier |
| K (comment) — Comment letter about proposed rule | aboutness | comment letter | proposed rule | yes (independently citable; K2 mode only confirmed) |
| R5 — Petition for rulemaking | — | petition | — | — (single entry + J2/J3 access record) |
| "As reprinted in" — Opinion letter in service | directed reprint | opinion letter | service (reprint host) | yes (keyed; sixth confirmed context) |
| A14 — Fed. Reg. as adjudication notice access record | J-type access | administrative proceeding | Federal Register notice | no (infrastructure; publication of record) |
| A15 — Source preference hierarchy | — | admincase | access records (tiered) | no (infrastructure; preference-ordered) |
| A16 — Slip opinion + prospective official reporter | forward pointer | slip opinion | anticipated official reporter | yes (anticipated; provisional) |
| A17 — Unofficial parallel as temporary access record | parallel (temporary) | slip opinion | unofficial service reporter | no (infrastructure; expires on official issue) |
| A18 — Service/website as sole access pathway | J-type access | admincase | service or website | no (infrastructure) |

---

## Cross-cutting observations

**R1/A14 — dual role of the Federal Register.** The Fed. Reg. serves
as the primary citation vehicle for regulations (R1a/R1b) and as a
J-type access record for administrative adjudication notices (A14).
In both positions the citation form is volume + page + date; the
semantic role differs. For regulations it is the enactment vehicle;
for adjudication notices it is the access pathway to a proceeding
event. The absence of a prospective CFR pointer in A14 is
categorically meaningful: adjudication notices are outside the CFR
pipeline by rule, not merely pending codification.

**A16 temporal collapse.** The slip opinion citation and its unofficial
parallel are provisional access records unconditionally superseded
when the official reporter issues. Unlike the statutory domain (R12.2),
where session law and code remain co-primary with different textual
authority attributes, administrative adjudication access records have
a strict temporal replacement rule: earlier tiers are discarded.
The BIB record converges to a single access record at the end of the
publication lifecycle.

**"Reprinted in" — sixth confirmed context.** Opinion letters
reprinted in looseleaf services join Pattern H, L3b, M2, M3a, and M3b
as the sixth confirmed context using the same connector with identical
structural character: authoritative primary, keyed verbatim host,
independent locators at each end. The connector is confirmed as
entry-type-agnostic across R15, R12, R13, and R14.

**Two-locator confirmations.** Fed. Reg. citations (R1b/R2) and
unreported state adjudication pincites (R14.4(c)) both confirm the
ordered-locator-pair pattern: a position locator within the volume or
access record, and a pincite within the cited item. Five citation
contexts now confirm this structure: journal articles (R16), pieces
in collections (R15), services with report numbers (R19), Fed. Reg.
citations (R14.2), and unreported administrative adjudications (R14.4).

**R14.3 conformance to R10.** R14.3's governing instruction — "conform
to rule 10, except as follows" — with a fully enumerated exception list
means all R10 relational patterns (C12 subsequent history chains,
consolidation, parallel citations, etc.) apply to administrative
adjudications when the occasion arises. No separate treatment is
needed and no schema gap arises from the absence of administrative-
specific examples of those patterns.

---

## Open items

**`@regulatorycomment` alias gap** — closed. No structured field for
the proposed rule is warranted. The only confirmed Bluebook form is K2
title-embedded: the proposed rule is named in the comment letter's own
title and the title field absorbs the reference. The Bluebook never
requires the proposed rule to be cited as a separate structured element
alongside the comment. This distinguishes `@regulatorycomment` from the
`@hearing.bills` gap (R13), where the bill number is rendered as an
independent structured element in the hearing citation.

Note: the Bluebook does not require the formal Federal Register title
of the proposed rule — a descriptive identifier in the comment title
suffices. The `title` field therefore carries double responsibility: the
comment's own identity and the only pointer to the regulation in
question. A title like "Comments of the National Wildlife Federation" is
schema-valid but leaves the regulation unidentified. Stage 1 gap-surfacing
should verify that the title contains enough to identify the regulation
and prompt the bibliographer if it does not.

**Provisional access records** — closed. No `provisional: bool` flag
warranted; temporal collapse is a bibliographer update obligation.
See A16 schema note above.
