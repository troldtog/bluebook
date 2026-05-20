/**
 * MockBibLookup
 *
 * Story-time `BibLookup` implementation built from a fixed snapshot.  Lets
 * a `.stories.svelte` file declare a tiny graph (3–5 entries, a handful of
 * relations) inline, without any Svelte reactivity, file IO, or Rust IPC.
 *
 * Two inputs:
 *   • `entries`   — a map of bibkey → { type, label } (and optionally the
 *                   full entry payload, for stories that exercise getEntry).
 *   • `relations` — a flat list of edge records.  Each record names its
 *                   source key, target key, and relation type; the mock
 *                   builds inverse indexes once and synthesizes the
 *                   pre-rendered `connectorLabel` from a relation-type table.
 */

import type { BibLookup, RelationSummary } from './BibLookup';
import type { BibEntry, BibKey } from './bib';

export interface MockEntry {
	/** Display label used by `getLabel` and inside `RelationSummary`. */
	label: string;
	/** Optional full entry payload; only set when a story exercises getEntry. */
	entry?: BibEntry;
}

export interface MockRelation {
	/** Synthesized when absent: `${source}--${type}--${target}`. */
	key?: BibKey;
	/** Relation entry type, e.g. "@Amended", "@Codified". */
	type: string;
	source: BibKey;
	target: BibKey;
	/**
	 * Optional override of the pre-rendered connector phrase shown on a chip
	 * displayed from the inverse-edge (target) perspective.  Falls back to the
	 * default mapping in `CONNECTOR_BY_TYPE` below.
	 */
	inverseConnectorLabel?: string;
	/**
	 * Optional override of the connector phrase shown when the chip is
	 * displayed from the source perspective.  Falls back to `type` itself.
	 */
	forwardConnectorLabel?: string;
}

export interface MockBibLookupArgs {
	entries?: Record<BibKey, MockEntry>;
	relations?: MockRelation[];
}

/**
 * Default inverse-edge connector phrases per relation type.  Used when a
 * MockRelation does not provide `inverseConnectorLabel`.  Stories needing a
 * relation type not in this table can either supply the override on the
 * relation record or add a new key here as the map grows.
 */
const CONNECTOR_BY_TYPE: Record<string, string> = {
	'@Amended': 'Amended by',
	'@Repealed': 'Repealed by',
	'@Superseded': 'Superseded by',
	'@Abrogated': 'Abrogated by',
	'@Overruled': 'Overruled by',
	'@SupersededByStatute': 'Superseded by statute',
	'@InvalidatedBy': 'Invalidated by',
	'@QuestionedIn': 'Questioned in',
	'@LimitedBy': 'Limited by',
	'@DistinguishedIn': 'Distinguished in',
	'@UpheldIn': 'Upheld in',
	'@FollowedIn': 'Followed in',
	'@InterpretedIn': 'Interpreted in',
	'@Recognized': 'Recognized in',
	'@Codified': 'Codified at',
	'@WillBeCodified': 'To be codified at',
	'@RedesignatedSuccessor': 'Now',
	'@PublishedIn': 'Published in',
	'@WillBePublishedIn': 'Forthcoming in',
	'@AccessedVia': 'Accessed via',
	'@ArchivedAt': 'On file with',
	'@PreservedAt': 'Preserved at',
	'@ReprintedIn': 'Reprinted in',
	'@ReprintedBy': 'Reprinted by',
	'@HeardIn': 'Heard in',
	'@Reviewing': 'Reviewing',
	'@FiledIn': 'Filed in',
	'@Supplements': 'Supplemented by',
	'@StructuralComponent': 'Structural component of',
	'@Affirmed': 'Affirmed by',
	'@Reversed': 'Reversed by',
	'@Vacated': 'Vacated by',
	'@VacatedInPart': 'Vacated in part by',
	'@Remanded': 'Remanded by',
	'@CertGranted': 'Cert. granted by',
	'@CertDenied': 'Cert. denied by',
	'@RehearingDenied': 'Rehearing denied by'
};

export class MockBibLookup implements BibLookup {
	readonly #entries: Map<BibKey, MockEntry>;
	readonly #byTarget: Map<BibKey, RelationSummary[]>;
	readonly #bySource: Map<BibKey, RelationSummary[]>;

	constructor(args: MockBibLookupArgs = {}) {
		this.#entries = new Map(Object.entries(args.entries ?? {}));
		this.#byTarget = new Map();
		this.#bySource = new Map();

		for (const rel of args.relations ?? []) {
			const key = rel.key ?? `${rel.source}--${rel.type}--${rel.target}`;
			const inverse: RelationSummary = {
				relationKey: key,
				relationType: rel.type,
				connectorLabel: rel.inverseConnectorLabel ?? CONNECTOR_BY_TYPE[rel.type] ?? rel.type,
				otherEndpointKey: rel.source,
				otherEndpointLabel: this.getLabel(rel.source)
			};
			const forward: RelationSummary = {
				relationKey: key,
				relationType: rel.type,
				connectorLabel: rel.forwardConnectorLabel ?? rel.type,
				otherEndpointKey: rel.target,
				otherEndpointLabel: this.getLabel(rel.target)
			};
			pushInto(this.#byTarget, rel.target, inverse);
			pushInto(this.#bySource, rel.source, forward);
		}
	}

	getEntry<T = BibEntry>(key: BibKey): T | undefined {
		return this.#entries.get(key)?.entry as T | undefined;
	}

	getLabel(key: BibKey): string {
		return this.#entries.get(key)?.label ?? `[${key}]`;
	}

	relationsTargeting(key: BibKey): RelationSummary[] {
		return this.#byTarget.get(key) ?? [];
	}

	relationsSourcedFrom(key: BibKey): RelationSummary[] {
		return this.#bySource.get(key) ?? [];
	}
}

function pushInto<K, V>(map: Map<K, V[]>, key: K, value: V): void {
	const list = map.get(key);
	if (list) list.push(value);
	else map.set(key, [value]);
}
