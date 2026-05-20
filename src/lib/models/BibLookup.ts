/**
 * BibLookup
 *
 * The minimum surface a leaf entry-form component needs to resolve the
 * graph of work entries and relation entries around the entry it is editing.
 *
 * Components depend on this interface, not on any concrete reactive store.
 * The production implementation is a single `BibGraph` instance held by the
 * workspace shell (not yet built); story files supply a hand-rolled
 * `MockBibLookup` per scenario.
 *
 * Components never read inverse-edge state by walking the entries map
 * themselves — they call `relationsTargeting(key)` / `relationsSourcedFrom(key)`
 * and render the returned `RelationSummary[]` directly.  The implementation
 * is free to back this with pre-built indexes, on-demand scans, or reactive
 * selectors; the contract is just the shape of the summary.
 */

import type { BibEntry, BibKey } from './bib';

export interface BibLookup {
	/**
	 * The entry with the given key, or undefined if it doesn't exist.  Generic
	 * so callers can narrow to a specific entry type at the call site.
	 */
	getEntry<T = BibEntry>(key: BibKey): T | undefined;

	/**
	 * Human-readable label suitable for chips and read-only references.
	 * Implementations should return a sensible fallback (e.g. the key itself,
	 * bracketed) when the key does not resolve, rather than throwing.
	 */
	getLabel(key: BibKey): string;

	/**
	 * All relation entries whose target endpoint is `key`.  Used by the
	 * IncomingRelationsPanel: "what edges point AT this entry?"
	 */
	relationsTargeting(key: BibKey): RelationSummary[];

	/**
	 * All relation entries whose source endpoint is `key`.  Reserved for
	 * outgoing-edge panels; included on the interface so leaf components have
	 * one consistent lookup surface.
	 */
	relationsSourcedFrom(key: BibKey): RelationSummary[];
}

/**
 * Flattened, render-ready description of one relation edge as seen from
 * a particular endpoint.  The component does not need to know what kind of
 * relation entry it is — `connectorLabel` and `otherEndpointLabel` are
 * pre-rendered.
 */
export interface RelationSummary {
	/** Key of the relation entry itself; passed to `onOpenRelation` callbacks. */
	relationKey: BibKey;
	/** Relation entry type, e.g. "@Amended", "@Codified".  Useful for icons. */
	relationType: string;
	/** Pre-rendered connector phrase, e.g. "Repealed by", "Accessed via". */
	connectorLabel: string;
	/** Key of the endpoint opposite the one this summary was queried from. */
	otherEndpointKey: BibKey;
	/** Pre-rendered label of that endpoint (BibLookup.getLabel applied). */
	otherEndpointLabel: string;
}
