const DESCRIPTIONS: Record<string, string> = {
  APO: 'Apollo — przecina orbitę Ziemi, rok dłuższy niż ziemski',
  ATE: 'Aten — przecina orbitę Ziemi, rok krótszy niż ziemski',
  AMO: 'Amor — podchodzi do Ziemi z zewnątrz, nie przecina jej orbity',
  IEO: 'Atira — cała orbita leży wewnątrz orbity Ziemi',
};

export function orbitClassDescription(code: string, fallback: string): string {
  return DESCRIPTIONS[code] ?? fallback;
}
