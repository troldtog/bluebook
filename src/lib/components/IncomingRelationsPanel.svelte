<!--
  IncomingRelationsPanel.svelte

  Read-only display of relation entries whose target endpoint is `entryKey`.
  Each row is a clickable chip; clicking calls `onOpenRelation(relationKey)`
  which the workspace shell (out of scope this pass) wires to its overlay
  opener.  Stories stub the callback with Storybook's `action()` logger.

  Inverse edges only — outgoing relations live on a separate panel.

  Props
  ─────
  entryKey         BibKey                                  the entry being viewed
  lookup           BibLookup                               label + relation resolver
  onOpenRelation   (relationKey: BibKey) => void           optional click handler
  title            string                                  section header label
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup, RelationSummary } from '$lib/models/BibLookup';

	interface Props {
		entryKey: BibKey;
		lookup: BibLookup;
		onOpenRelation?: (relationKey: BibKey) => void;
		title?: string;
	}

	let { entryKey, lookup, onOpenRelation, title = 'Incoming relations' }: Props = $props();

	let relations = $derived<RelationSummary[]>(lookup.relationsTargeting(entryKey));
</script>

<section class="incoming-relations-panel space-y-3">
	<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">
		{title}
	</h3>

	{#if relations.length === 0}
		<p class="text-sm text-surface-400 italic">(no incoming relations)</p>
	{:else}
		<ul class="space-y-1.5">
			{#each relations as rel (rel.relationKey)}
				<li>
					<button
						class="relation-chip flex w-full items-center gap-2 rounded border border-surface-300/40 px-2 py-1.5 text-left transition-colors hover:border-primary-500/60 hover:bg-primary-500/5"
						type="button"
						aria-label="Open relation {rel.relationType} → {rel.otherEndpointLabel}"
						onclick={() => onOpenRelation?.(rel.relationKey)}
					>
						<span
							class="variant-soft-tertiary chip flex-shrink-0 px-1.5 py-0.5 font-mono text-[0.65rem] tracking-wider uppercase"
						>
							{rel.relationType.replace(/^@/, '')}
						</span>
						<span class="text-sm font-medium text-surface-700 dark:text-surface-200">
							{rel.connectorLabel}
						</span>
						<span class="min-w-0 flex-1 truncate text-sm italic">
							{rel.otherEndpointLabel}
						</span>
						<span class="flex-shrink-0 text-xs text-surface-400 select-none" aria-hidden="true">
							↗
						</span>
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</section>
