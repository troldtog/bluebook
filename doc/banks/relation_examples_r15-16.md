# Inter-Work Relationship Examples: R15–R18 Bank
## Working draft — R15.1 through R18.2.1

Tracks citation patterns that involve a relationship between two works,
or between a work and a containing structure. Each entry records the
citation form, the relationship type, the structural nuances it
surfaces, and a note on open questions for schema design.

---

## Pattern A — Multivolume: per-volume credited parties

**Subtype A1 — Per-volume authors**

> 3 James Kent, Commentaries on American Law (New York, O. Halsted 1826).

Different volumes of the series have different authors. Volume number
leads the citation. Series title is the container; the cited volume
has its own credited parties and (implicitly) its own title. The
series as a whole has no author field that governs all volumes.

**Subtype A2 — Per-volume editors**

> 1 The Documentary History of the Ratification of the Constitution 254
> (Merrill Jensen ed., 1976).
>
> 16 The Documentary History of the Ratification of the Constitution 387,
> 389 (John P. Kaminski & Gaspare J. Saladino eds., 1986).

Structurally identical to A1 except the per-volume credited party is
an editor rather than an author. Rule confirmed: when volumes have
different editors, cite only the editors of the volume cited.

**Notes.** A1 and A2 are the same structural pattern; author vs. editor
is a field-level distinction, not a relationship-type distinction. In
both subtypes the series title functions as a host container, the volume
number is the locator within that container, and the credited parties
belong to the volume, not the series. This is structurally analogous to
piece-in-host (@incollection) but currently expressed through @book
fields. Worth tracking whether the analogy should collapse these cases
or whether the absence of a separately-authored "piece" justifies keeping
them apart.

---

## Pattern B — Derivation: translation

**B1 — Translation, same publisher lineage**

> Michel Foucault, Discipline and Punish 30–31 (Alan Sheridan trans.,
> Vintage Books 2d ed. 1995) (1975).
>
> Karl Marx & Frederich Engels, The Communist Manifesto (Joseph Katz ed.,
> Samuel Moore trans., Washington Square Press 1964) (1848).
>
> Sir Gawain and the Green Knight (Christopher Tolkien ed., J.R.R.
> Tolkien trans., George Allen & Unwin Ltd. 1975).

The translated work is the citation target. The source work — the thing
translated — receives no bib entry and no bib key; its existence is
acknowledged only by the original-date parenthetical (when present).
Sir Gawain has no original-date parenthetical at all; the source work
is entirely implicit.

**Notes.** The relationship is derivation ("this is a version of that"),
not containment. The source work is cited-adjacent but not cited. The
original-date parenthetical is the only schema trace of the relationship.
No key-bearing relation to the source work is expressed or apparently
required by the Bluebook.

---

## Pattern C — Derivation: different-publisher reprint

**C1 — Reprint with editor and/or translator**

> Charles Dickens, Bleak House 49–55 (Norman Page ed., Penguin Books
> 1971) (1853).
>
> Simone de Beauvoir, The Second Sex, at xvi–xvii (H.M. Parshley ed.
> & trans., Bantam Books 1961) (1949).

**C2 — Reprint without editor or translator**

> John C.H. Wu, The Golden Age of Zen 214–15 (Image Books 1996) (1975).

Cite the reprint edition as the primary target. Acknowledge the original
by date parenthetical only. Trigger for original-date parenthetical:
different publisher (not merely different edition). The "regularly
updated" exception suppresses the original-date parenthetical (Chicago
Manual of Style — bibliographer omits original_date by BIB judgment;
no schema flag needed).

**Notes.** Structurally the same derivation pattern as B, without the
translator/editor requirement. C2 confirms that the original-date
parenthetical attaches to the reprint relationship itself, independent
of whether any editorial transformation occurred. The citation target
is the reprint; the original is acknowledged but not assigned a key.

---

## Pattern D — Access notation: photoduplicated reprint

> Paul W. Gates, History of Public Land Law Development 1
> (photo. reprt. 1979) (1968).

The parenthetical order is identical to Pattern C: earlier
clarification parenthetical first, original date last. The structural
difference is not positional — it is what the earlier parenthetical
contains.

In Pattern C, the earlier parenthetical establishes a new citable
identity: publisher, editor, edition — the full apparatus of a work
that has been editorially transformed into something distinct. In
Pattern D, the earlier parenthetical contains only a format descriptor
("photo. reprt.") and a reproduction date. No publisher, no editor,
no new identity. The earlier parenthetical is a note about physical
access to the original, not a declaration of a new edition.

Both patterns cite the original as the authoritative work and
acknowledge it in the trailing date parenthetical. The distinction
is that C's earlier parenthetical creates a new citable object while
D's merely notes how the original was physically accessed. Pattern D
is therefore closer to Pattern J (access infrastructure) than it
first appears — the photoduplication is a means of reaching the
original work, not a transformation of it.

**Notes.** The "inversion" framing previously used here was incorrect.
Both C and D have the same parenthetical order and both treat the
original as authoritative. The schema implication: D does not require
a relation between two citable entities — the reproduction note is a
field on the single `@book` entry for the original, analogous to a
URL or database identifier on a Pattern J entry. No secondary key
is needed or appropriate.

---

## Pattern E — Version preference ordering: pre-1900 works

> John Locke, Two Treatises of Government 137–39 (Peter Laslett ed.,
> Cambridge Univ. Press 1988) (1690).

Where a modern scholarly edition exists, the Bluebook mandates citing
it rather than the original. The modern edition is the citation target;
the original is acknowledged by the date parenthetical (Pattern C
applies). This is a BIB judgment with a mandatory default direction:
prefer the modern edition. No schema flag needed — the preference is
expressed by which version the bibliographer enters as the primary
record.

**Notes.** Surfaces a question for the schema: should pre-1900 status
be a field (to let the renderer enforce or flag the preference), or is
it enough that the bibliographer simply follows the rule? Current schema
has `place` as an OPTIONAL field restricted to pre-1900 works; that is
the only trace. No additional flag proposed at this stage.

---

## Pattern F — Extension: supplement

> 4 Sydney C. Schweitzer & Joseph Rasch, Cyclopedia of Trial Practice
> § 895 (2d ed. Supp. 1984).
>
> 5 Samuel Williston & Richard A. Lord, A Treatise on the Law of
> Contracts § 11:8 (4th ed. 1993 & Supp. 1999).

A supplement extends the base work without replacing it. Two sub-cases:

**F1** — Supplement only cited (Schweitzer): base edition date is part
of the edition designation; supplement date follows.

**F2** — Base and supplement cited together (Williston): conjunctive
parenthetical collapses both into one citation. The supplement has no
independent citation identity; it is a date modifier on the base
edition.

**Notes.** This is neither derivation nor containment. The supplement
is a temporal extension of the base work. It is the most structurally
distinct pattern found so far. Open question: does the schema need a
supplement relation (pointing from base to supplement, or vice versa),
or is this purely a date/edition formatting rule that the renderer
handles from a flag or date field? The Williston conjunctive
parenthetical suggests the latter may be sufficient, but F1 where
only the supplement is cited may require more.

---

---

## Pattern G — Containment: piece in edited collection (15.5.1)

**G1 — Collection by various authors**

> Andrew G. Ferguson, Continuing Seizure: Fourth Amendment Seizure in
> Section 1983 Malicious Prosecution Cases, in 15 Nat'l Laws. Guild,
> Civil Rights Litigation and Attorney Fees Annual Handbook 54-1
> (Steven Saltzman ed., 1999).
>
> Kay Deaux & Brenda Major, A Social-Psychological Model of Gender,
> in Theoretical Perspectives on Sexual Difference 89, 89
> (Deborah L. Rhode ed., 1990).

**G2 — Collection by the same author (gathered works)**

> Oliver Wendell Holmes, Law in Science and Science in Law,
> in Collected Legal Papers 210, 210 (1920).
>
> Adrienne Rich, Transcendental Etude, in The Fact of a Doorframe
> 264, 267–68 (1984).

The first true A-in-B pattern. Both the piece and the host are
sufficiently identified to hold independent bib keys. The "in"
connector (italicized in Bluebook output) is the explicit syntactic
marker of the containment relationship. The first page of the piece
within the host is a mandatory bibliographic datum, not a pincite
judgment.

G1 vs. G2 is a rendering distinction, not a structural one: in G2
the author name moves to small caps and the volume number migrates
before the author name. The relationship between piece and host is
identical.

**Series parenthetical (15.7(b)).** A piece-in-collection citation may
carry a series parenthetical on the host without changing the
relationship type. The Vladeck example — "in Employment Litigation
1990... (PLI Litig. & Admin. Prac., Course Handbook Ser. No. 386,
1990)" — is structurally a G1 citation with additive series metadata
on the host entry. The `Series` compound type on `@book` handles this;
no new relation type is introduced. The 15.7(a) / 15.7(b) distinction
(series issued by author vs. by another) maps directly to the `issuer`
field on `Series` (`COND — mandatory when series issuer differs from
author`).

**Notes.** The host in G2 has no editor — the author's own collected
works need no external editorial apparatus. Rich has no editor and
no date parenthetical complications; the collection stands alone.
This is the simplest possible piece-in-host case.

The 15.5.1 form does not assert that the piece was ever published
independently. The piece's identity is completed by the host; the
collection is the operative and sufficient source. If the piece was
previously published elsewhere, that fact is either irrelevant
(bibliographer's judgment) or triggers Pattern H instead.

**The Holmes case.** Holmes's essay "Law in Science and Science in
Law" originally appeared as a journal article. It could have been
cited in the Pattern H "reprinted in" form. It was not, because the
bibliographer judged the prior publication identity not particularly
relevant. The same underlying document is compatible with both G and
H. The choice between them is a pure BIB judgment — it is not
derivable from any property of the piece or the host, and the schema
cannot enforce or suggest the correct choice. This is the central
reason 15.5.1 and 15.5.2 resist principled separation.

---

## Pattern H — Containment + prior identity: reprinted piece (15.5.2)

> Marquis de Condorcet, Essay on the Application of Mathematics to
> the Theory of Decision-Making (1785), reprinted in Condorcet:
> Selected Writings 33, 48–49 (Keith M. Baker ed., 1976).

Both ends of the relationship are fully cited. The Condorcet essay
receives a complete citation in its own right (author, title, date);
the Baker collection receives a complete citation (title, editor,
date, page). Both have enough identity to hold independent bib keys.
The "reprinted in" connector joins two key-bearing entries.

This is categorically different from every prior pattern: the first
time the secondary work (the host) is also independently citable and
key-bearing. It is also different from Pattern G: the piece's prior
independent publication identity is explicitly asserted as part of
the citation, not subordinated to the host.

**Notes.** The distinction from G is bibliographer intent, not
document structure. The trigger for H over G is the BIB judgment
that the piece's original publication matters to the citation. When
it does not — as in Holmes — G is used even if H would be formally
available. This means H requires the schema to accommodate two
key-bearing entries in a directed relation ("A reprinted in B"),
while G requires only one key-bearing entry (the @incollection
record) pointing at a host that may or may not have its own key.

15.5.2(b) (originally unpublished documents) defers to R23, which
is out of scope here but flags that the unpublished-document case
has its own treatment.

---

## Pattern I — Named functional section with distinct authorship (15.6)

**I1 — Section author differs from work author**

> L. Maria Child, Introduction to Harriet A. Jacobs, Incidents in the
> Life of a Slave Girl 3, 3–4 (L. Maria Child & Jean F. Yellin eds.,
> Harvard Univ. Press 1987) (1861).
>
> Henry M. Hart & Herbert Wechsler, Preface to the First Edition of
> Paul M. Bator et al., Hart and Wechsler's the Federal Courts and
> the Federal System, at xxvii, xxx (3d ed. 1988).

**I2 — Section author is the work's author (same-author collapse)**

> John Hart Ely, Democracy and Distrust, at vii (1980).

The section has no independent title — "Introduction," "Preface,"
"Foreword," "Epilogue" are functional designations. The connector
phrase ("Introduction to," "Preface to the First Edition of") carries
the section type label and explicitly names the main work's author
within it — a structure with no analogue in Pattern G or H.

The Hart & Wechsler example is the edge case: they are the original
authors of the work but write a preface to a later edition they did
not edit (Bator et al. eds.). Section author ≠ current edition author,
even though they have a deep authorial relationship to the work. The
citation form resolves this by naming all parties explicitly; the
schema has no field for encoding the historical authorial relationship
and none appears to be required.

**I2 — same-author collapse.** When the section author is the work's
author, no section designation appears; the citation collapses to a
plain `@book` citation with a pincite to the front matter page. The
"cite with special designation" form is triggered solely by
section-author ≠ work-author. This is a rendering rule with a schema
implication: the section designation is not stored as a title but as
a functional type label, and it is suppressed entirely when authorship
matches.

**Notes.** Pattern I is related to G but distinct in three ways: (1)
the connector is a section-type label, not the word "in"; (2) the main
work's author is named within the connector phrase itself; (3) the
piece has no independent title. The host is fully identified and
key-bearing. The section designation ("Introduction," "Preface," etc.)
is the piece's only identity — it cannot stand alone as a citation
target without the host. Compare G, where the piece title is
independent of the host. This suggests the section type label needs
to be a field on the piece record, not a title field.

---

---

## Pattern J — Access infrastructure: AccessedVia (15.9)

**J1 — Named commercial database, print-primary**

> Abbey G. Hairston, Leave and Disability Coordination Handbook ¶ 110
> (2009), Westlaw LDCHBK.

**J2 — Named commercial database, database-primary**

> 25 Am. Jur. 2d Elections § 100, Westlaw (database updated May 2014).

**J3 — URL, online-only document**

> U.S. Dep't of Just., Legal Authorities Supporting the Activities of
> the National Security Agency Described by the President 25 (2006)
> [hereinafter NSA White Paper],
> http://nsarchive.gwu.edu/NSAEBB/NSAEBB178/surv39.pdf
> [https://perma.cc/4RUY-BBU4].

The high-level structure across all three subtypes is identical:
*primary citable work + access pathway*. The pathway is not a work
and cannot hold a bib key — it is access infrastructure. This is the
defining distinction from Patterns G, H, and I, where the secondary
entity is itself a citable work.

Rendering parameters vary by subtype but are parameters on the access
record, not distinct relation types:
- J1: named database + unique document identifier (LDCHBK)
- J2: named database + update-date parenthetical (database-specific
  metadata with no print analogue)
- J3: primary URL + archive URL (preservation layer; itself
  infrastructure, not a work)

**Ebooks (15.9(c))** are not a J subtype. The "ebook" parenthetical
and `loc.` locator are format flags on a single `@book` entry, not
a relation to an access pathway. No secondary entity is involved.

**Notes.** The first pass generated separate compound types for named
databases, URLs, and reporters under the AccessedVia umbrella.
The rendering differences among these are real but are parameters
on a shared access-record structure, not structural differences
in the relation itself. The redesign should define one AccessedVia
relation with fields accommodating: pathway type (database, URL,
reporter), pathway identifier (database name, URL string, reporter
abbreviation), document-specific identifier (unique code, archive
URL), and access-specific metadata (update date, visit date).
The common structure — primary citable work + access pathway —
is what the relation encodes; the rest is rendering.

---

---

## Pattern K — Aboutness: book review (R16)

**K1 — Non-student book review**

> Jane E. Stromseth, Understanding Constitutional War Powers Today:
> Why Methodology Matters, 106 Yale L.J. 845 (1996) (reviewing Louis
> Fisher, Presidential War Power (1995)).

**K2 — Student-written book review**

> Sharon Dolovich, Book Note, Leaving the Law Behind, 20 Harv.
> Women's L.J. 313, 329 (1997) (reviewing Patricia J. Williams,
> The Rooster's Egg: On the Persistence of Prejudice (1995)).

The reviewed work is identified with enough information to hold its
own bib key — author, title, date — and would frequently appear as
an independent entry elsewhere in the same document. The "reviewing"
parenthetical is therefore a keyed relation between two independent
entries.

This is the only relation in the bank driven by subject matter rather
than physical or editorial connection. G, H, and I describe where a
piece *lives*; B, C, D describe what a piece *derives from*; J
describes how a piece is *accessed*. The book review parenthetical
describes what a piece *is about*. The semantic gulf from all prior
patterns is large enough that collapsing this into any of them would
misrepresent the relationship.

**Notes.** The direction is: this piece critically engages with that
work. Unlike the original-date parenthetical in B and C — which
acknowledges a source work that typically would not be independently
cited — the reviewed work is a fully independent citable object. The
schema needs a distinct "reviewing" relation field, not a reuse of
any derivation or containment field. K2 additionally carries a
designation prefix ("Book Note") of the same kind as Pattern I's
section-type labels — a functional label that is not a title.

The "reviewing" parenthetical is not unconditionally mandatory. When
the reviewed work is named in the article title, the parenthetical
is suppressed as redundant:

> Nathaniel A. Vitan, Book Note, Grounded Paratroopers: On Collins
> and Skover's The Death of Discourse, 13 J.L. & Pol. 207, 210 (1997).

The K relation is always semantically present — every book review is
about something — but whether it needs to be expressed as a structured
field depends on whether the title already carries that information in
prose form. This is a BIB judgment about redundancy, not a structural
difference in the relation type. When the reviewed work is named in
the title, the title-embedded reference carries no bib key. The two
modes of expressing the K relation therefore have different schema
footprints: the "reviewing" parenthetical is a directed aboutness
edge to the reviewed work's entry; the title-embedded form is nothing
from the schema's perspective — the relation exists only in the prose
of the title string.

---

## Intermediate containers (R15 and R16)

A recurring structural problem across R15 and R16 is containers that
occupy an uncomfortable middle ground: more than a bare locator
within a larger publication, but less than a fully self-contained
standalone work. Two confirmed instances:

**Multivolume treatises (Pattern A).** A multivolume work has
series-level identity (the title and scope of the whole) and
volume-level identity (the credited parties, title, and date of the
individual volume) and both are real and independently citable.
The series is not merely a locator — it has a name and a scope —
but it does not have unified authorship or a single date. The volume
is not merely a locator either — it has its own author or editor and
sometimes its own title — but it cannot be understood without the
series context.

**Symposia (R16).** A symposium issue has a theme and sometimes a
title and guest editors — enough identity to be cited as a whole
unit, as the Bluebook's symposium example demonstrates — but it lives
inside a journal volume it does not own and shares that volume's
pagination and numbering. It is thematically unified in a way a
random journal issue is not, but it is not a standalone work in the
way a monograph is.

The analogy between these two cases is exact: in both, the container
is neither a mere formatting device nor a fully independent work.
Both demand citation at two levels — the container as a whole and
the piece within it — and both levels need independent citable
identity. The schema problem they share is how to represent a
container that is real and named and citable but that does not stand
alone outside its host publication context.

This problem is distinct from the piece-in-host problem (G, H, I)
where the host is a fully independent work. It may require a
container type that is intermediate between a locator and a full
bib entry.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| A — Multivolume | containment | volume | series | yes (no key) |
| B — Translation | derivation | translated work | source work | yes (no key) |
| C — Reprint (diff. publisher) | derivation | reprint | original | yes (no key) |
| D — Photoduplicate | access notation | original | reproduction note | **no** |
| E — Pre-1900 preference | version choice | modern edition | original | yes (no key) |
| F — Supplement | extension | base + supplement | — | yes (no key) |
| G — Piece in collection | containment | piece+host together | host | yes (effectively keyed) |
| H — Reprinted piece | containment + prior identity | piece + host | original publication | yes (keyed) |
| I — Named functional section | containment | section+host together | host | yes (effectively keyed) |
| J — Access infrastructure | access | primary work | pathway | **no** |
| K — Aboutness | subject matter | reviewing piece | reviewed work | yes (independently keyed) |

**Cross-cutting observation — R15.1 through R15.4:** Every secondary
entity is acknowledged by parenthetical notation only; no pattern
assigns a bib key to the secondary entity.

**Cross-cutting observation — R15.5 through R16:** The first
key-bearing secondary entities appear. G and I require the host to
be effectively keyed; H requires both piece and host to hold keys
joined by a directed "reprinted in" relation; K is the first pattern
where the secondary work is independently keyed and the relation is
driven by subject matter rather than physical or editorial connection.
The same underlying document (Holmes) is compatible with both G and
H; the choice is a pure BIB judgment. The schema must accommodate
all patterns without enforcing a choice among them.

**Intermediate containers.** Multivolume treatises (A) and symposia
(R16) share a structural problem: both are containers that are real,
named, and citable but do not stand alone outside their host
publication context. Neither fits cleanly as a locator or as a full
bib entry. This may require a container type intermediate between
the two.

**Satellite references on @book.** Patterns F, G (series variant),
and I all attach to a host `@book` entry without being contained
within it in the anthology sense. A single `@book` entry may
accumulate: a supplement (F), a series membership (15.7), and one
or more named functional sections by distinct authors (I). These are
additive and independent; none forecloses the others.

---

## Marginal annotations from R16.4

**Pattern I in periodicals.** The Epstein "Foreword" example:

> Richard A. Epstein, The Supreme Court, 1987 Term—Foreword:
> Unconstitutional Conditions, State Power, and the Limits of
> Consent, 102 Harv. L. Rev. 4, 44 (1988).

"Foreword" is a functional section label appearing in the title
position of a journal article, not a title in its own right — the
same problem as Pattern I in books. Unlike R15.6, there is no
separate connector phrase naming the host work's author; the journal
volume and year locate the host. The functional-label-as-identity
problem is identical but the connector syntax differs: in books,
"Foreword to [Author], [Title]"; in periodicals, the label is
absorbed into the title field with no connector. Pattern I spans
both entry types.

**Special issue designations confirm intermediate container
observation.** The Ferejohn and Akerlof examples:

> John Ferejohn & Charles Shipan, Congressional Influence on
> Bureaucracy, 6 J.L. Econ. & Org. (Special Issue) 1 (1990).
>
> George A. Akerlof, Procrastination and Obedience, 81 Am. Econ.
> Rev. (Papers & Proc.) 1 (1991).

"Special Issue" and "Papers & Proc." are parenthetical designations
identifying a thematically unified sub-unit of the journal volume —
exactly the intermediate container noted from R16's symposium example.
The designation appears in the citation but carries no independent
key. The intermediate container has enough identity to require a label
but not enough to be a separately keyed entry. This is confirmed as a
general phenomenon, not an edge case.

**G variant — The Federalist whole-paper form (15.8(c)(i)).**
The whole-paper citation suppresses all host edition information and
substitutes a parenthetical author attribution:

> The Federalist No. 23 (Alexander Hamilton).

This is a degenerate Pattern G in which the piece is cited without
identifying the host edition at all. The pincite form restores the
full G structure:

> The Federalist No. 5, at 53 (John Jay) (Clinton Rossiter ed., 1961).

The oscillation between the two forms is INVOKE — presence or absence
of a pincite drives the choice. Schema implication: an `@incollection`
entry for a Federalist paper must be citable with the host edition
suppressed entirely, not merely omitted. This is distinct from the
host simply not having a key; the host exists and is known but is
deliberately not surfaced. The renderer needs to know when to suppress
it, and that trigger is cite-time, not BIB-time.

**F variant — Manual for Complex Litigation non-FJC edition (15.8(c)(ii)).**

> Manual for Complex Litigation § 4.52 (1982) (supplement to Wright
> & Miller's Federal Practice & Procedure (1969–1985)).

The satellite reference here is to a *different* named work rather
than to a prior edition of the same work. This marks the outer
boundary of Pattern F: the supplement relation is not limited to
base-and-supplement being the same title. The parenthetical
acknowledgment remains the schema trace; no key-bearing relation
is introduced.

**B variant — Aristotle (15.8(b)).**

> Aristotle, Nicomachean Ethics 1094a1 (C.D.C. Reeve trans.).

Translator present, no original-date parenthetical, no edition. The
derivation relationship is acknowledged (Reeve trans.) but the
original-date parenthetical is suppressed because standardized
pagination makes edition identity irrelevant to the citation's
function. Confirms that the original-date parenthetical in Pattern B
is driven by citation utility — whether edition identity matters to
the reader — not by the mere existence of a translation relationship.
The `original_date` field on `@book` correctly maps to this: BIB
judgment about whether to populate it, not a mandatory derivation
marker.

**J confirmations from R16.6 (wire services, databases, online newspapers).**

The `archival_method: on_file` cross-cutting field is confirmed as
applying to periodical entries, not only books:

> Kevin Drawbaugh, Obama, Edwards Hit Lobbyists on Private Equity
> Tax, Reuters (Oct. 9, 2007), http://... (on file with the Yale
> Law Journal).

Database document identifiers confirm the J pattern's
document-identifier subfield as a general feature across named
databases, not specific to Westlaw:

> Justice Minister Calls for Solving International Legal Conflicts,
> Japan Econ. Newswire Plus, Apr. 22, 1991, at 1, DIALOG,
> File No. 612.
>
> InfoUSA Tells Shareholders to Ignore Hedge Fund, Reuters, May 4,
> 2006, Factiva, Doc. No. LBA000020060504e254001vp.

DIALOG File No., Factiva Doc. No., and Westlaw WL number are all
instances of the same document-identifier subfield on the access
record. The identifier structure varies by database; the schema
position is constant.

The print-to-online transformation in R16.6(f) — the same Broder
article shown in both print and online forms — is the clearest
illustration that J is a relation on the primary entry rather than
a separate entry. The article's identity (author, title, newspaper,
date) is identical in both forms; only the access pathway changes.

**DOI as third J identifier type (R16.8(b)).**

> Randy Kommey & Madeleine Fombad, Strategies for Knowledge Sharing
> Among Rice Farmers, 21 Elec. J. Knowledge Mgmt. 114 (2023),
> https://... [https://doi.org/10.34190/ejkm.21.2.2803].

The DOI is a third identifier type alongside database document codes
(DIALOG File No., Factiva Doc. No., WL number) and archive URLs
(perma.cc). All three occupy the same schema position: an
access-record identifier on the J relation pointing to the primary
entry. The DOI is a persistent structured identifier rather than a
database-specific code or a URL, but the schema position is constant
across all three.

---

## Marginal annotations from R16.7

**Degenerate K — type-label-only book review (R16.7.2).**

> Bruce Ackerman, Robert Bork's Grand Inquisition, 99 Yale L.J.
> 1419, 1422–25 (1990) (book review).

The K relation is signaled by type label alone; no secondary entity
is surfaced. This extends the K spectrum to three modes, all BIB
judgments about how much to surface:

1. **Full parenthetical** — reviewed work fully cited with author,
   title, date; secondary entity is independently keyed.
2. **Title-embedded** — reviewed work named in piece title as prose;
   no schema field, relation exists only in title string.
3. **Type-label-only** — "(book review)" with no secondary entity
   identified at all; relation present by convention, no secondary
   entity in schema.

The condition confirmed in R16.7.1(c) — "if relevant to the purpose
of the citation and not clear from the surrounding discussion" —
governs the choice among all three modes. The schema must accommodate
mode 3 without requiring a secondary entity field to be populated.

**Survey title absorption — intermediate container folded into piece
title (R16.7.3).**

> Alain A. Levasseur, Sales, The Work of the Louisiana Appellate
> Courts for the 1977–1978 Term, 39 La. L. Rev. 705 (1979).

The survey container ("The Work of the Louisiana Appellate Courts
for the 1977–1978 Term") has enough thematic identity to be an
intermediate container in the sense established earlier, but instead
of appearing as a separate field or host citation it is absorbed into
the piece title as a prefix. The container has no independent key and
no separate schema representation — it exists only as a title-string
convention. This is the most minimal possible intermediate container
expression: the container is named but structurally invisible to the
schema. Compare the symposium designation in R16.4, which at least
gets a parenthetical field.

---

## Short-form annotations from R15.10

The extended footnote sequence in R15.10.1 is the richest confirmation
source in R15 for schema implications of the containment patterns.
No new relationship types appear; several open questions from G, H,
and I are resolved or sharpened.

**Piece and host have independent short-form identities (confirms G
host must be keyed).** Butler and Huyssen in footnote 2 each receive
author-based supras for their pieces; Feminism/Postmodernism receives
a title-based supra as the host. These are separate supra targets
requiring separate bib identities. "Potentially keyed" in the summary
table for Pattern G should be read as effectively mandatory: a host
that cannot be independently referenced by supra cannot participate
in footnote 2's citation structure.

**Fresh piece citation against established host supra (sharpens G
renderer requirement).** Footnote 5's Rand citation:

> Ayn Rand, The Comprachicos (arguing ...), in The New Left,
> supra note 3, at 152, 203.

The piece is new to the footnote sequence; the host is referenced by
supra. The renderer must be able to emit a full piece citation while
substituting a supra for the host. This is only possible if piece and
host are stored as separable records — the piece citation cannot be
a monolithic string that includes host publication data.

**Multivolume id. form (Pattern A short form).** Footnote 8:

> 2 id. ¶ 203, at 20–17.

The id. form for a multivolume work prefixes the volume number.
Pattern A's short form is structurally distinct from all other id.
forms — the volume number is part of the short-form identity, not
merely a locator. This reinforces that per-volume credited parties
(A1/A2) are not just a rendering variant but a genuine identity
distinction: different volumes are different citation targets even
within the same series.

**The Federalist supra across papers (confirms 15.8 annotation).**
Footnote 8:

> The Federalist No. 5, supra note 5, at 17 (John Jay).

Once the Ball edition is established in footnote 5, subsequent
citations to different Federalist papers reference it by supra with
a fresh paper number. The edition identity is shared across papers
once established; the paper number is the piece-level locator within
that established host. This confirms the 15.8 annotation: The
Federalist host edition and individual papers are separable citation
identities at the schema level.

**Letter as Pattern H short form.** The Virginia Woolf letter in
footnote 2 receives a descriptive supra ("Letter from Virginia Woolf
to Vita Sackville-West, supra") — the correspondent and date are
sufficient to identify it without restating the host collection.
The short form draws on the piece's independent prior-publication
identity (Pattern H), not on the host.

---

## Pattern L — Published speech or address (R17.2.6)

> James A. Baker III, U.S. Sec'y of State, Principles and Pragmatism:
> American Policy Toward the Arab-Israeli Conflict, Address Before the
> American Israel Public Affairs Committee (May 22, 1989), in Dep't
> State Bull., July 1989, at 24, 24–25.

A speech that has been published in a periodical is cited using an
"in" form per R1.6(a)(i). Both ends of the relation are independently
identifiable: the speech has its own author, title, event, and date;
the host publication has its own journal identity, date, and first
page. The "in" connector and first-page locator within the host are
properties of the relation between them.

This is structurally Pattern G — piece-in-host, both effectively
key-bearing — with the additional feature that the piece has
pre-publication identity as a `@speech` entry. The host may be
either a periodical (as here) or a book, depending on how and where
the speech was published. The pass-1 schema captures `published: bool
MANDATORY` on `@speech` but provides no field to record the host
entry. The relationship type is directed containment — the speech
appears within the host as a piece within a container — and is a
candidate for the same edge type as `@incollection`, `@image`
(W7), and the web comment form (W2).

**Notes.** The unpublished speech with a transcript (Wechsler example)
adds a physical custodian access record — "transcript available in the
Columbia Law School Library" — in the same J-type position as "on file
with." No secondary key-bearing entity; the transcript location is
access infrastructure on the `@speech` entry itself.

---

## Annotations from R17 — Access infrastructure refinements

R17 does not introduce new relationship types but substantially
enriches the taxonomy of Pattern J (access infrastructure). Three
developments are worth recording.

**The physical custodian as a named J subtype.** Across R17.2.1
(manuscripts), R17.2.2 (dissertations), R17.2.3 (letters and press
releases), R17.2.4 (email), and R17.2.6 (speech transcripts), the
"on file with" parenthetical recurs as a consistent access pathway
type. It names an institution or person as physical holder of the
document rather than providing a digital retrieval address. It is
structurally parallel to a URL or database identifier in J-type
position — no secondary bib key, pure access infrastructure — but
points to a custodian rather than a retrieval endpoint. The current
schema collapses this into a freeform `location: string` field on
individual entry types. The J redesign should treat it as a named
subtype with a custodian-name field, separate from the "on file with"
rendering prefix which the renderer emits unconditionally for this
subtype.

**Commercial repository identifiers as a general J subtype.** The
Ryder dissertation example (R17.5) — `23 PQDT 5467` — confirms that
the named-repository-plus-document-identifier structure seen in the
R16 annotations (Westlaw WL numbers, DIALOG File Numbers, Factiva Doc.
Numbers) is general across entry types, not limited to periodicals.
ProQuest Dissertations & Theses occupies the same J-type position as
Westlaw: a named repository with a document-specific identifier that
gives the reader a retrieval pathway. The schema position is constant;
the repository name and identifier format vary.

**Multi-pathway access records confirmed as a list requirement.** The
Sunstein forthcoming example (R17.5) carries both an SSRN URL and an
implicit journal citation; the Pelosi press release (R17.5(b)) carries
both a URL and "on file with author." These confirm that a single
entry can simultaneously carry multiple access records of different
subtypes. The flat `url` + `archival_method` fields on the current
schema cannot represent this. The J redesign needs a list structure
where each record carries at minimum: pathway type (URL, repository,
physical custodian), primary identifier, and an optional secondary
identifier (archive URL, document code).

---

## Annotations from R18.2.1 — URL and archival structure

**The two-part URL as a structural requirement.** R18.2.1(b) and
(d) together establish that a cited URL and its archive URL are
distinct access records that coexist on the same entry:

> Rebecca J. Rose, The Law as Justice Gorsuch Sees It, Atlantic
> (Aug. 5, 2024), https://www.theatlantic.com/... [https://perma.cc/PT32-56LR].

The primary URL is the live retrieval pathway; the bracketed archive
URL is the preservation pathway. They are not variants of the same
field — they serve different functions and render in different
positions (primary inline, archive in brackets immediately following).
The current schema's single `url: string` field cannot represent both.
The J redesign needs to treat these as two separate access records or
as a primary-plus-archive pair on the same record.

**DOI in archive position.** The Frankenreiter working paper example
carries a DOI (`https://dx.doi.org/...`) in the archive bracket
position alongside an SSRN URL as the primary pathway. This confirms
the R16.8 annotation: a DOI is a persistent structured identifier
that functions as an archival guarantee, occupying the same schema
position as a perma.cc URL. The archive subfield of the access record
must accommodate both URL-form archives and DOI-form persistent
identifiers.

**URL presence as a meaningful BIB decision.** R18.2.1(a) establishes
that authenticated, official, or exact-copy online sources may be
cited without any URL. The absence of a `url` field on an entry that
has an online source is therefore a deliberate bibliographer judgment
(source quality sufficient to omit), not a gap. The schema should not
treat `url` as implicitly mandatory for online sources.

**"On file with" alongside a URL.** The Chung & Norman example (NYT
article) carries both a primary URL and an "on file with" custodian
in a following parenthetical — further confirmation that the physical
custodian and URL subtypes are additive and independent on the same
entry.

---

## Updated summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| A — Multivolume | containment | volume | series | yes (no key) |
| B — Translation | derivation | translated work | source work | yes (no key) |
| C — Reprint (diff. publisher) | derivation | reprint | original | yes (no key) |
| D — Photoduplicate | access notation | original | reproduction note | **no** |
| E — Pre-1900 preference | version choice | modern edition | original | yes (no key) |
| F — Supplement | extension | base + supplement | — | yes (no key) |
| G — Piece in collection | containment | piece+host together | host | yes (effectively keyed) |
| H — Reprinted piece | containment + prior identity | piece + host | original publication | yes (keyed) |
| I — Named functional section | containment | section+host together | host | yes (effectively keyed) |
| J — Access infrastructure | access | primary work | pathway | **no** |
| K — Aboutness | subject matter | reviewing piece | reviewed work | yes (independently keyed) |
| L — Published speech | containment | speech+host together | host (periodical or book) | yes (effectively keyed) |

**Cross-cutting observation — R15.1 through R15.4:** Every secondary
entity is acknowledged by parenthetical notation only; no pattern
assigns a bib key to the secondary entity.

**Cross-cutting observation — R15.5 through R17:** The first
key-bearing secondary entities appear. G, I, and L require the host
to be effectively keyed; H requires both piece and host to hold keys
joined by a directed "reprinted in" relation; K is the first pattern
where the secondary work is independently keyed and the relation is
driven by subject matter rather than physical or editorial connection.
The same underlying document (Holmes) is compatible with both G and
H; the choice is a pure BIB judgment. The schema must accommodate
all patterns without enforcing a choice among them.

**Pattern J internal taxonomy (confirmed across R15–R18).** The
access infrastructure relation has at least four named subtypes,
all occupying the same schema position (no secondary bib key):

1. **Named repository + document identifier** — Westlaw WL number,
   DIALOG File Number, Factiva Doc. Number, PQDT identifier, DOI
   when used as retrieval code.
2. **Primary URL** — live retrieval endpoint; may or may not be
   accompanied by an archive record.
3. **Archive URL or persistent identifier** — perma.cc URL, DOI
   when used as preservation guarantee; renders in brackets
   immediately following the primary URL.
4. **Physical custodian** — "on file with [person or institution]";
   "transcript available in [library]"; names a holder rather than
   a retrieval endpoint; renders as a parenthetical.

Subtypes are additive: a single entry may carry records of multiple
subtypes simultaneously. The current flat `url` + `archival_method`
fields on the schema are insufficient. The redesign needs a list of
access records, each carrying a subtype discriminator, a primary
identifier, and an optional secondary identifier.

**Intermediate containers.** Multivolume treatises (A) and symposia
(R16) share a structural problem: both are containers that are real,
named, and citable but do not stand alone outside their host
publication context. Neither fits cleanly as a locator or as a full
bib entry. This may require a container type intermediate between
the two.