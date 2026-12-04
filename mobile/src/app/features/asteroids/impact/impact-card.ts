import { Component, computed, input } from '@angular/core';

import { estimateImpact, formatKilotons } from './impact-energy';

@Component({
  selector: 'app-impact-card',
  template: `
    @let impact = estimate();
    <p class="energy">
      <strong>{{ energy() }}</strong>
      <span>≈ {{ ratio() }} {{ impact.reference.name }}</span>
    </p>
    <p class="consequence">{{ impact.consequence }}</p>
    <p class="assumptions">
      Szacunek dla średnicy {{ diameterText() }}, gęstości skały 2,6 g/cm³ i prędkości uderzenia {{ speed() }} km/s.
      To scenariusz „co by było, gdyby” — nie prognoza.
    </p>
  `,
  styles: `
    :host {
      display: grid;
      gap: 8px;
    }

    p {
      margin: 0;
    }

    .energy {
      display: grid;

      strong {
        font-size: 1.5rem;
        font-variant-numeric: tabular-nums;
      }

      span {
        font-size: 0.85rem;
        color: var(--text-muted);
      }
    }

    .consequence {
      font-weight: 600;
    }

    .assumptions {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
  `,
})
export class ImpactCard {
  readonly diameterMeters = input.required<number>();
  readonly infinityVelocityKmS = input.required<number>();

  protected readonly estimate = computed(() => estimateImpact(this.diameterMeters(), this.infinityVelocityKmS()));
  protected readonly energy = computed(() => formatKilotons(this.estimate().kilotons));
  protected readonly speed = computed(() => this.estimate().impactVelocityKmS.toLocaleString('pl-PL', { maximumFractionDigits: 1 }));
  protected readonly diameterText = computed(() => `${Math.round(this.diameterMeters()).toLocaleString('pl-PL')} m`);
  protected readonly ratio = computed(() => {
    const ratio = this.estimate().referenceRatio;
    return ratio >= 0.85 && ratio <= 1.2 ? 'tyle co' : `${ratio.toLocaleString('pl-PL', { maximumFractionDigits: ratio < 10 ? 1 : 0 })}×`;
  });
}
