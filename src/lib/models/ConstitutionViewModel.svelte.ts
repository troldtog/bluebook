/**
 * ConstitutionViewModel.svelte.ts
 *
 * View-model for the draft-2 `ConstitutionEntry` work entry.
 *
 * Implements `ConstitutionEntry` so a TypeScript compile error is the first
 * signal that the schema interface has drifted from this class.  Mandatory
 * field drift → compile error; optional field drift → visible omission in
 * the UI.
 *
 * Mirrors the `DateViewModel` shape: reactive $state fields, $derived getters
 * for COND validity, `from(raw)` factory and `toSnapshot()` for round-trip
 * with the Rust backend / .bib file.
 */

import type { ArchivalLocation, BibKey, ConstitutionEntry, Date as BibDate } from './bib';
import { DateViewModel } from './DateViewModel.svelte';

export interface ValidationError {
	field: string;
	message: string;
}

export class ConstitutionViewModel implements ConstitutionEntry {
	readonly type = 'constitution' as const;

	// ── Mandatory ──────────────────────────────────────────────────────────
	id = $state('');
	jurisdiction = $state<BibKey>('');
	in_force = $state(true);

	// ── Optional / COND ────────────────────────────────────────────────────
	nongovernmental = $state<boolean | undefined>(undefined);

	/** Nested date view-models; their toSnapshot() result feeds the getters below. */
	readonly adoptionYearVM = new DateViewModel();
	readonly provisionYearVM = new DateViewModel();

	get adoption_year(): BibDate | undefined {
		return this.adoptionYearVM.toSnapshot();
	}
	get provision_year(): BibDate | undefined {
		return this.provisionYearVM.toSnapshot();
	}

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

	/** R11: adoption_year mandatory when in_force = false. */
	get requiresAdoptionYear(): boolean {
		return !this.in_force;
	}

	/** Cross-cutting: archival_method mandatory when url is populated. */
	get requiresArchivalMethod(): boolean {
		return !!this.url.trim();
	}

	// ── Validation ─────────────────────────────────────────────────────────

	get errors(): ValidationError[] {
		const errs: ValidationError[] = [];
		if (!this.jurisdiction.trim()) {
			errs.push({ field: 'jurisdiction', message: 'Jurisdiction is required' });
		}
		if (this.requiresAdoptionYear && !this.adoption_year) {
			errs.push({
				field: 'adoption_year',
				message: 'Adoption year is required when the constitution is no longer in force'
			});
		}
		if (this.requiresArchivalMethod && !this.archival_method) {
			errs.push({
				field: 'archival_method',
				message: 'Archival method is required when URL is populated'
			});
		}
		for (const e of this.adoptionYearVM.errors) {
			errs.push({ field: `adoption_year.${e.field}`, message: e.message });
		}
		for (const e of this.provisionYearVM.errors) {
			errs.push({ field: `provision_year.${e.field}`, message: e.message });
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

	static from(raw?: ConstitutionEntry): ConstitutionViewModel {
		const vm = new ConstitutionViewModel();
		if (!raw) return vm;

		vm.id = raw.id;
		vm.jurisdiction = raw.jurisdiction;
		vm.in_force = raw.in_force;

		if (raw.nongovernmental !== undefined) vm.nongovernmental = raw.nongovernmental;

		// Nested dates — reassign via DateViewModel.from
		Object.assign(vm.adoptionYearVM, DateViewModel.from(raw.adoption_year));
		Object.assign(vm.provisionYearVM, DateViewModel.from(raw.provision_year));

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

	/**
	 * Returns a draft-2 ConstitutionEntry, omitting any optional field that
	 * is empty / unset.  Schema distinguishes "absent" from "empty"; the
	 * snapshot honors that.
	 */
	toSnapshot(): ConstitutionEntry {
		const snap: ConstitutionEntry = {
			type: 'constitution',
			id: this.id,
			jurisdiction: this.jurisdiction,
			in_force: this.in_force
		};
		if (this.nongovernmental !== undefined) snap.nongovernmental = this.nongovernmental;
		const adoption = this.adoptionYearVM.toSnapshot();
		if (adoption) snap.adoption_year = adoption;
		const provision = this.provisionYearVM.toSnapshot();
		if (provision) snap.provision_year = provision;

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
