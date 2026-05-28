import type { HardwareEntry, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class HardwareViewModel extends CrossCuttingViewModel implements HardwareEntry {
	readonly type = 'hardware' as const;

	manufacturer = $state('');
	model_name   = $state('');
	model_number = $state('');
	sku          = $state('');

	override get errors() {
		const errs = super.errors;
		if (!this.manufacturer.trim()) errs.push({ field: 'manufacturer', message: 'Manufacturer is required' });
		if (!this.model_name.trim())   errs.push({ field: 'model_name',   message: 'Model name is required' });
		return errs;
	}

	static from(raw?: HardwareEntry): HardwareViewModel {
		const vm = super.from(raw) as HardwareViewModel;
		if (!raw) return vm;
		vm.manufacturer = raw.manufacturer;
		vm.model_name   = raw.model_name;
		vm.model_number = raw.model_number ?? '';
		vm.sku          = raw.sku          ?? '';
		return vm;
	}

	toSnapshot(): Snapshot<HardwareEntry> {
		const snap: Snapshot<HardwareEntry> = {
			type: 'hardware', id: this.id, manufacturer: this.manufacturer, model_name: this.model_name,
		};
		if (this.model_number.trim()) snap.model_number = this.model_number;
		if (this.sku.trim())          snap.sku          = this.sku;
		this.snapCrossCutting(snap);
		return snap;
	}
}
