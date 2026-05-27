/**
 * AuthorViewModel.svelte.ts
 *
 * View-models for the Author compound type and its sub-types.
 *
 * Three modes for parties, controlled by partiesMode:
 *   'none'        — no parties; institution may still be populated
 *   'individuals' — coequal authorship; ampersand logic; et_al_override available
 *   'relation'    — directed, non-coequal authorship from title page
 *
 * The institution + individuals combination (R15.1(c), R13.4(c)) is expressed
 * by setting partiesMode = 'individuals' AND institutionEnabled = true.
 * partiesMode = 'relation' with institutionEnabled is invalid (caught in errors).
 *
 * Hydration uses hydrate() rather than Object.assign because nested readonly
 * VMs (relationVM, institutionVM) must be mutated in place, not replaced.
 */

import type {
	Author,
	Individual,
	Relation,
	Institution,
	PenNameMode,
	AttributionConfidence,
} from '$lib/models/bib';

export type AuthorPartiesMode = 'none' | 'individuals' | 'relation';

// ── IndividualViewModel ─────────────────────────────────────────────────────

export class IndividualViewModel implements Individual {
	full_name              = $state('');
	suffix                 = $state('');
	pen_name               = $state('');
	pen_name_mode          = $state<PenNameMode | undefined>(undefined);
	tribal_affil           = $state('');
	role_title             = $state('');
	role_institution       = $state('');
	attribution_confidence = $state<AttributionConfidence | undefined>(undefined);

	get errors(): { field: string; message: string }[] {
		const errs: { field: string; message: string }[] = [];
		if (!this.full_name.trim())
			errs.push({ field: 'full_name', message: 'Name is required' });
		if (this.pen_name.trim() && !this.pen_name_mode)
			errs.push({ field: 'pen_name_mode', message: 'Required when pen name is set' });
		return errs;
	}

	get isValid() { return this.errors.length === 0; }

	hydrateFrom(raw: Individual): void {
		this.full_name              = raw.full_name;
		this.suffix                 = raw.suffix                ?? '';
		this.pen_name               = raw.pen_name              ?? '';
		this.pen_name_mode          = raw.pen_name_mode;
		this.tribal_affil           = raw.tribal_affil          ?? '';
		this.role_title             = raw.role_title            ?? '';
		this.role_institution       = raw.role_institution      ?? '';
		this.attribution_confidence = raw.attribution_confidence;
	}

	static empty(): IndividualViewModel { return new IndividualViewModel(); }

	static from(raw?: Individual): IndividualViewModel {
		const vm = new IndividualViewModel();
		if (raw) vm.hydrateFrom(raw);
		return vm;
	}

	toSnapshot(): Individual | undefined {
		if (!this.full_name.trim()) return undefined;
		const snap: Individual = { full_name: this.full_name };
		if (this.suffix.trim())           snap.suffix                 = this.suffix;
		if (this.pen_name.trim())         snap.pen_name               = this.pen_name;
		if (this.pen_name_mode)           snap.pen_name_mode          = this.pen_name_mode;
		if (this.tribal_affil.trim())     snap.tribal_affil           = this.tribal_affil;
		if (this.role_title.trim())       snap.role_title             = this.role_title;
		if (this.role_institution.trim()) snap.role_institution       = this.role_institution;
		if (this.attribution_confidence)  snap.attribution_confidence = this.attribution_confidence;
		return snap;
	}
}

// ── RelationViewModel ───────────────────────────────────────────────────────

export class RelationViewModel {
	readonly fromPartyVM = new IndividualViewModel();
	connector            = $state('');
	readonly toPartyVM   = new IndividualViewModel();

	get errors(): { field: string; message: string }[] {
		return [
			...this.fromPartyVM.errors.map(e => ({ field: `from_party.${e.field}`, message: e.message })),
			...(!this.connector.trim() ? [{ field: 'connector', message: 'Connector is required' }] : []),
			...this.toPartyVM.errors.map(e => ({ field: `to_party.${e.field}`, message: e.message })),
		];
	}

	static empty(): RelationViewModel { return new RelationViewModel(); }

	hydrate(raw: Relation): void {
		this.fromPartyVM.hydrateFrom(raw.from_party);
		this.connector = raw.connector;
		this.toPartyVM.hydrateFrom(raw.to_party);
	}

	toSnapshot(): Relation | undefined {
		const from = this.fromPartyVM.toSnapshot();
		const to   = this.toPartyVM.toSnapshot();
		if (!from || !to || !this.connector.trim()) return undefined;
		return { from_party: from, connector: this.connector, to_party: to };
	}
}

// ── InstitutionViewModel ────────────────────────────────────────────────────

export class InstitutionViewModel {
	subdivisions = $state<string[]>([]);
	abbreviation = $state('');

	static empty(): InstitutionViewModel { return new InstitutionViewModel(); }

	hydrate(raw: Institution): void {
		this.subdivisions = [...raw.subdivisions];
		this.abbreviation = raw.abbreviation ?? '';
	}

	toSnapshot(): Institution | undefined {
		const populated = this.subdivisions.filter(s => s.trim());
		if (populated.length === 0) return undefined;
		const snap: Institution = { subdivisions: populated };
		if (this.abbreviation.trim()) snap.abbreviation = this.abbreviation;
		return snap;
	}
}

// ── AuthorViewModel ─────────────────────────────────────────────────────────

export class AuthorViewModel implements Author {
	partiesMode        = $state<AuthorPartiesMode>('none');
	individualsVMs     = $state<IndividualViewModel[]>([new IndividualViewModel()]);
	readonly relationVM    = new RelationViewModel();
	institutionEnabled = $state(false);
	readonly institutionVM = new InstitutionViewModel();
	et_al_override     = $state<boolean | undefined>(undefined);

	get parties(): Individual[] | Relation | undefined {
		switch (this.partiesMode) {
			case 'individuals': {
				const snaps = this.individualsVMs
					.map(vm => vm.toSnapshot())
					.filter((i): i is Individual => i !== undefined);
				return snaps.length > 0 ? snaps : undefined;
			}
			case 'relation':
				return this.relationVM.toSnapshot() ?? undefined;
			default:
				return undefined;
		}
	}

	get institution(): Institution | undefined {
		if (!this.institutionEnabled) return undefined;
		return this.institutionVM.toSnapshot();
	}

	get errors(): { field: string; message: string }[] {
		const errs: { field: string; message: string }[] = [];
		if (this.partiesMode === 'individuals') {
			for (let i = 0; i < this.individualsVMs.length; i++) {
				for (const e of this.individualsVMs[i].errors)
					errs.push({ field: `individuals.${i}.${e.field}`, message: e.message });
			}
		} else if (this.partiesMode === 'relation') {
			for (const e of this.relationVM.errors)
				errs.push({ field: `relation.${e.field}`, message: e.message });
			if (this.institutionEnabled)
				errs.push({ field: 'institution', message: 'Institution cannot be combined with a directed relation' });
		}
		if (this.institutionEnabled && !this.institutionVM.toSnapshot()) {
			errs.push({ field: 'institution.subdivisions', message: 'Institution name is required' });
		}
		return errs;
	}

	get isValid() { return this.errors.length === 0; }

	hydrate(raw: Author | undefined): void {
		if (!raw) return;
		if (Array.isArray(raw.parties)) {
			this.partiesMode   = 'individuals';
			this.individualsVMs = raw.parties.length > 0
				? raw.parties.map(p => IndividualViewModel.from(p))
				: [new IndividualViewModel()];
		} else if (raw.parties) {
			this.partiesMode = 'relation';
			this.relationVM.hydrate(raw.parties as Relation);
		}
		if (raw.institution) {
			this.institutionEnabled = true;
			this.institutionVM.hydrate(raw.institution);
		}
		if (raw.et_al_override !== undefined) this.et_al_override = raw.et_al_override;
	}

	static empty(): AuthorViewModel { return new AuthorViewModel(); }

	static from(raw?: Author): AuthorViewModel {
		const vm = new AuthorViewModel();
		vm.hydrate(raw);
		return vm;
	}

	toSnapshot(): Author | undefined {
		const parties     = this.parties;
		const institution = this.institution;
		if (!parties && !institution) return undefined;
		const snap: Author = {};
		if (parties)                           snap.parties       = parties;
		if (institution)                       snap.institution   = institution;
		if (this.et_al_override !== undefined) snap.et_al_override = this.et_al_override;
		return snap;
	}
}
