<!--
  TVSeriesEntry.svelte
  Entry-type form for `@tvseries` (R18) on the draft-2 shape.

  Fields:
    Identity     — title, episode_title, distributor, date + date_type (aired | released | accessed)
    Cross-cutting — hereinafter, language, name_translation, tribal_citation,
                    org_doc_symbol, org_sales_number
    Incoming relations — read-only chip panel

  Props
  ─────
  viewModel        TVSeriesViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { TVSeriesViewModel } from '$lib/models/TVSeriesViewModel.svelte';
	import DateField from './DateField.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: TVSeriesViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="tvseries-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@tvseries</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R18</span>
	</header>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<label class="label text-sm">
			<span>Series title <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Breaking Bad · Succession · The Crown"
				bind:value={viewModel.title}
			/>
		</label>

		<label class="label text-sm">
			<span>Episode title</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Ozymandias · Connor's Wedding"
				bind:value={viewModel.episode_title}
			/>
			<p class="mt-1 text-xs text-surface-400">Populate only when citing a specific episode.</p>
		</label>

		<label class="label text-sm">
			<span>Distributor <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Netflix · HBO · AMC"
				bind:value={viewModel.distributor}
			/>
		</label>

		<div class="space-y-1.5">
			<DateField label="Date" required model={viewModel.dateVM} />
			<div class="flex gap-4 text-sm pt-1">
				{#each [
					{ value: 'aired',    label: 'Aired' },
					{ value: 'released', label: 'Released' },
					{ value: 'accessed', label: 'Accessed' },
				] as opt}
					<label class="flex cursor-pointer items-center gap-1.5 select-none">
						<input
							class="radio"
							type="radio"
							name="tvseries-date-type-{entryKey}"
							value={opt.value}
							bind:group={viewModel.date_type}
						/>
						<span class="text-sm">{opt.label}</span>
					</label>
				{/each}
			</div>
			<p class="text-xs text-surface-400">
				{#if viewModel.date_type === 'aired'}Broadcast air date.
				{:else if viewModel.date_type === 'released'}Streaming or physical release date.
				{:else}Fallback when release/air date is not determinable.{/if}
			</p>
		</div>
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
			<span>Language <span class="font-normal text-surface-400">(ISO 639-1)</span></span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="de · fr · zh · ko"
				bind:value={viewModel.language}
			/>
		</label>

		<label class="label text-sm">
			<span>Name translation</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="English translation of non-English title"
				bind:value={viewModel.name_translation}
			/>
		</label>

		<label class="label text-sm">
			<span>Tribal citation</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Tribal Nation's own citation format"
				bind:value={viewModel.tribal_citation}
			/>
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
