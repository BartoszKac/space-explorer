import { afterNextRender, Component, DestroyRef, effect, ElementRef, inject, input, viewChild } from '@angular/core';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

import { aphelionAu, OrbitElements, orbitPath, PLANETS, positionAt, Vector3 } from './orbit-elements';

const COLORS = {
  sun: 0xffd36e,
  earth: 0x6fb6ff,
  asteroid: 0xff9f5a,
  planet: 0x5b6478,
} as const;

interface SceneParts {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly controls: OrbitControls;
  readonly earth: THREE.Mesh;
  readonly asteroid: THREE.Mesh;
  readonly asteroidOrbit: THREE.Line;
}

@Component({
  selector: 'app-orbit-view',
  template: `<div #host class="host" role="img" [attr.aria-label]="'Orbita ' + name() + ' i Ziemi wokół Słońca'"></div>`,
  styles: `
    :host {
      display: block;
    }

    .host {
      height: 320px;
      border-radius: var(--radius);
      overflow: hidden;
      background: radial-gradient(circle at 50% 45%, #141b2e, #05070d 70%);
      touch-action: none;
    }
  `,
})
export class OrbitView {
  readonly elements = input.required<OrbitElements>();
  readonly julian = input.required<number>();
  readonly name = input('asteroidy');

  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  private parts: SceneParts | null = null;
  private frame = 0;

  constructor() {
    afterNextRender(() => {
      this.parts = createScene(this.host().nativeElement);
      this.update();
      this.animate();
    });

    effect(() => {
      this.elements();
      this.julian();
      this.update();
    });

    inject(DestroyRef).onDestroy(() => {
      cancelAnimationFrame(this.frame);
      this.parts?.controls.dispose();
      this.parts?.renderer.dispose();
      this.parts?.renderer.domElement.remove();
    });
  }

  private update(): void {
    const parts = this.parts;
    if (!parts) {
      return;
    }
    const elements = this.elements();
    const julian = this.julian();
    parts.asteroidOrbit.geometry.dispose();
    parts.asteroidOrbit.geometry = pathGeometry(orbitPath(elements));
    place(parts.asteroid, positionAt(elements, julian));
    place(parts.earth, positionAt(PLANETS.earth, julian));
    const reach = Math.max(1.7, aphelionAu(elements) * 1.25);
    parts.camera.position.set(0, reach * 0.9, reach * 1.15);
    parts.controls.update();
  }

  private animate(): void {
    const parts = this.parts;
    if (!parts) {
      return;
    }
    parts.controls.update();
    parts.renderer.render(parts.scene, parts.camera);
    this.frame = requestAnimationFrame(() => this.animate());
  }
}

function createScene(host: HTMLElement): SceneParts {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 100);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 0.6;
  controls.maxDistance = 20;

  scene.add(sphere(0.07, COLORS.sun));
  for (const planet of [PLANETS.venus, PLANETS.mars]) {
    scene.add(orbitLine(orbitPath(planet), COLORS.planet, 0.5));
  }
  scene.add(orbitLine(orbitPath(PLANETS.earth), COLORS.earth, 0.9));
  const asteroidOrbit = orbitLine([], COLORS.asteroid, 1);
  scene.add(asteroidOrbit);
  const earth = sphere(0.035, COLORS.earth);
  const asteroid = sphere(0.025, COLORS.asteroid);
  scene.add(earth, asteroid);

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host);
  resize();

  return { renderer, scene, camera, controls, earth, asteroid, asteroidOrbit };
}

function sphere(radius: number, color: number): THREE.Mesh {
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), new THREE.MeshBasicMaterial({ color }));
}

function orbitLine(points: readonly Vector3[], color: number, opacity: number): THREE.Line {
  return new THREE.Line(pathGeometry(points), new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity }));
}

function pathGeometry(points: readonly Vector3[]): THREE.BufferGeometry {
  return new THREE.BufferGeometry().setFromPoints(points.map(toScene));
}

function place(mesh: THREE.Mesh, point: Vector3): void {
  mesh.position.copy(toScene(point));
}

function toScene(point: Vector3): THREE.Vector3 {
  return new THREE.Vector3(point.x, point.z, -point.y);
}
