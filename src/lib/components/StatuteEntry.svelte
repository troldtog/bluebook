<!--
  StatuteEntry.svelte
  Entry-type form for `@statute` (R12) on the draft-2 shape.

  Work-intrinsic fields only:
    Identity        — statute_name, statute_abbreviation, cite_by_name
    Pincite scheme  — pincite_scheme (FragmentRef → @scheme entry)
    Cross-cutting   — hereinafter, url + archival_method (COND), language,
                      name_translation, tribal_citation, org_doc_symbol,
                      org_sales_number
    Incoming relations — read-only chip panel

  Relational fields previously inlined on this entry (citations,
  section_histories) now live on @Codified / @Superseded /
  @WillBeCodified / @Treatment.@Amended / @Repealed relation entries.

  Props
  ─────
  viewModel        StatuteViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { StatuteViewModel } from '$lib/models/StatuteViewModel.svelte';
	import FragmentRefField from './FragmentRefField.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: StatuteViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="statute-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@statute</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R12</span>
	</header>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<label class="label text-sm">
			<span>Statute name</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Civil Rights Act of 1964 · Bürgerliches Gesetzbuch"
				bind:value={viewModel.statute_name}
			/>
			<p class="mt-1 text-xs text-surface-400">Full form. For tribal codes, never abbreviated.</p>
		</label>

		<label class="label text-sm">
			<span>Statute abbreviation</span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="BGB · C. civ."
				bind:value={viewModel.statute_abbreviation}
			/>
			<p class="mt-1 text-xs text-surface-400">
				Short form. Non-English language triggers first-use [abbreviation] expansion (R20.2.3).
			</p>
		</label>

		<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none">
			<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.cite_by_name} />
			<span>
				Cite by name
				<span class="font-normal text-surface-400"
					>— prefer name-form citation over codified-locator form</span
				>
			</span>
		</label>
	</section>

	<!-- Pincite scheme -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Pincite scheme</h3>

		<FragmentRefField value={viewModel.pincite_scheme} label="Section scheme" {lookup} />
		<p class="text-xs text-surface-400">
			Reference to a section-shaped TextLocator scheme on the @scheme registry. Survives
			codification context so internal section numbers (e.g. § 301(a)) surface alongside the
			codified locator at U.S.C.
		</p>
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
		</label>

		<label class="label text-sm">
			<span>Name translation</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="English translation of non-English statute name"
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
