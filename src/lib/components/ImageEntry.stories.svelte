<!--
  ImageEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import ImageEntry from './ImageEntry.svelte';
	import { ImageViewModel } from '$lib/models/ImageViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Image',
		component: ImageEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup({
		entries: {
			'nytimes-article-1936': { label: 'New York Times, Nov. 3, 1936' }
		}
	});

	function emptyVM() {
		const vm = new ImageViewModel();
		vm.id = 'untitled-image';
		return vm;
	}

	function standalonePhotoVM() {
		return ImageViewModel.from({
			type: 'image',
			id: 'dorothea-lange-migrant-mother',
			author: { parties: [{ full_name: 'Dorothea Lange' }] },
			title: { text: 'Migrant Mother', real: true },
			type_label: 'Photograph',
			date: { value: '1936' },
		});
	}

	function figureVM() {
		return ImageViewModel.from({
			type: 'image',
			id: 'census-fig-2',
			title: { text: 'Figure 2: Population Distribution by State', real: true },
			type_label: 'Figure',
		});
	}

	function chartVM() {
		return ImageViewModel.from({
			type: 'image',
			id: 'gdp-chart',
			title: { text: 'GDP Growth 2000–2024', real: true },
			type_label: 'Chart',
			date: { value: '2024' },
		});
	}

	function composedTitleVM() {
		return ImageViewModel.from({
			type: 'image',
			id: 'map-voting-districts',
			title: { text: 'Voting District Map for the 2024 General Election', real: false },
			type_label: 'Map',
			date: { value: '2024-10' },
			hereinafter: 'Voting District Map'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-image', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Migrant Mother (standalone photograph with author)" args={{ entryKey: 'dorothea-lange-migrant-mother', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={standalonePhotoVM()} {...args} />
	{/snippet}
</Story>

<Story name="Figure (no date)" args={{ entryKey: 'census-fig-2', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={figureVM()} {...args} />
	{/snippet}
</Story>

<Story name="Chart" args={{ entryKey: 'gdp-chart', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={chartVM()} {...args} />
	{/snippet}
</Story>

<Story name="Bibliographer-composed title (real = false)" args={{ entryKey: 'map-voting-districts', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={composedTitleVM()} {...args} />
	{/snippet}
</Story>
