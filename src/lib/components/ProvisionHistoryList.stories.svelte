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
<Story name="Empty">
  <ProvisionHistoryList label="Provision histories" value={[]} />
</Story>

<!-- Single entry — a straightforward repeal -->
<Story name="Single entry">
  <ProvisionHistoryList
    label="Provision histories"
    value={[{ locator: 'amend. XVIII', repeal_year: '1933' }]}
  />
</Story>

<!-- Multiple entries — US Constitution First + Fourteenth amendments -->
<Story name="Multiple entries">
  <ProvisionHistoryList
    label="Provision histories"
    value={[
      { locator: 'amend. I' },
      { locator: 'amend. XIV', amendment_year: '1868' },
      {
        locator: 'art. I, § 8, cl. 3',
        related_authority: { connector: 'construed in', authority: 'wickard-v-filburn' },
      },
    ]}
  />
</Story>
