<!--
  StatuteEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import StatuteEntry from './StatuteEntry.svelte';
	import { StatuteViewModel } from '$lib/models/StatuteViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Statute',
		component: StatuteEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	// ── Mock graphs ────────────────────────────────────────────────────────

	const baseLookup = new MockBibLookup({
		entries: {
			'scheme-usc-section': { label: 'U.S.C. section scheme' }
		}
	});

	const graphWithRelations = new MockBibLookup({
		entries: {
			'scheme-usc-section': { label: 'U.S.C. section scheme' },
			'civil-rights-act-1964': { label: 'Civil Rights Act of 1964' },
			'usc-frag': { label: 'U.S.C.' },
			'griggs-v-duke-power': { label: 'Griggs v. Duke Power Co., 401 U.S. 424 (1971)' }
		},
		relations: [
			{ type: '@Codified', source: 'civil-rights-act-1964', target: 'usc-frag' },
			{
				type: '@InterpretedIn',
				source: 'civil-rights-act-1964',
				target: 'griggs-v-duke-power',
				inverseConnectorLabel: 'Interpreted in'
			}
		]
	});

	// ── Story view-models ──────────────────────────────────────────────────

	function emptyVM() {
		const vm = new StatuteViewModel();
		vm.id = 'untitled-statute';
		return vm;
	}

	function civilRightsActVM() {
		return StatuteViewModel.from({
			type: 'statute',
			id: 'civil-rights-act-1964',
			statute_name: 'Civil Rights Act of 1964',
			statute_abbreviation: 'CRA',
			pincite_scheme: 'scheme-usc-section',
			hereinafter: 'CRA'
		});
	}

	function bgbVM() {
		return StatuteViewModel.from({
			type: 'statute',
			id: 'bgb',
			statute_name: 'Bürgerliches Gesetzbuch',
			statute_abbreviation: 'BGB',
			language: 'de',
			name_translation: 'German Civil Code'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-statute', lookup: baseLookup }}>
	{#snippet template(args)}
		<StatuteEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story
	name="Civil Rights Act of 1964 (populated)"
	args={{ entryKey: 'civil-rights-act-1964', lookup: baseLookup }}
>
	{#snippet template(args)}
		<StatuteEntry viewModel={civilRightsActVM()} {...args} />
	{/snippet}
</Story>

<Story name="BGB (non-English)" args={{ entryKey: 'bgb', lookup: baseLookup }}>
	{#snippet template(args)}
		<StatuteEntry viewModel={bgbVM()} {...args} />
	{/snippet}
</Story>

<Story
	name="With incoming relations"
	args={{ entryKey: 'civil-rights-act-1964', lookup: graphWithRelations }}
>
	{#snippet template(args)}
		<StatuteEntry viewModel={civilRightsActVM()} {...args} />
	{/snippet}
</Story>
