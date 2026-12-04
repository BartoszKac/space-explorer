const ROCK_DENSITY_KG_M3 = 2600;
const JOULES_PER_KILOTON = 4.184e12;
const EARTH_ESCAPE_VELOCITY_KM_S = 11.19;

export interface EnergyReference {
  readonly name: string;
  readonly kilotons: number;
}

export const ENERGY_REFERENCES: readonly EnergyReference[] = [
  { name: 'bomba z Hiroszimy', kilotons: 15 },
  { name: 'meteor czelabiński (2013)', kilotons: 500 },
  { name: 'katastrofa tunguska (1908)', kilotons: 12_000 },
  { name: 'Car-bomba, najsilniejsza bomba w historii', kilotons: 50_000 },
  { name: 'uderzenie, które zabiło dinozaury', kilotons: 1e11 },
];

export interface ImpactEstimate {
  readonly impactVelocityKmS: number;
  readonly kilotons: number;
  readonly reference: EnergyReference;
  readonly referenceRatio: number;
  readonly consequence: string;
}

export function estimateImpact(diameterMeters: number, infinityVelocityKmS: number): ImpactEstimate {
  const impactVelocityKmS = Math.sqrt(infinityVelocityKmS ** 2 + EARTH_ESCAPE_VELOCITY_KM_S ** 2);
  const radius = diameterMeters / 2;
  const mass = ROCK_DENSITY_KG_M3 * (4 / 3) * Math.PI * radius ** 3;
  const kilotons = (0.5 * mass * (impactVelocityKmS * 1000) ** 2) / JOULES_PER_KILOTON;
  const reference = ENERGY_REFERENCES.reduce((best, candidate) =>
    Math.abs(Math.log(kilotons / candidate.kilotons)) < Math.abs(Math.log(kilotons / best.kilotons)) ? candidate : best,
  );
  return { impactVelocityKmS, kilotons, reference, referenceRatio: kilotons / reference.kilotons, consequence: consequenceOf(diameterMeters) };
}

function consequenceOf(diameterMeters: number): string {
  if (diameterMeters < 25) {
    return 'Rozpadłaby się w atmosferze. Najwyżej rozbłysk i wybite szyby, jak w Czelabińsku.';
  }
  if (diameterMeters < 140) {
    return 'Zniszczenia na obszarze dużego miasta.';
  }
  if (diameterMeters < 1000) {
    return 'Katastrofa regionalna — obszar wielkości województwa albo kraju.';
  }
  return 'Skutki globalne: zmiana klimatu na lata.';
}

export function formatKilotons(kilotons: number): string {
  if (kilotons >= 1000) {
    return `${(kilotons / 1000).toLocaleString('pl-PL', { maximumFractionDigits: 1 })} Mt TNT`;
  }
  return `${kilotons.toLocaleString('pl-PL', { maximumFractionDigits: kilotons < 1 ? 2 : 0 })} kt TNT`;
}
