/**
 * ConstitutionViewModel.svelte.ts
 *
 * View-model for the draft-2 `ConstitutionEntry` work entry.
 *
 * Cross-cutting fields (id, hereinafter, tribal_citation, language,
 * name_translation, org_doc_symbol, org_sales_number) live in the base class.
 * Only R11-specific fields and logic appear here.
 */

import type { BibKey, ConstitutionEntry, Date as BibDate, Snapshot } from './bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';
import { DateViewModel } from './DateViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class ConstitutionViewModel extends CrossCuttingViewModel implements ConstitutionEntry {
	readonly type = 'constitution' as const;

	// ── Mandatory ──────────────────────────────────────────────────────────
	jurisdiction = $state<BibKey>('');
	in_force     = $state(true);

	// ── Optional / COND ────────────────────────────────────────────────────
	nongovernmental = $state<boolean | undefined>(undefined);

	readonly adoptionYearVM  = new DateViewModel();
	readonly provisionYearVM = new DateViewModel();

	get adoption_year(): BibDate | undefined {
		return this.adoptionYearVM.toSnapshot();
	}
	get provision_year(): BibDate | undefined {
		return this.provisionYearVM.toSnapshot();
	}

	// ── Derived COND ───────────────────────────────────────────────────────

	get requiresAdoptionYear(): boolean {
		return !this.in_force;
	}

	// ── Validation ─────────────────────────────────────────────────────────

	override get errors() {
		const errs = super.errors;
		if (!this.jurisdiction.trim()) {
			errs.push({ field: 'jurisdiction', message: 'Jurisdiction is required' });
		}
		if (this.requiresAdoptionYear && !this.adoption_year) {
			errs.push({
				field: 'adoption_year',
				message: 'Adoption year is required when the constitution is no longer in force'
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

	// ── Factory ────────────────────────────────────────────────────────────

	static from(raw?: ConstitutionEntry): ConstitutionViewModel {
		const vm = super.from(raw) as ConstitutionViewModel;
		if (!raw) return vm;

		vm.jurisdiction = raw.jurisdiction;
		vm.in_force     = raw.in_force;
		if (raw.nongovernmental !== undefined) vm.nongovernmental = raw.nongovernmental;

		Object.assign(vm.adoptionYearVM,  DateViewModel.from(raw.adoption_year));
		Object.assign(vm.provisionYearVM, DateViewModel.from(raw.provision_year));

		return vm;
	}

	// ── Serialization ──────────────────────────────────────────────────────

	toSnapshot(): Snapshot<ConstitutionEntry> {
		const snap: Snapshot<ConstitutionEntry> = {
			type:         'constitution',
			id:           this.id,
			jurisdiction: this.jurisdiction,
			in_force:     this.in_force
		};
		if (this.nongovernmental !== undefined) snap.nongovernmental = this.nongovernmental;
		const adoption = this.adoptionYearVM.toSnapshot();
		if (adoption)  snap.adoption_year  = adoption;
		const provision = this.provisionYearVM.toSnapshot();
		if (provision) snap.provision_year = provision;
		this.snapCrossCutting(snap);
		return snap;
	}
}
