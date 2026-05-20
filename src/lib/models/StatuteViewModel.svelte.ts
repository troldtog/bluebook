/**
 * StatuteViewModel.svelte.ts
 *
 * View-model for the draft-2 `StatuteEntry` work entry.
 *
 * Implements `StatuteEntry` for compile-time drift detection (see
 * ConstitutionViewModel for the rationale).  No nested date — statute
 * entries don't carry a work-intrinsic date; enactment / effective dates
 * are properties of @PublishedIn or @Codified relation edges.
 *
 * `pincite_scheme` is held as `BibKey | undefined` (the bare-reference form
 * of `SchemeRef`).  The `{ scheme, survives }` override form is a follow-up;
 * stories needing the override would round-trip via `from(raw)` /
 * `toSnapshot()` once that form lands.
 */

import type { ArchivalLocation, BibKey, StatuteEntry } from './bib';

export interface ValidationError {
	field: string;
	message: string;
}

export class StatuteViewModel implements StatuteEntry {
	readonly type = 'statute' as const;

	// ── Mandatory ──────────────────────────────────────────────────────────
	id = $state('');

	// ── Optional ───────────────────────────────────────────────────────────
	statute_name = $state('');
	statute_abbreviation = $state('');
	cite_by_name = $state<boolean | undefined>(undefined);

	/** Bare-reference form only; override form is a follow-up. */
	pincite_scheme = $state<BibKey | undefined>(undefined);

	// ── Cross-cutting ──────────────────────────────────────────────────────
	hereinafter = $state('');
	archival = $state<ArchivalLocation | undefined>(undefined);
	url = $state('');
	archival_method = $state<'tool' | 'on_file' | undefined>(undefined);
	tribal_citation = $state('');
	language = $state('');
	name_translation = $state('');
	org_doc_symbol = $state('');
	org_sales_number = $state('');

	// ── Derived COND ───────────────────────────────────────────────────────

	/** Cross-cutting: archival_method mandatory when url is populated. */
	get requiresArchivalMethod(): boolean {
		return !!this.url.trim();
	}

	// ── Validation ─────────────────────────────────────────────────────────

	get errors(): ValidationError[] {
		const errs: ValidationError[] = [];
		if (this.requiresArchivalMethod && !this.archival_method) {
			errs.push({
				field: 'archival_method',
				message: 'Archival method is required when URL is populated'
			});
		}
		return errs;
	}

	get isValid(): boolean {
		return this.errors.length === 0;
	}

	errorFor(field: string): string | undefined {
		return this.errors.find((e) => e.field === field)?.message;
	}

	// ── Factory ────────────────────────────────────────────────────────────

	static from(raw?: StatuteEntry): StatuteViewModel {
		const vm = new StatuteViewModel();
		if (!raw) return vm;

		vm.id = raw.id;
		vm.statute_name = raw.statute_name ?? '';
		vm.statute_abbreviation = raw.statute_abbreviation ?? '';
		if (raw.cite_by_name !== undefined) vm.cite_by_name = raw.cite_by_name;

		if (typeof raw.pincite_scheme === 'string') {
			vm.pincite_scheme = raw.pincite_scheme;
		} else if (raw.pincite_scheme) {
			// Object form — surface the bare scheme key for now; survives override
			// is dropped on the floor until the override UI lands.
			vm.pincite_scheme = raw.pincite_scheme.scheme;
		}

		vm.hereinafter = raw.hereinafter ?? '';
		vm.archival = raw.archival;
		vm.url = raw.url ?? '';
		vm.archival_method = raw.archival_method;
		vm.tribal_citation = raw.tribal_citation ?? '';
		vm.language = raw.language ?? '';
		vm.name_translation = raw.name_translation ?? '';
		vm.org_doc_symbol = raw.org_doc_symbol ?? '';
		vm.org_sales_number = raw.org_sales_number ?? '';

		return vm;
	}

	// ── Serialization ──────────────────────────────────────────────────────

	toSnapshot(): StatuteEntry {
		const snap: StatuteEntry = {
			type: 'statute',
			id: this.id
		};
		if (this.statute_name.trim()) snap.statute_name = this.statute_name;
		if (this.statute_abbreviation.trim()) snap.statute_abbreviation = this.statute_abbreviation;
		if (this.cite_by_name !== undefined) snap.cite_by_name = this.cite_by_name;
		if (this.pincite_scheme) snap.pincite_scheme = this.pincite_scheme;

		if (this.hereinafter.trim()) snap.hereinafter = this.hereinafter;
		if (this.archival) snap.archival = this.archival;
		if (this.url.trim()) snap.url = this.url;
		if (this.archival_method) snap.archival_method = this.archival_method;
		if (this.tribal_citation.trim()) snap.tribal_citation = this.tribal_citation;
		if (this.language.trim()) snap.language = this.language;
		if (this.name_translation.trim()) snap.name_translation = this.name_translation;
		if (this.org_doc_symbol.trim()) snap.org_doc_symbol = this.org_doc_symbol;
		if (this.org_sales_number.trim()) snap.org_sales_number = this.org_sales_number;
		return snap;
	}
}
