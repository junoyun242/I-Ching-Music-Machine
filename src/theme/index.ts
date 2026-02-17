import { createTheme, type MantineColorsTuple } from '@mantine/core';

const neonOrange: MantineColorsTuple = [
  '#fff4e6',
  '#ffe3c0',
  '#ffc078',
  '#ff9933',
  '#ff6600',
  '#e65c00',
  '#cc5200',
  '#994000',
  '#663300',
  '#332000',
];

export const theme = createTheme({
  primaryColor: 'neonOrange',
  colors: {
    neonOrange,
  },
  fontFamily: '"Space Mono", monospace',
  headings: {
    fontFamily: '"Orbitron", sans-serif',
  },
  components: {
    Button: {
      defaultProps: {
        radius: 'xs',
      },
    },
    Select: {
      defaultProps: {
        radius: 'xs',
      },
    },
  },
});
