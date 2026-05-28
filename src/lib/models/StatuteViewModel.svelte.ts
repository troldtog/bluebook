/**
 * StatuteViewModel.svelte.ts
 *
 * View-model for the draft-2 `StatuteEntry` work entry.
 *
 * Cross-cutting fields live in the base class.  No nested date — statute
 * entries don't carry a work-intrinsic date; enactment / effective dates are
 * properties of @PublishedIn or @Codified relation edges.
 *
 * `pincite_scheme` is held as `BibKey | undefined` (bare-reference form of
 * `SchemeRef`).  The `{ scheme, survives }` override form is a follow-up.
 */

import type { BibKey, StatuteEntry, Snapshot } from './bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class StatuteViewModel extends CrossCuttingViewModel implements StatuteEntry {
	readonly type = 'statute' as const;

	// ── Optional ───────────────────────────────────────────────────────────
	statute_name         = $state('');
	statute_abbreviation = $state('');
	cite_by_name         = $state<boolean | undefined>(undefined);

	/** Bare-reference form only; override form is a follow-up. */
	pincite_scheme = $state<BibKey | undefined>(undefined);

	// ── Factory ────────────────────────────────────────────────────────────

	static from(raw?: StatuteEntry): StatuteViewModel {
		const vm = super.from(raw) as StatuteViewModel;
		if (!raw) return vm;

		vm.statute_name         = raw.statute_name         ?? '';
		vm.statute_abbreviation = raw.statute_abbreviation ?? '';
		if (raw.cite_by_name !== undefined) vm.cite_by_name = raw.cite_by_name;

		if (typeof raw.pincite_scheme === 'string') {
			vm.pincite_scheme = raw.pincite_scheme;
		} else if (raw.pincite_scheme) {
			// Object form — surface the bare scheme key for now; survives override
			// is dropped on the floor until the override UI lands.
			vm.pincite_scheme = raw.pincite_scheme.scheme;
		}

		return vm;
	}

	// ── Serialization ──────────────────────────────────────────────────────

	toSnapshot(): Snapshot<StatuteEntry> {
		const snap: Snapshot<StatuteEntry> = { type: 'statute', id: this.id };
		if (this.statute_name.trim())         snap.statute_name         = this.statute_name;
		if (this.statute_abbreviation.trim()) snap.statute_abbreviation = this.statute_abbreviation;
		if (this.cite_by_name !== undefined)  snap.cite_by_name         = this.cite_by_name;
		if (this.pincite_scheme)              snap.pincite_scheme       = this.pincite_scheme;
		this.snapCrossCutting(snap);
		return snap;
	}
}
