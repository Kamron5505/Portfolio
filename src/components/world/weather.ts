import * as THREE from 'three';
import { BatchedRenderer, ConstantColor, ConstantValue, IntervalValue, ParticleSystem, RectangleEmitter, RenderMode, Vector4 } from 'three.quarks';
import type { WorldName } from './worlds';

// Погода на three.quarks: снег в городе, дождь на заправке, пыль в пустыне.
// Частицы живут в координатах камеры, поэтому их всегда мало и они всегда в кадре.

type Look = { count: number; size: [number, number]; speed: [number, number]; life: number; color: [number, number, number, number]; tilt: number; streak?: number };

const LOOKS: Partial<Record<WorldName, Look>> = {
  city: { count: 90, size: [0.05, 0.13], speed: [3, 5], life: 5, color: [1, 0.97, 0.94, 0.9], tilt: 0.75 },
  gas: { count: 420, size: [0.02, 0.03], speed: [20, 26], life: 0.9, color: [0.75, 0.82, 1, 0.5], tilt: 0.35, streak: 0.05 },
  desert: { count: 26, size: [0.04, 0.12], speed: [5, 9], life: 4, color: [1, 0.86, 0.66, 0.5], tilt: 1.35 },
};

export function createWeather(name: WorldName, low: boolean) {
  const look = LOOKS[name];
  if (!look) return null;

  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.5, 'rgba(255,255,255,.7)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  const map = new THREE.CanvasTexture(c);
  const material = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false });

  const batch = new BatchedRenderer();
  const system = new ParticleSystem({
    duration: 5,
    looping: true,
    prewarm: true,
    worldSpace: false,
    shape: new RectangleEmitter({ width: 34, height: 26, thickness: 1 }),
    startLife: new ConstantValue(look.life),
    startSpeed: new IntervalValue(...look.speed),
    startSize: new IntervalValue(...look.size),
    startColor: new ConstantColor(new Vector4(...look.color)),
    emissionOverTime: new ConstantValue(low ? look.count / 2 : look.count),
    renderMode: look.streak ? RenderMode.StretchedBillBoard : RenderMode.BillBoard,
    rendererEmitterSettings: look.streak ? { speedFactor: look.streak, lengthFactor: 1 } : {},
    material,
  });
  // Излучатель висит над дорогой, встречный ветер сносит частицы вдаль, за машину.
  const drift = ((look.speed[0] + look.speed[1]) / 2) * look.life * Math.sin(look.tilt);
  system.emitter.position.set(0, 17 - drift, 12);
  system.emitter.rotation.set(Math.PI + look.tilt, 0, 0);
  batch.addSystem(system);

  const follow = new THREE.Group();
  follow.add(system.emitter);
  return {
    follow,
    batch,
    dispose() {
      system.dispose();
      material.dispose();
      map.dispose();
    },
  };
}
