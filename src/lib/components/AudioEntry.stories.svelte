<!--
  AudioEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import AudioEntry from './AudioEntry.svelte';
	import { AudioViewModel } from '$lib/models/AudioViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Audio',
		component: AudioEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup();

	function emptyVM() {
		const vm = new AudioViewModel();
		vm.id = 'untitled-audio';
		return vm;
	}

	function respectVM() {
		return AudioViewModel.from({
			type: 'audio',
			id: 'franklin-respect-1967',
			creator: { parties: [{ full_name: 'Aretha Franklin' }] },
			track_title: 'Respect',
			album_title: "I Never Loved a Man the Way I Love You",
			label: 'Atlantic Records',
			medium: 'vinyl record',
			commercial: true,
			subtype: 'single',
			date: { value: '1967' },
			published: true
		});
	}

	function podcastVM() {
		return AudioViewModel.from({
			type: 'audio',
			id: 'serial-s1e01',
			creator: { parties: [{ full_name: 'Sarah Koenig' }] },
			track_title: 'The Alibi',
			series_title: 'Serial',
			medium: 'audio podcast',
			commercial: false,
			subtype: 'episodic',
			date: { value: '2014-10-03' },
			published: true
		});
	}

	function unpublishedVM() {
		return AudioViewModel.from({
			type: 'audio',
			id: 'oral-arg-dobbs',
			nature: 'oral argument recording',
			track_title: 'Dobbs v. Jackson Women\'s Health Organization — Oral Argument',
			medium: 'courtroom recording',
			commercial: false,
			subtype: 'track',
			date: { value: '2021-12-01' },
			published: false
		});
	}

	function albumTrackVM() {
		return AudioViewModel.from({
			type: 'audio',
			id: 'kind-of-blue-so-what',
			creator: { parties: [{ full_name: 'Miles Davis' }] },
			track_title: 'So What',
			album_title: 'Kind of Blue',
			label: 'Columbia Records',
			medium: 'digital download',
			commercial: true,
			subtype: 'track',
			date: { value: '1959' },
			published: true
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-audio', lookup: baseLookup }}>
	{#snippet template(args)}
		<AudioEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Aretha Franklin — 'Respect' (commercial single)" args={{ entryKey: 'franklin-respect-1967', lookup: baseLookup }}>
	{#snippet template(args)}
		<AudioEntry viewModel={respectVM()} {...args} />
	{/snippet}
</Story>

<Story name="Serial S1E01 (podcast episode, episodic subtype)" args={{ entryKey: 'serial-s1e01', lookup: baseLookup }}>
	{#snippet template(args)}
		<AudioEntry viewModel={podcastVM()} {...args} />
	{/snippet}
</Story>

<Story name="Dobbs oral argument (unpublished recording)" args={{ entryKey: 'oral-arg-dobbs', lookup: baseLookup }}>
	{#snippet template(args)}
		<AudioEntry viewModel={unpublishedVM()} {...args} />
	{/snippet}
</Story>

<Story name="Miles Davis — 'So What' (album track)" args={{ entryKey: 'kind-of-blue-so-what', lookup: baseLookup }}>
	{#snippet template(args)}
		<AudioEntry viewModel={albumTrackVM()} {...args} />
	{/snippet}
</Story>
