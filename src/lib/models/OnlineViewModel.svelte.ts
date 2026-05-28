import type { Author, Date as BibDate, Title, OnlineEntry, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';
import { DateViewModel } from './DateViewModel.svelte';
import { AuthorViewModel } from './AuthorViewModel.svelte';
import { TitleViewModel } from './TitleViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class OnlineViewModel extends CrossCuttingViewModel implements OnlineEntry {
	readonly type = 'online' as const;

	readonly authorVM    = new AuthorViewModel();
	site_title           = $state('');
	subdivision_title    = $state('');
	readonly titleVM     = new TitleViewModel();
	readonly dateVM      = new DateViewModel();
	url                  = $state('');

	get author(): Author | undefined  { return this.authorVM.toSnapshot(); }
	get title():  Title | undefined   { return this.titleVM.toSnapshot(); }
	get date():   BibDate | undefined { return this.dateVM.toSnapshot(); }

	override get errors() {
		const errs = super.errors;
		if (!this.site_title.trim()) errs.push({ field: 'site_title', message: 'Site title is required' });
		if (!this.url.trim())        errs.push({ field: 'url',        message: 'URL is required' });
		for (const e of this.authorVM.errors) errs.push({ field: `author.${e.field}`, message: e.message });
		return errs;
	}

	static from(raw?: OnlineEntry): OnlineViewModel {
		const vm = super.from(raw) as OnlineViewModel;
		if (!raw) return vm;
		vm.authorVM.hydrate(raw.author);
		vm.site_title        = raw.site_title;
		vm.subdivision_title = raw.subdivision_title ?? '';
		Object.assign(vm.titleVM, TitleViewModel.from(raw.title));
		Object.assign(vm.dateVM,  DateViewModel.from(raw.date));
		vm.url               = raw.url;
		return vm;
	}

	toSnapshot(): Snapshot<OnlineEntry> {
		const snap: Snapshot<OnlineEntry> = { type: 'online', id: this.id, site_title: this.site_title, url: this.url };
		const author = this.authorVM.toSnapshot();
		if (author)                        snap.author            = author;
		if (this.subdivision_title.trim()) snap.subdivision_title = this.subdivision_title;
		const title = this.titleVM.toSnapshot();
		if (title)                         snap.title             = title;
		const date = this.dateVM.toSnapshot();
		if (date)                          snap.date              = date;
		this.snapCrossCutting(snap);
		return snap;
	}
}
