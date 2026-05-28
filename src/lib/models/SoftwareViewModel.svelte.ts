import type { SoftwareEntry, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class SoftwareViewModel extends CrossCuttingViewModel implements SoftwareEntry {
	readonly type = 'software' as const;

	developer = $state('');
	name      = $state('');
	version   = $state('');
	platform  = $state('');

	override get errors() {
		const errs = super.errors;
		if (!this.name.trim()) errs.push({ field: 'name', message: 'Name is required' });
		return errs;
	}

	static from(raw?: SoftwareEntry): SoftwareViewModel {
		const vm = super.from(raw) as SoftwareViewModel;
		if (!raw) return vm;
		vm.developer = raw.developer ?? '';
		vm.name      = raw.name;
		vm.version   = raw.version  ?? '';
		vm.platform  = raw.platform ?? '';
		return vm;
	}

	toSnapshot(): Snapshot<SoftwareEntry> {
		const snap: Snapshot<SoftwareEntry> = { type: 'software', id: this.id, name: this.name };
		if (this.developer.trim()) snap.developer = this.developer;
		if (this.version.trim())   snap.version   = this.version;
		if (this.platform.trim())  snap.platform  = this.platform;
		this.snapCrossCutting(snap);
		return snap;
	}
}
