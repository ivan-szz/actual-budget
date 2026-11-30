import { contrastMinimums, contrastPairs } from './contrastPairs';
import { mastroBaseTheme, mastroColors } from './mastro';
import { palette } from './palette';
import { composite, contrastRatio, resolveToken } from './resolve';

// Same exemptions the light theme carries upstream: hint-level text.
const knownFailures = new Set<string>([
  'pageTextSubdued on pageBackground',
  'pageTextSubdued on tableBackground',
  'formInputTextPlaceholder on formInputBackground',
]);

function resolve(name: string) {
  return resolveToken(name, mastroBaseTheme, mastroColors, palette);
}

describe('mastro theme contrast', () => {
  it.each(
    contrastPairs.map(pair => ({
      name: `${pair.text} on ${pair.background}`,
      pair,
    })),
  )('$name', ({ name, pair }) => {
    let background = resolve(pair.background);
    if (pair.over != null) {
      background = composite(background, resolve(pair.over));
    }
    const ratio = contrastRatio(resolve(pair.text), background);
    const minimum = contrastMinimums[pair.level];
    if (!knownFailures.has(name)) {
      expect(
        ratio,
        `${name} measures ${ratio.toFixed(2)}:1 and needs ${minimum}:1.`,
      ).toBeGreaterThanOrEqual(minimum);
    }
  });
});
