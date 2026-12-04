const DIRECTIONS = ['północ', 'północny wschód', 'wschód', 'południowy wschód', 'południe', 'południowy zachód', 'zachód', 'północny zachód'];

export function compassDirection(azimuthDegrees: number): string {
  const normalized = ((azimuthDegrees % 360) + 360) % 360;
  return DIRECTIONS[Math.round(normalized / 45) % DIRECTIONS.length];
}
