<!--
  IncomingRelationsPanel.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Atoms/IncomingRelationsPanel',
		component: IncomingRelationsPanel,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	// Empty graph — entryKey has no incoming edges.
	const emptyLookup = new MockBibLookup({
		entries: { subject: { label: 'Subject Entry' } }
	});

	// Single incoming relation.
	const singleLookup = new MockBibLookup({
		entries: {
			'us-const': { label: 'U.S. Const.' },
			'amend-18': { label: 'U.S. Const. amend. XVIII' }
		},
		relations: [{ type: '@Repealed', source: 'amend-18', target: 'us-const' }]
	});

	// Multiple, mixed-type incoming relations.
	const multiLookup = new MockBibLookup({
		entries: {
			'us-const': { label: 'U.S. Const.' },
			'amend-18': { label: 'U.S. Const. amend. XVIII (1919)' },
			'amend-21': { label: 'U.S. Const. amend. XXI (1933)' },
			'wickard-v-filburn': { label: 'Wickard v. Filburn, 317 U.S. 111 (1942)' },
			'heinonline-us-const': { label: 'HeinOnline' }
		},
		relations: [
			{ type: '@Repealed', source: 'amend-18', target: 'us-const' },
			{ type: '@Amended', source: 'amend-21', target: 'us-const' },
			{
				type: '@InterpretedIn',
				source: 'us-const',
				target: 'wickard-v-filburn',
				// Note: relation flows U.S. Const. → Wickard; for the panel to surface
				// Wickard, swap perspective by listing as a relation targeting us-const.
				inverseConnectorLabel: 'Interpreted in'
			},
			{ type: '@AccessedVia', source: 'us-const', target: 'heinonline-us-const' }
		]
	});
</script>

<Story name="Empty" args={{ entryKey: 'subject', lookup: emptyLookup }}>
	{#snippet template(args)}
		<IncomingRelationsPanel {...args} />
	{/snippet}
</Story>

<Story name="Single relation" args={{ entryKey: 'us-const', lookup: singleLookup }}>
	{#snippet template(args)}
		<IncomingRelationsPanel {...args} />
	{/snippet}
</Story>

<Story name="Multiple mixed-type" args={{ entryKey: 'us-const', lookup: multiLookup }}>
	{#snippet template(args)}
		<IncomingRelationsPanel {...args} />
	{/snippet}
</Story>
