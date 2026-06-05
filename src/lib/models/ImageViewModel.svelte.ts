import type { Author, Date as BibDate, Title, ImageEntry, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';
import { DateViewModel } from './DateViewModel.svelte';
import { AuthorViewModel } from './AuthorViewModel.svelte';
import { TitleViewModel } from './TitleViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class ImageViewModel extends CrossCuttingViewModel implements ImageEntry {
	readonly type = 'image' as const;

	readonly authorVM = new AuthorViewModel();
	readonly titleVM  = new TitleViewModel();
	type_label        = $state('');
	readonly dateVM   = new DateViewModel();

	get author(): Author | undefined { return this.authorVM.toSnapshot(); }
	get title():  Title              { return this.titleVM.toSnapshot() ?? { text: '', real: true }; }
	get date():   BibDate | undefined { return this.dateVM.toSnapshot(); }

	override get errors() {
		const errs = super.errors;
		if (!this.titleVM.text.trim())
			errs.push({ field: 'title', message: 'Title is required' });
		if (!this.type_label.trim())
			errs.push({ field: 'type_label', message: 'Image type is required' });
		return errs;
	}

	static from(raw?: ImageEntry): ImageViewModel {
		const vm = super.from(raw) as ImageViewModel;
		if (!raw) return vm;
		vm.authorVM.hydrate(raw.author);
		Object.assign(vm.titleVM, TitleViewModel.from(raw.title));
		vm.type_label = raw.type_label;
		Object.assign(vm.dateVM, DateViewModel.from(raw.date));
		return vm;
	}

	toSnapshot(): Snapshot<ImageEntry> {
		const snap: Snapshot<ImageEntry> = {
			type:       'image',
			id:         this.id,
			type_label: this.type_label,
		};
		const author = this.authorVM.toSnapshot();
		if (author) snap.author = author;
		const title = this.titleVM.toSnapshot();
		if (title)  snap.title  = title;
		const date = this.dateVM.toSnapshot();
		if (date)   snap.date   = date;
		this.snapCrossCutting(snap);
		return snap;
	}
}
