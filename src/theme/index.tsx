import {
  MD3LightTheme as DefaultTheme,
  MD3TypescaleKey,
  configureFonts,
} from 'react-native-paper';
import { MD3Colors } from 'react-native-paper/lib/typescript/types';

const colors = {
  5: '#027AFF',
  10: '#FFFFFF',
  20: '#EF8C37',
  30: '#D0D5DD',
  40: '#000000',
  50: '#33691E',
  60: '#0A1429',
  70: '#EF8C37',
  75: '#959FA3',
  76: '#D3D2D3',
  77: '#101828',
  78: '#9D29E3',
  79: '#D3D2D3',
  80: '#101828',
  81: '#064CCE',
  82: '#32CEC1',
  83: '#1967D2',
  84: '#A3A9B6',
  85: '#86a331',
  86: '#666666',
  87: '#D3D2D3',
};

const fontName = 'WorkSans';

const fontConfig: Partial<Record<MD3TypescaleKey, any>> = {
  displayLarge: { fontFamily: fontName },
  displayMedium: { fontFamily: fontName },
  displaySmall: { fontFamily: fontName },
  headlineLarge: { fontFamily: fontName },
  headlineMedium: { fontFamily: fontName },
  headlineSmall: { fontFamily: fontName },
  titleLarge: { fontFamily: fontName },
  titleMedium: { fontFamily: fontName },
  titleSmall: { fontFamily: fontName },
  labelLarge: { fontFamily: fontName },
  labelMedium: { fontFamily: fontName },
  labelSmall: { fontFamily: fontName },
  bodyLarge: { fontFamily: fontName },
  bodyMedium: { fontFamily: fontName },
  bodySmall: { fontFamily: fontName },
};

type CustomColors = MD3Colors & {
  orange: string;
  gray: string;
  dark: string;
};

export const theme = {
  ...DefaultTheme,
  fonts: configureFonts({ config: fontConfig }),
  colors: {
    ...DefaultTheme.colors,
    primary: colors[5],
    secondary: colors[30],
    background: colors[10],
    surface: colors[10],
    orange: colors[20],
    gray: colors[30],
    dark: colors[40],
    darkText: colors[77],
    onbackground: colors[40],
    darkBlue: colors[60],
    lightOrange: colors[70],
    lightGray: colors[75],
    lightGray3: colors[87],
    lightGray2: colors[76],
    lightPurple: colors[78],
    lightDarkGray: colors[79],
    lightDarkGray3: colors[84],
    lightDarkGray2: colors[80],
    lightBlue: colors[81],
    lightCyan: colors[82],
    darkBlue1: colors[83],
    subPrimary: colors[85],
    subGray: colors[86],
  },
};
