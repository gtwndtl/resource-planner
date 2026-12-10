import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const plannerTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#f1f6f3',
      100: '#dfebe5',
      200: '#bfd3ca',
      300: '#9bb8ac',
      400: '#75988a',
      500: '#577f70',
      600: '#3e6658',
      700: '#253b46',
      800: '#20323b',
      900: '#192830',
      950: '#101d23',
    },
    colorScheme: {
      light: {
        primary: {
          color: '{primary.700}',
          hoverColor: '{primary.800}',
          activeColor: '{primary.900}',
          contrastColor: '#fff',
        },
      },
    },
  },
});
