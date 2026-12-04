export interface SizeReference {
  readonly name: string;
  readonly meters: number;
}

export const SIZE_REFERENCES: readonly SizeReference[] = [
  { name: 'samochód osobowy', meters: 4.5 },
  { name: 'autobus miejski', meters: 12 },
  { name: 'Kolumna Zygmunta', meters: 22 },
  { name: 'płetwal błękitny', meters: 30 },
  { name: 'Boeing 747', meters: 70 },
  { name: 'boisko piłkarskie', meters: 105 },
  { name: 'Pałac Kultury i Nauki', meters: 237 },
  { name: 'wieża Eiffla', meters: 330 },
  { name: 'Burdż Chalifa', meters: 828 },
  { name: 'most Golden Gate', meters: 2737 },
  { name: 'Mount Everest', meters: 8849 },
];

export interface SizeComparison {
  readonly reference: SizeReference;
  readonly ratio: number;
}

export function compareSize(meters: number): SizeComparison {
  const reference = SIZE_REFERENCES.reduce((best, candidate) =>
    Math.abs(Math.log(meters / candidate.meters)) < Math.abs(Math.log(meters / best.meters)) ? candidate : best,
  );
  return { reference, ratio: meters / reference.meters };
}

export function describeComparison({ reference, ratio }: SizeComparison): string {
  if (ratio > 0.85 && ratio < 1.2) {
    return `jak ${reference.name}`;
  }
  const times = ratio.toLocaleString('pl-PL', { maximumFractionDigits: 1 });
  return `${times}× ${reference.name}`;
}
