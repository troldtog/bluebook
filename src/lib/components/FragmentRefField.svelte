<!--
  FragmentRefField.svelte

  Read-only chip + stubbed "change" button for a fragment reference (e.g.
  @constitution.jurisdiction → JurisdictionFragment, @statute.pincite_scheme →
  TextLocator scheme).  The fragment picker UI doesn't exist yet; this atom
  is the placeholder that lives where the picker will eventually mount.

  Resolves the chip label via BibLookup so the same fragment edited elsewhere
  in the document re-renders here.  Clicks on the "change" button invoke
  `onChange` if provided; the workspace shell (out of scope) will hand off
  to whatever picker we land on.

  Props
  ─────
  value     BibKey | undefined  the referenced fragment key; undefined = unset
  label     string              field label
  lookup    BibLookup           label resolver
  onChange  () => void          optional; invoked on "change" click
  required  boolean             marks the field; renders a red error chip when unset
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';

	interface Props {
		value: BibKey | undefined;
		label: string;
		lookup: BibLookup;
		onChange?: () => void;
		required?: boolean;
	}

	let { value, label, lookup, onChange, required = false }: Props = $props();

	let resolvedLabel = $derived(value ? lookup.getLabel(value) : undefined);
	let isMissing = $derived(required && !value);
</script>

<div class="fragment-ref-field space-y-1.5">
	<span class="block text-sm font-medium">
		{label}{#if required}<span class="ml-0.5 text-error-500" aria-hidden="true">*</span>{/if}
	</span>

	<div class="flex flex-wrap items-center gap-2">
		{#if resolvedLabel}
			<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">
				{resolvedLabel}
			</span>
			<span class="text-xs text-surface-400">
				↳ <code class="font-mono">{value}</code>
			</span>
		{:else if isMissing}
			<span class="variant-soft-error chip px-2 py-0.5 font-mono text-xs italic">
				unset (required)
			</span>
		{:else}
			<span class="text-sm text-surface-400 italic">— unset —</span>
		{/if}

		<button
			class="variant-ghost-surface btn btn-sm text-xs"
			type="button"
			aria-label="Open fragment picker (stub)"
			title="Fragment picker not yet implemented"
			onclick={onChange}
		>
			change…
		</button>
	</div>
</div>
