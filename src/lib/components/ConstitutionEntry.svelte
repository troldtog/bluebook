<!--
  ConstitutionEntry.svelte
  Entry-type form for `@constitution` (R11) on the draft-2 shape.

  Work-intrinsic fields only:
    Identity     — jurisdiction (FragmentRef), nongovernmental
    Status       — in_force, adoption_year (COND), provision_year
    Cross-cutting — hereinafter, url + archival_method (COND), language,
                    name_translation, tribal_citation, org_doc_symbol,
                    org_sales_number
    Incoming relations — read-only chip panel; clicking a chip emits
                          onOpenRelation(relationKey)

  Relational fields previously inlined on this entry (provision_histories,
  database_source) now live on @Treatment.@Amended / @Repealed and
  @AccessedVia relation entries respectively; this component does not author
  them — the workspace shell opens a separate relation editor.

  Props
  ─────
  viewModel        ConstitutionViewModel
  lookup           BibLookup
  entryKey         BibKey                              key used to look up incoming relations
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { ConstitutionViewModel } from '$lib/models/ConstitutionViewModel.svelte';
	import DateField from './DateField.svelte';
	import FragmentRefField from './FragmentRefField.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: ConstitutionViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="constitution-entry space-y-0 divide-y divide-surface-300/40">
	<!-- Entry type badge -->
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@constitution</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R11</span>
	</header>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<FragmentRefField value={viewModel.jurisdiction} label="Jurisdiction" {lookup} required />

		<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none">
			<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.nongovernmental} />
			<span>
				Nongovernmental
				<span class="font-normal text-surface-400">— use T6 abbreviation instead of T10</span>
			</span>
		</label>
	</section>

	<!-- Status -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Status</h3>

		<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none">
			<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.in_force} />
			<span class="font-medium">Currently in force</span>
		</label>

		{#if viewModel.requiresAdoptionYear}
			<div class="space-y-1 border-l-2 border-warning-500/40 pl-5">
				<DateField label="Adoption year" required model={viewModel.adoptionYearVM} />
				<p class="text-xs text-surface-400">
					Required when the constitution is no longer in force.
				</p>
			</div>
		{/if}

		<DateField label="Provision year" model={viewModel.provisionYearVM} />
	</section>

	<!-- Cross-cutting -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Cross-cutting</h3>

		<label class="label text-sm">
			<span>Hereinafter</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="short form for subsequent citations"
				bind:value={viewModel.hereinafter}
			/>
		</label>

		<label class="label text-sm">
			<span>URL</span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="https://"
				bind:value={viewModel.url}
			/>
		</label>

		{#if viewModel.requiresArchivalMethod}
			<label class="label border-l-2 border-warning-500/40 pl-4 text-sm">
				<span>
					Archival method
					<span class="text-error-500" aria-hidden="true">*</span>
					<span class="font-normal text-surface-400">— required when URL is populated</span>
				</span>
				<select class="select text-sm" bind:value={viewModel.archival_method}>
					<option value={undefined}>Select method…</option>
					<option value="tool">tool — archive URL appended in brackets</option>
					<option value="on_file">on_file — saved copy location parenthetical</option>
				</select>
			</label>
		{/if}

		<label class="label text-sm">
			<span>Language <span class="font-normal text-surface-400">(ISO 639-1)</span></span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="de · fr · zh · ko"
				bind:value={viewModel.language}
			/>
			<p class="mt-1 text-xs text-surface-400">
				Drives R20.2.3 first-use [abbreviation] expansion and T2 rendering overrides. Omit for
				English sources.
			</p>
		</label>

		<label class="label text-sm">
			<span>Name translation</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="English translation of non-English name"
				bind:value={viewModel.name_translation}
			/>
			<p class="mt-1 text-xs text-surface-400">
				Rendered in brackets after primary name per R20.2.2. Proper nouns transliterated, not
				translated (R20.2.4(b)).
			</p>
		</label>

		<label class="label text-sm">
			<span>Tribal citation</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Tribal Nation's own citation format"
				bind:value={viewModel.tribal_citation}
			/>
			<p class="mt-1 text-xs text-surface-400">
				When populated, renders as primary citation; Bluebook form follows in square brackets
				(R22.2).
			</p>
		</label>

		<label class="label text-sm">
			<span>Org. document symbol</span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="A/56/PV.1 · WT/DS152/R"
				bind:value={viewModel.org_doc_symbol}
			/>
		</label>

		<label class="label text-sm">
			<span>Org. sales number</span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="E.80.XVI.3"
				bind:value={viewModel.org_sales_number}
			/>
		</label>
	</section>

	<!-- Incoming relations -->
	<section class="py-5">
		<IncomingRelationsPanel {entryKey} {lookup} {onOpenRelation} />
	</section>
</div>
