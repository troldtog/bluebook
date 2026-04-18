import type { Preview } from '@storybook/sveltekit';
import Skeletor from '../src/stories/Skeletor.svelte';
import '../src/routes/layout.css';

const preview: Preview = {
  globalTypes: {
    lighting: {
      description: 'Lighting mode for components',
      toolbar: {
        // The label to show for this toolbar item
        title: 'Lighting',
        icon: 'sun',
        // Array of plain string values or MenuItem shape (see below)
        items: ['light', 'dark'],
        // Change title based on selected value (recommended for consistency with the Storybook UI)
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Skeleton Theming Choice',
      toolbar: {
        // The label to show for this toolbar item
        title: 'Theme',
        icon: 'paintbrush',
        // Array of plain string values or MenuItem shape (see below)
        items: ['skeleton', 'cerberus'],
        // Change title based on selected value (recommended for consistency with the Storybook UI)
        dynamicTitle: true,
      },
    }
  },
  initialGlobals: {
    theme: 'skeleton',
    lighting: 'light',
  },
  decorators: [
    (story, { globals }) => {
      const { theme, lighting } = globals;
      return {
        Component: Skeletor,
        props: {
          dataTheme: theme,
          lightingMode: lighting,
          children: story
        },
      };
    }],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;