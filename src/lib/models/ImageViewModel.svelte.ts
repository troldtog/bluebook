import type { Author, Date as BibDate, Title, ImageEntry, SourceRelationship, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';
import { DateViewModel } from './DateViewModel.svelte';
import { AuthorViewModel } from './AuthorViewModel.svelte';
import { TitleViewModel } from './TitleViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class ImageViewModel extends CrossCuttingViewModel implements ImageEntry {
	readonly type = 'image' as const;

	readonly authorVM      = new AuthorViewModel();
	readonly titleVM       = new TitleViewModel();
	type_label             = $state('');
	readonly dateVM        = new DateViewModel();
	source_relationship    = $state<SourceRelationship>('standalone');
	host_key               = $state('');
	reprint_publisher      = $state('');
	readonly reprintDateVM = new DateViewModel();

	get author():       Author | undefined  { return this.authorVM.toSnapshot(); }
	get title():        Title | undefined   { return this.titleVM.toSnapshot(); }
	get date():         BibDate | undefined { return this.dateVM.toSnapshot(); }
	get reprint_date(): BibDate | undefined { return this.reprintDateVM.toSnapshot(); }

	override get errors() {
		const errs = super.errors;
		if (!this.type_label.trim())
			errs.push({ field: 'type_label', message: 'Image type is required' });
		if (this.source_relationship === 'in_work' && !this.host_key.trim())
			errs.push({ field: 'host_key', message: 'Host key is required for in-work images' });
		if (this.source_relationship === 'reprint') {
			if (!this.reprint_publisher.trim())
				errs.push({ field: 'reprint_publisher', message: 'Reprint publisher is required' });
			if (!this.reprintDateVM.toSnapshot())
				errs.push({ field: 'reprint_date', message: 'Reprint date is required' });
		}
		return errs;
	}

	static from(raw?: ImageEntry): ImageViewModel {
		const vm = super.from(raw) as ImageViewModel;
		if (!raw) return vm;
		vm.authorVM.hydrate(raw.author);
		Object.assign(vm.titleVM, TitleViewModel.from(raw.title));
		vm.type_label          = raw.type_label;
		Object.assign(vm.dateVM, DateViewModel.from(raw.date));
		vm.source_relationship = raw.source_relationship;
		vm.host_key            = raw.host_key          ?? '';
		vm.reprint_publisher   = raw.reprint_publisher ?? '';
		Object.assign(vm.reprintDateVM, DateViewModel.from(raw.reprint_date));
		return vm;
	}

	toSnapshot(): Snapshot<ImageEntry> {
		const snap: Snapshot<ImageEntry> = {
			type:                'image',
			id:                  this.id,
			type_label:          this.type_label,
			source_relationship: this.source_relationship,
		};
		const author = this.authorVM.toSnapshot();
		if (author)                         snap.author = author;
		const title = this.titleVM.toSnapshot();
		if (title)                          snap.title  = title;
		const date = this.dateVM.toSnapshot();
		if (date)                           snap.date   = date;
		if (this.source_relationship === 'in_work' && this.host_key.trim())
			snap.host_key = this.host_key;
		if (this.source_relationship === 'reprint') {
			if (this.reprint_publisher.trim())
				snap.reprint_publisher = this.reprint_publisher;
			const rd = this.reprintDateVM.toSnapshot();
			if (rd) snap.reprint_date = rd;
		}
		this.snapCrossCutting(snap);
		return snap;
	}
}
