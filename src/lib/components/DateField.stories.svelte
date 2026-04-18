<!--
  DateField.stories.svelte
  Covers: empty, year-only, full ISO date, with timestamp, disabled.
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import DateField from './DateField.svelte';

  const { Story } = defineMeta({
    title: 'Atoms/DateField',
    component: DateField,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: {
          component:
            'Controlled editor for the `Date` struct (core_types.ts). ' +
            'Emits `undefined` when the date string is cleared.',
        },
      },
    },
  });
</script>

<!-- Empty / default state -->
<Story name="Empty" args={{ label: 'Date' }}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Year-only -->
<Story name="Year only (required)" args={{ label: 'Adoption year', required: true, value: { value: '1789' } }}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Full ISO date; typical when in DB -->
<Story name="Full date" args={{ label: 'Filing date', value: { value: '2024-03-15' } }}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- With timestamp; mandatory for listserv and social media -->
<Story name="With timestamp (required)" args={{ label: 'Posted', showTimestamp: true, required: true, value: { value: '2024-11-07', timestamp: '09:14 EST' } }}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Custom hint overriding the default -->
<Story name="Custom hint">
  <DateField
    label="Date signed"
    hint="Enter the date the treaty was signed, not ratified."
    value={{ value: '1994-10-31' }}
  />
</Story>

<!-- Disabled -->
<Story name="Disabled" args={{ label: 'Date', disabled: true, value: { value: '1988-06-01' } }}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>