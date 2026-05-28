<!--
  OnlineVideoEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import OnlineVideoEntry from './OnlineVideoEntry.svelte';
	import { OnlineVideoViewModel } from '$lib/models/OnlineVideoViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/OnlineVideo',
		component: OnlineVideoEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup();

	function emptyVM() {
		const vm = new OnlineVideoViewModel();
		vm.id = 'untitled-onlinevideo';
		return vm;
	}

	function youtubeLectureVM() {
		return OnlineVideoViewModel.from({
			type: 'onlinevideo',
			id: 'youtube-con-law-lecture',
			creator: { parties: [{ full_name: 'Yale Law School' }] },
			title: 'Constitutional Law: First Amendment — Free Speech',
			platform: 'YouTube',
			date: { value: '2021-09-14' },
			live: false,
			url: 'https://www.youtube.com/watch?v=example'
		});
	}

	function livestreamVM() {
		return OnlineVideoViewModel.from({
			type: 'onlinevideo',
			id: 'scotus-oral-argument-live',
			creator: { parties: [{ full_name: 'Supreme Court of the United States' }] },
			title: 'Oral Argument — Dobbs v. Jackson Women\'s Health Organization',
			platform: 'YouTube',
			date: { value: '2021-12-01' },
			live: true,
			commercial: false
		});
	}

	function commercialLiveVM() {
		return OnlineVideoViewModel.from({
			type: 'onlinevideo',
			id: 'paid-webinar',
			creator: { parties: [{ full_name: 'American Bar Association' }] },
			title: 'AI in Legal Practice: Ethics and Compliance',
			platform: 'Zoom Webinar',
			date: { value: '2024-03-15' },
			live: true,
			commercial: true
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-onlinevideo', lookup: baseLookup }}>
	{#snippet template(args)}
		<OnlineVideoEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="YouTube lecture (recorded, with URL)" args={{ entryKey: 'youtube-con-law-lecture', lookup: baseLookup }}>
	{#snippet template(args)}
		<OnlineVideoEntry viewModel={youtubeLectureVM()} {...args} />
	{/snippet}
</Story>

<Story name="Live stream — SCOTUS oral argument (non-commercial)" args={{ entryKey: 'scotus-oral-argument-live', lookup: baseLookup }}>
	{#snippet template(args)}
		<OnlineVideoEntry viewModel={livestreamVM()} {...args} />
	{/snippet}
</Story>

<Story name="Commercial live webinar" args={{ entryKey: 'paid-webinar', lookup: baseLookup }}>
	{#snippet template(args)}
		<OnlineVideoEntry viewModel={commercialLiveVM()} {...args} />
	{/snippet}
</Story>
