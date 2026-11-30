import { colors } from './source/colors';
import { generatePaletteCss, generateThemeCss } from './source/generate';
import { mastroBaseTheme, mastroColors } from './source/mastro';
import { palette } from './source/palette';

export { deriveAccentCss } from './accent';

export const paletteCss = generatePaletteCss(palette);
export const lightThemeCss = generateThemeCss('light', colors, palette);
export const darkThemeCss = generateThemeCss('dark', colors, palette);
export const midnightThemeCss = generateThemeCss('midnight', colors, palette);
export const mastroThemeCss = generateThemeCss(
  mastroBaseTheme,
  mastroColors,
  palette,
);
