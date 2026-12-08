import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const plannerTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#eef4ff',
      100: '#dce8ff',
      200: '#bfd4fc',
      300: '#99b9f1',
      400: '#7098df',
      500: '#4f78c5',
      600: '#365da8',
      700: '#284b8f',
      800: '#223e75',
      900: '#1d325d',
      950: '#142340',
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
