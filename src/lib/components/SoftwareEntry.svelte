<!--
  SoftwareEntry.svelte
  Entry-type form for `@software` (R18) on the draft-2 shape.

  Fields:
    Identity     — developer, name, version, platform
    Cross-cutting — hereinafter, language, name_translation, tribal_citation,
                    org_doc_symbol, org_sales_number
    Incoming relations — read-only chip panel (@EmulatedVia)

  Props
  ─────
  viewModel        SoftwareViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { SoftwareViewModel } from '$lib/models/SoftwareViewModel.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: SoftwareViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="software-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@software</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R18</span>
	</header>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<label class="label text-sm">
			<span>Developer</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Microsoft · Apple · Free Software Foundation"
				bind:value={viewModel.developer}
			/>
			<p class="mt-1 text-xs text-surface-400">Organization or individual who created the software. Omit for open-source projects without a clear institutional author.</p>
		</label>

		<label class="label text-sm">
			<span>Name <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Word · Emacs · Photoshop"
				bind:value={viewModel.name}
			/>
		</label>

		<label class="label text-sm">
			<span>Version</span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="365 · 29.1 · 2024.0"
				bind:value={viewModel.version}
			/>
		</label>

		<label class="label text-sm">
			<span>Platform</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Windows · macOS · Linux · iOS"
				bind:value={viewModel.platform}
			/>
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
