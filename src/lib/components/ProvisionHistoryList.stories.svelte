<!--
  ProvisionHistoryList.stories.svelte
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import ProvisionHistoryList from './ProvisionHistoryList.svelte';
 
  const { Story } = defineMeta({
    title: 'Atoms/ProvisionHistoryList',
    component: ProvisionHistoryList,
    tags: ['autodocs'],
  });
</script>
 
<!-- Empty — no histories yet -->
<Story name="Empty" args={{ label: 'Provision histories', value: [] }}>
  {#snippet template(args)}
    <ProvisionHistoryList {...args} />
  {/snippet}
</Story>
 
<!-- Single entry — a straightforward repeal -->
<Story
  name="Single entry"
  args={{ label: 'Provision histories', value: [{ locator: 'amend. XVIII', repeal_year: '1933' }] }}
>
  {#snippet template(args)}
    <ProvisionHistoryList {...args} />
  {/snippet}
</Story>
 
<!-- Multiple entries — US Constitution First + Fourteenth amendments -->
<Story
  name="Multiple entries"
  args={{
    label: 'Provision histories',
    value: [
      { locator: 'amend. I' },
      { locator: 'amend. XIV', amendment_year: '1868' },
      {
        locator: 'art. I, § 8, cl. 3',
        related_authority: { connector: 'construed in', authority: 'wickard-v-filburn' },
      },
    ],
  }}
>
  {#snippet template(args)}
    <ProvisionHistoryList {...args} />
  {/snippet}
</Story>