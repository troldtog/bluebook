<!--
  ConstitutionEntry.stories.svelte

  Exercises the draft-2 constitution form on a mock graph; the
  "With incoming relations" story is the one that surfaces the inverse-edge
  chip panel — clicking a chip logs an `open-relation` action.
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import ConstitutionEntry from './ConstitutionEntry.svelte';
	import { ConstitutionViewModel } from '$lib/models/ConstitutionViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Constitution',
		component: ConstitutionEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	// ── Mock graphs ────────────────────────────────────────────────────────

	const baseLookup = new MockBibLookup({
		entries: {
			'jurisdiction-us': { label: 'U.S.' },
			'jurisdiction-de': { label: 'Germany' },
			'jurisdiction-isleta': { label: 'Pueblo de Isleta' },
			'jurisdiction-confed': { label: 'Confederate States of America' }
		}
	});

	const graphWithRelations = new MockBibLookup({
		entries: {
			'jurisdiction-us': { label: 'U.S.' },
			'us-const': { label: 'U.S. Const.' },
			'amend-18': { label: 'U.S. Const. amend. XVIII (1919)' },
			'amend-21': { label: 'U.S. Const. amend. XXI (1933)' },
			'heinonline-platform': { label: 'HeinOnline' }
		},
		relations: [
			{ type: '@Repealed', source: 'amend-18', target: 'us-const' },
			{ type: '@Amended', source: 'amend-21', target: 'us-const' },
			{ type: '@AccessedVia', source: 'us-const', target: 'heinonline-platform' }
		]
	});

	// ── Story view-models ──────────────────────────────────────────────────

	function emptyVM() {
		const vm = new ConstitutionViewModel();
		vm.id = 'untitled-constitution';
		return vm;
	}

	function usConstVM() {
		return ConstitutionViewModel.from({
			type: 'constitution',
			id: 'us-const',
			jurisdiction: 'jurisdiction-us',
			in_force: true,
			hereinafter: 'U.S. Const.'
		});
	}

	function repealedVM() {
		return ConstitutionViewModel.from({
			type: 'constitution',
			id: 'csa-const-1861',
			jurisdiction: 'jurisdiction-confed',
			in_force: false,
			adoption_year: { value: '1861' }
		});
	}

	function tribalVM() {
		return ConstitutionViewModel.from({
			type: 'constitution',
			id: 'isleta-const',
			jurisdiction: 'jurisdiction-isleta',
			in_force: true,
			tribal_citation: 'Pueblo de Isleta Const.',
			language: 'tiwa',
			name_translation: 'Constitution of the Pueblo of Isleta'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-constitution', lookup: baseLookup }}>
	{#snippet template(args)}
		<ConstitutionEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="U.S. Constitution (in force)" args={{ entryKey: 'us-const', lookup: baseLookup }}>
	{#snippet template(args)}
		<ConstitutionEntry viewModel={usConstVM()} {...args} />
	{/snippet}
</Story>

<Story name="Repealed (in_force = false)" args={{ entryKey: 'csa-const-1861', lookup: baseLookup }}>
	{#snippet template(args)}
		<ConstitutionEntry viewModel={repealedVM()} {...args} />
	{/snippet}
</Story>

<Story name="Tribal" args={{ entryKey: 'isleta-const', lookup: baseLookup }}>
	{#snippet template(args)}
		<ConstitutionEntry viewModel={tribalVM()} {...args} />
	{/snippet}
</Story>

<Story name="With incoming relations" args={{ entryKey: 'us-const', lookup: graphWithRelations }}>
	{#snippet template(args)}
		<ConstitutionEntry viewModel={usConstVM()} {...args} />
	{/snippet}
</Story>
