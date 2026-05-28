<!--
  EmojiEntry.svelte
  Entry-type form for `@emoji` (R18) on the draft-2 shape.

  Fields:
    Identity     — unicode, official_name, variation, omitted
    Cross-cutting — hereinafter, language, name_translation, tribal_citation,
                    org_doc_symbol, org_sales_number
    Incoming relations — read-only chip panel

  Props
  ─────
  viewModel        EmojiViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { EmojiViewModel } from '$lib/models/EmojiViewModel.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: EmojiViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="emoji-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@emoji</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R18</span>
	</header>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<label class="label text-sm">
			<span>Unicode code point <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="U+1F44D · U+2764 U+FE0F U+200D U+1F525"
				bind:value={viewModel.unicode}
			/>
			<p class="mt-1 text-xs text-surface-400">Full Unicode sequence; include variation selectors if part of the canonical form.</p>
		</label>

		<label class="label text-sm">
			<span>Official name <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="THUMBS UP SIGN · HEART ON FIRE"
				bind:value={viewModel.official_name}
			/>
			<p class="mt-1 text-xs text-surface-400">Unicode official name, all caps as listed in the Unicode Character Database.</p>
		</label>

		<label class="label text-sm">
			<span>Variation</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="text presentation · emoji presentation"
				bind:value={viewModel.variation}
			/>
			<p class="mt-1 text-xs text-surface-400">Describe the variation selector applied, if any.</p>
		</label>

		<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none">
			<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.omitted} />
			<span>
				Omitted
				<span class="font-normal text-surface-400">— emoji was removed or not rendered in the cited context</span>
			</span>
		</label>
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
				placeholder="English translation of non-English name"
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
