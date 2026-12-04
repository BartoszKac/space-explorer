const REGIONAL_INDICATOR_OFFSET = 0x1f1e6 - 'A'.charCodeAt(0);

export function countryFlag(alpha2Code: string | null): string {
  if (!alpha2Code || alpha2Code.length !== 2) {
    return '';
  }
  return String.fromCodePoint(...[...alpha2Code.toUpperCase()].map((letter) => letter.charCodeAt(0) + REGIONAL_INDICATOR_OFFSET));
}
