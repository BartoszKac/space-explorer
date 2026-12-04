import { afterNextRender, Component, DestroyRef, effect, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import * as L from 'leaflet';

import { IssPosition, IssTrack } from './iss.model';

const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const ACCENT = '#6ea8ff';
const INITIAL_ZOOM = 2;
const ANTIMERIDIAN_JUMP = 180;

@Component({
  selector: 'app-iss-map',
  template: `<div #map class="map" role="img" aria-label="Mapa z aktualną pozycją ISS i jej trasą"></div>`,
  styles: `
    :host {
      display: block;
    }

    .map {
      height: 460px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: #0b0e14;
    }
  `,
})
export class IssMap {
  readonly position = input<IssPosition | undefined>();
  readonly track = input<IssTrack | undefined>();
  readonly follow = input(true);

  private readonly container = viewChild.required<ElementRef<HTMLElement>>('map');
  private readonly map = signal<L.Map | null>(null);
  private readonly marker = L.circleMarker([0, 0], { radius: 8, color: '#0b0e14', weight: 2, fillColor: ACCENT, fillOpacity: 1 });
  private readonly visibility = L.circle([0, 0], { radius: 1, color: ACCENT, weight: 1, fillOpacity: 0.08 });
  private readonly pastTrack = L.polyline([], { color: ACCENT, weight: 2, opacity: 0.9 });
  private readonly futureTrack = L.polyline([], { color: ACCENT, weight: 2, opacity: 0.6, dashArray: '6 6' });

  constructor() {
    afterNextRender(() => this.createMap());
    inject(DestroyRef).onDestroy(() => this.map()?.remove());

    effect(() => {
      const map = this.map();
      const position = this.position();
      if (!map || !position) {
        return;
      }
      const latLng = L.latLng(position.latitude, position.longitude);
      this.marker.setLatLng(latLng).addTo(map);
      if (position.footprintKm) {
        this.visibility.setLatLng(latLng).setRadius((position.footprintKm * 1000) / 2).addTo(map);
      }
      if (this.follow()) {
        map.panTo(latLng, { animate: true });
      }
    });

    effect(() => {
      const map = this.map();
      const track = this.track();
      if (!map || !track) {
        return;
      }
      this.pastTrack.setLatLngs(splitAtAntimeridian(track.past)).addTo(map);
      this.futureTrack.setLatLngs(splitAtAntimeridian(track.future)).addTo(map);
    });
  }

  private createMap(): void {
    const map = L.map(this.container().nativeElement, {
      center: [0, 0],
      zoom: INITIAL_ZOOM,
      worldCopyJump: true,
      attributionControl: true,
    });
    L.tileLayer(TILE_URL, { attribution: TILE_ATTRIBUTION, maxZoom: 8, className: 'dark-tiles' }).addTo(map);
    this.map.set(map);
  }
}

function splitAtAntimeridian(points: readonly IssPosition[]): L.LatLngExpression[][] {
  return points.reduce<L.LatLngExpression[][]>((segments, point, index) => {
    const previous = points[index - 1];
    if (!previous || Math.abs(point.longitude - previous.longitude) > ANTIMERIDIAN_JUMP) {
      segments.push([]);
    }
    segments[segments.length - 1].push([point.latitude, point.longitude]);
    return segments;
  }, []);
}
