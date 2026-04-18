<!--
  ProvisionHistoryList.svelte
  List manager for `ProvisionHistory[]`.  Used by @constitution,
  @statute (section_histories), @rule (rule_histories), and @modelcode.

  Props
  ─────
  value   ProvisionHistory[]  bindable; defaults to []
  label   string              section heading label
-->
<script lang="ts">
  import type { ProvisionHistory } from '$lib/types';
  import ProvisionHistoryField from './ProvisionHistoryField.svelte';

  interface Props {
    value?: ProvisionHistory[];
    label?: string;
  }

  let {
    value = $bindable<ProvisionHistory[]>([]),
    label = 'Provision histories',
  }: Props = $props();

  function add() {
    value = [...(value ?? []), { locator: '' }];
  }

  function remove(i: number) {
    value = (value ?? []).filter((_, idx) => idx !== i);
  }
</script>

<div class="provision-history-list space-y-3">
  <div class="flex items-center justify-between">
    <span class="text-sm font-medium">{label}</span>
    <button class="btn btn-sm variant-ghost-surface" type="button" onclick={add}>
      + Add provision
    </button>
  </div>

  {#if value && value.length > 0}
    <div class="space-y-2">
      {#each value as _, i (i)}
        <ProvisionHistoryField
          bind:value={value[i]}
          index={i}
          onremove={() => remove(i)}
        />
      {/each}
    </div>
  {:else}
    <p class="text-sm text-surface-400 italic py-1">No provision histories recorded.</p>
  {/if}
</div>
