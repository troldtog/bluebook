<!--
  OnlineEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import OnlineEntry from './OnlineEntry.svelte';
	import { OnlineViewModel } from '$lib/models/OnlineViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Online',
		component: OnlineEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup();

	const graphWithRelations = new MockBibLookup({
		entries: {
			'permacc-vault': { label: 'Perma.cc' }
		},
		relations: [
			{ type: '@PreservedAt', source: 'doj-press-release', target: 'permacc-vault', inverseConnectorLabel: 'Preserved at' }
		]
	});

	function emptyVM() {
		const vm = new OnlineViewModel();
		vm.id = 'untitled-online';
		return vm;
	}

	function govAgencyVM() {
		return OnlineViewModel.from({
			type: 'online',
			id: 'doj-press-release',
			site_title: 'U.S. Department of Justice',
			subdivision_title: 'Office of Public Affairs',
			title: {
				text: 'Justice Department Announces Resolution of Civil Rights Investigation',
				real: true
			},
			date: { value: '2024-06-12' },
			url: 'https://www.justice.gov/opa/pr/example'
		});
	}

	function blogPostVM() {
		return OnlineViewModel.from({
			type: 'online',
			id: 'volokh-post',
			author: { parties: [{ full_name: 'Eugene Volokh' }] },
			site_title: 'The Volokh Conspiracy',
			subdivision_title: 'Blog',
			title: {
				text: 'On the First Amendment and Social Media Platforms',
				real: true
			},
			date: { value: '2023-11-15' },
			url: 'https://reason.com/volokh/example'
		});
	}

	function institutionalVM() {
		return OnlineViewModel.from({
			type: 'online',
			id: 'brookings-report',
			author: {
				institution: { subdivisions: ['Economic Studies', 'Brookings Institution'] }
			},
			site_title: 'Brookings Institution',
			title: {
				text: 'The Economic Effects of Federal Tax Policy',
				real: true
			},
			date: { value: '2024' },
			url: 'https://www.brookings.edu/research/example'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-online', lookup: baseLookup }}>
	{#snippet template(args)}
		<OnlineEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="DOJ press release (no individual author)" args={{ entryKey: 'doj-press-release', lookup: baseLookup }}>
	{#snippet template(args)}
		<OnlineEntry viewModel={govAgencyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Blog post (individual author)" args={{ entryKey: 'volokh-post', lookup: baseLookup }}>
	{#snippet template(args)}
		<OnlineEntry viewModel={blogPostVM()} {...args} />
	{/snippet}
</Story>

<Story name="Institutional report (institutional author)" args={{ entryKey: 'brookings-report', lookup: baseLookup }}>
	{#snippet template(args)}
		<OnlineEntry viewModel={institutionalVM()} {...args} />
	{/snippet}
</Story>

<Story name="DOJ press release (with @PreservedAt relation)" args={{ entryKey: 'doj-press-release', lookup: graphWithRelations }}>
	{#snippet template(args)}
		<OnlineEntry viewModel={govAgencyVM()} {...args} />
	{/snippet}
</Story>
