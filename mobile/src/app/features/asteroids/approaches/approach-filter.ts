import { CloseApproach } from './close-approach.model';

export type ApproachFilter = 'all' | 'closer-than-moon' | 'large';

export const APPROACH_FILTERS: readonly { readonly id: ApproachFilter; readonly label: string }[] = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'closer-than-moon', label: 'Bliżej niż Księżyc' },
  { id: 'large', label: 'Większe niż 50 m' },
];

const LARGE_METERS = 50;

export function matchesFilter(approach: CloseApproach, filter: ApproachFilter): boolean {
  switch (filter) {
    case 'closer-than-moon':
      return approach.distanceLunar < 1;
    case 'large':
      return approach.size.typicalMeters >= LARGE_METERS;
    default:
      return true;
  }
}

export interface MonthGroup {
  readonly key: string;
  readonly month: Date;
  readonly approaches: readonly CloseApproach[];
}

export function groupByMonth(approaches: readonly CloseApproach[]): MonthGroup[] {
  const groups = new Map<string, CloseApproach[]>();
  for (const approach of approaches) {
    const key = `${approach.date.getFullYear()}-${approach.date.getMonth()}`;
    groups.set(key, [...(groups.get(key) ?? []), approach]);
  }
  return [...groups.entries()].map(([key, items]) => ({ key, month: items[0].date, approaches: items }));
}
