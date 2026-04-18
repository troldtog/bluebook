<!--
  DateField.stories.svelte
  Uses {#snippet template(args)} pattern throughout to avoid double-render.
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
            'Progressive-precision date editor. Builds a `BibDate` struct ' +
            '(ISO 8601 value + optional timestamp) from structured inputs. ' +
            'Use + to expand precision, − to collapse it.',
        },
      },
    },
  });
</script>

<!-- Year only — starting state for most entry types -->
<Story name="Year only" args={{ label: 'Date', required: true }}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Pre-populated year -->
<Story name="Pre-populated: year" args={{ label: 'Date', value: { value: '1789' } }}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Day precision — statute enacted date, case decided date -->
<Story name="Day precision" args={{ label: 'Filing date', value: { value: '2024-03-15' } }}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Minute precision — online source, social media post -->
<Story
  name="Minute precision (with TZ)"
  args={{ label: 'Posted', value: { value: '2024-11-07', timestamp: '09:14 EST' } }}
>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Second precision — listserv message with full timestamp -->
<Story
  name="Second precision"
  args={{ label: 'Sent', value: { value: '2023-06-01', timestamp: '14:32:08 UTC' } }}
>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Disabled -->
<Story name="Disabled" args={{ label: 'Date', disabled: true, value: { value: '1988-06-01' } }}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>
