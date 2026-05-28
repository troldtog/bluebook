import type {
	Date as BibDate,
	Title,
	SocialMediaPostEntry,
	SocialMediaContentType,
	SocialMediaPostType,
	Snapshot,
} from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';
import { DateViewModel } from './DateViewModel.svelte';
import { TitleViewModel } from './TitleViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class SocialMediaPostViewModel extends CrossCuttingViewModel implements SocialMediaPostEntry {
	readonly type = 'socialmediapost' as const;

	proper_name         = $state('');
	handle              = $state('');
	platform            = $state('');
	content_type        = $state<SocialMediaContentType>('text');
	readonly titleVM    = new TitleViewModel();
	readonly dateVM     = new DateViewModel();
	url                 = $state('');
	post_type           = $state<SocialMediaPostType>('post');
	repost_from_name    = $state('');
	repost_from_handle  = $state('');
	instance            = $state('');

	get title(): Title | undefined { return this.titleVM.toSnapshot(); }
	get date(): BibDate            { return this.dateVM.toSnapshot() ?? {}; }

	override get errors() {
		const errs = super.errors;
		if (!this.handle.trim())       errs.push({ field: 'handle',   message: 'Handle is required' });
		if (!this.platform.trim())     errs.push({ field: 'platform', message: 'Platform is required' });
		if (!this.dateVM.toSnapshot()) errs.push({ field: 'date',     message: 'Date is required' });
		if (!this.url.trim())          errs.push({ field: 'url',      message: 'URL is required' });
		if (this.post_type === 'repost') {
			if (!this.repost_from_name.trim())
				errs.push({ field: 'repost_from_name',   message: 'Original poster name is required' });
			if (!this.repost_from_handle.trim())
				errs.push({ field: 'repost_from_handle', message: 'Original poster handle is required' });
		}
		return errs;
	}

	static from(raw?: SocialMediaPostEntry): SocialMediaPostViewModel {
		const vm = super.from(raw) as SocialMediaPostViewModel;
		if (!raw) return vm;
		vm.proper_name        = raw.proper_name        ?? '';
		vm.handle             = raw.handle;
		vm.platform           = raw.platform;
		vm.content_type       = raw.content_type;
		Object.assign(vm.titleVM, TitleViewModel.from(raw.title));
		Object.assign(vm.dateVM,  DateViewModel.from(raw.date));
		vm.url                = raw.url;
		vm.post_type          = raw.post_type;
		vm.repost_from_name   = raw.repost_from_name   ?? '';
		vm.repost_from_handle = raw.repost_from_handle ?? '';
		vm.instance           = raw.instance           ?? '';
		return vm;
	}

	toSnapshot(): Snapshot<SocialMediaPostEntry> {
		const snap: Snapshot<SocialMediaPostEntry> = {
			type:         'socialmediapost',
			id:           this.id,
			handle:       this.handle,
			platform:     this.platform,
			content_type: this.content_type,
			url:          this.url,
			post_type:    this.post_type,
		};
		const date = this.dateVM.toSnapshot();
		if (date)                             snap.date               = date;
		if (this.proper_name.trim())          snap.proper_name        = this.proper_name;
		const title = this.titleVM.toSnapshot();
		if (title)                            snap.title              = title;
		if (this.post_type === 'repost') {
			if (this.repost_from_name.trim())   snap.repost_from_name   = this.repost_from_name;
			if (this.repost_from_handle.trim()) snap.repost_from_handle = this.repost_from_handle;
		}
		if (this.instance.trim())             snap.instance           = this.instance;
		this.snapCrossCutting(snap);
		return snap;
	}
}
