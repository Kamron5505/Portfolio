import * as THREE from 'three';
import { PRICES } from '@/lib/prices';
import { col, Kit, type RGB } from './kit';

export type WorldName = 'city' | 'gas' | 'desert' | 'roof';
export type Billboard = { image: string; index: number };

export type World = {
  root: THREE.Group;
  fog: THREE.Fog;
  sun: THREE.DirectionalLight;
  bloom: number;
  /** Мир едет вместе с камерой: y — положение на дороге, t — секунды. */
  update(y: number, t: number): void;
  dispose(): void;
};

/** Длина повторяющегося куска дороги. Кратна шагу разметки, фонарей и башен. */
const LEN = 144;
const COPIES = 3;

type Spec = {
  fog: [RGB, number, number];
  sky: [[number, RGB][], RGB, number];
  sun: [RGB, number, RGB];
  hemi: [RGB, RGB, number];
  bloom: number;
  segment(k: Kit): void;
  far(k: Kit): THREE.Object3D[];
  traffic: [RGB, number, boolean][];
};

const WARM: RGB = [255, 214, 150];

const city: Spec = {
  fog: [[222, 146, 148], 45, 320],
  sky: [[[0, [255, 170, 130]], [0.06, [255, 176, 128]], [0.18, [214, 108, 150]], [0.36, [118, 78, 146]], [0.8, [46, 44, 104]]], [255, 160, 142], 0.52],
  sun: [[255, 176, 124], 2.6, [-30, -20, 26]],
  hemi: [[190, 150, 220], [120, 86, 100], 1.25],
  bloom: 0.5,
  segment(k) {
    k.ground([74, 86, 70], 0, -0.3, 400, LEN, 0.95, [60, 22], 0.12);
    k.ground([58, 52, 70], 0, 0, 9.2, LEN, 0.7, [3, 46], 0.16);
    k.roadLines(LEN, [240, 232, 212]);
    for (const s of [-1, 1]) {
      k.ground([184, 154, 158], s * 6.6, 0.1, 4, LEN, 0.85, [2, 63], 0.12);
      for (let y = 0; y < LEN; ) {
        let d = Math.round(k.range(7, 11));
        if (LEN - y - d < 6) d = LEN - y;
        const mid = y + d / 2;
        k.building(s * 12.2, mid, 0, 7, d - 0.3, Math.round(k.range(8, 17)), k.pick<RGB>([[164, 80, 62], [134, 78, 86], [182, 114, 78], [118, 86, 108], [196, 156, 124]]));
        const awning = k.box(k.mat(k.pick<RGB>([[60, 160, 158], [212, 84, 82], [236, 178, 74]])), s * 8.45, mid, 2.85, 1.1, d * 0.6, 0.12);
        awning.rotation.y = s * 0.32;
        k.box(k.mat(WARM, { emit: [255, 194, 112], k: 1 }), s * 8.68, mid, 1.4, 0.08, d * 0.52, 1.9);
        for (let i = -2; i <= 2; i++) k.box(k.mat([74, 40, 44]), s * 8.62, mid + i * d * 0.11, 1.4, 0.06, 0.08, 1.9);
        y += d;
      }
      for (let y = 10; y < LEN; y += 16) k.lamp(s * 5.3, y);
      for (let y = 18; y < LEN + 8; y += 16) k.tree(s * 6.9, y % LEN, 3.6);
    }
  },
  far(k) {
    const towers = new THREE.Group();
    k.target = towers;
    const stone: RGB = [190, 128, 106];
    for (const x of [-9.5, 9.5]) {
      k.building(x, 150, 0, 7, 7, 27, stone, 0.6, 3.4);
      k.box(k.mat(stone), x, 150, 30.2, 6.2, 6.2, 5.6);
      k.cyl(k.mat([84, 74, 120], { metal: 0.25, rough: 0.55 }), x, 150, 36.8, 9.4, 7.6, 4, 0.02).rotation.z = Math.PI / 4;
      k.panel(256, 256, (g, w) => {
        g.translate(w / 2, w / 2);
        g.fillStyle = '#2b2030';
        g.beginPath(); g.arc(0, 0, 125, 0, 7); g.fill();
        g.fillStyle = '#fff1d2';
        g.beginPath(); g.arc(0, 0, 114, 0, 7); g.fill();
        g.strokeStyle = '#2b2030';
        g.lineWidth = 9;
        for (const [hx, hy] of [[0, -80], [56, 0]]) { g.beginPath(); g.moveTo(0, 0); g.lineTo(hx, hy); g.stroke(); }
      }, x, 146.3, 30.2, 4.8, 4.8);
    }
    return [towers, k.mountains([[116, 102, 150], [238, 222, 242]], 520, 230, 72, -4)];
  },
  traffic: [[[62, 112, 206], 9, true]],
};

const gas: Spec = {
  fog: [[138, 112, 164], 34, 240],
  sky: [[[0, [176, 128, 160]], [0.07, [198, 138, 170]], [0.22, [124, 100, 166]], [0.6, [50, 46, 106]]], [178, 134, 184], 0.52],
  sun: [[182, 162, 240], 1.5, [-20, -30, 28]],
  hemi: [[150, 140, 220], [70, 56, 90], 1.3],
  bloom: 0.55,
  segment(k) {
    // Мокрый асфальт: гладкий и чуть металлический, ловит свет без второго рендера сцены.
    k.ground([52, 48, 78], 0, 0, 9.2, LEN, 0.28, [3, 50], 0.16, { metalness: 0.35 });
    k.roadLines(LEN, [232, 214, 150]);
    for (const s of [-1, 1]) k.ground([48, 68, 62], s * 44.6, -0.04, 80, LEN, 0.95, [20, 32], 0.18);
    const Y = 78, cz = 8.6;
    const white = k.mat([238, 232, 228], { rough: 0.4 }), red = k.mat([220, 60, 66], { rough: 0.35, metal: 0.2 }), steel = k.mat([206, 206, 220], { rough: 0.3, metal: 0.7 }), teal = k.mat([90, 240, 220], { emit: [60, 230, 215], k: 2.4 });
    k.box(k.mat([78, 74, 96]), -12, Y, 0.01, 15, 34, 0.02);
    k.box(white, -10.5, Y, cz, 9, 12, 0.7);
    k.box(red, -10.5, Y - 6.02, cz, 9.04, 0.06, 0.34);
    k.box(red, -5.98, Y, cz, 0.06, 12.04, 0.34);
    k.box(teal, -10.5, Y - 6.05, cz - 0.3, 9, 0.05, 0.1);
    k.box(teal, -5.96, Y, cz - 0.3, 0.05, 12, 0.1);
    k.box(k.mat([255, 250, 230], { emit: [255, 240, 205], k: 0.7 }), -10.5, Y, cz - 0.38, 7.4, 10, 0.05);
    for (const y of [Y - 4.6, Y + 4.6]) for (const x of [-13.8, -7.2]) k.cyl(steel, x, y, cz / 2, 0.28, cz, 10);
    for (const y of [Y - 2.4, Y + 2.4]) {
      k.box(k.mat([184, 184, 198]), -9.4, y, 0.14, 1.4, 2, 0.28);
      k.box(red, -9.4, y, 1.15, 0.75, 0.95, 1.75);
      k.box(white, -9.4, y, 2.2, 0.82, 1.02, 0.34);
      k.box(k.mat([130, 232, 255], { emit: [110, 222, 255], k: 1.4 }), -9.4, y - 0.49, 1.55, 0.5, 0.04, 0.4);
    }
    k.box(k.mat([172, 88, 94]), -19.5, Y + 1, 1.9, 6, 13, 3.8);
    k.box(white, -19.5, Y + 1, 3.95, 6.3, 13.3, 0.34);
    for (let i = 0; i < 5; i++) k.box(k.mat([255, 206, 128], { emit: [255, 190, 104], k: 1.1 }), -16.47, Y - 4 + i * 2.5, 1.55, 0.06, 2, 2.4);
    for (const x of [-7.9, -5.5]) k.cyl(steel, x, Y - 13, 5, 0.3, 10, 10);
    k.box(k.mat([38, 30, 66]), -6.7, Y - 13, 12, 5, 0.3, 6);
    k.box(red, -6.7, Y - 13, 15.3, 5.2, 0.36, 0.68);
    [PRICES.bot, PRICES.landing, PRICES.agent].forEach((s, i) => k.text(s, i === 2 ? [255, 216, 70] : [244, 244, 252], -6.7, Y - 13.17, 14 - i * 1.75, 4.4, 1.4));
    for (let y = 8; y < LEN; y += 16) k.lamp(5.6, y);
    const step = 8;
    for (let y = 2; y < LEN; y += step) {
      k.tree(k.range(9.5, 13), y, k.range(4, 6));
      for (let i = 0; i < 2; i++) k.tree(k.range(15, 36), y + k.range(0, step), k.range(5, 8));
      if (y < Y - 22 || y > Y + 20) k.tree(-k.range(8, 13), y, k.range(4, 6));
      for (let i = 0; i < 2; i++) k.tree(-k.range(25, 44), y + k.range(0, step), k.range(5, 8));
    }
  },
  far: () => [],
  traffic: [[[62, 112, 206], 6, true], [[222, 226, 238], 11, true]],
};

const ROCK: RGB[] = [[190, 98, 60], [206, 116, 70], [172, 84, 56]];

const desert: Spec = {
  fog: [[248, 196, 150], 60, 420],
  sky: [[[0, [255, 214, 160]], [0.06, [255, 206, 150]], [0.2, [140, 196, 232]], [0.5, [52, 134, 220]], [0.9, [24, 86, 190]]], [255, 250, 240], 0.56],
  sun: [[255, 214, 160], 3.2, [-26, -34, 26]],
  hemi: [[170, 205, 245], [190, 120, 80], 1.3],
  bloom: 0.18,
  segment(k) {
    k.ground([206, 140, 88], 0, -0.05, 500, LEN, 0.95, [70, 20], 0.1);
    k.ground([84, 74, 82], 0, 0, 9.2, LEN, 0.8, [3, 50], 0.14);
    k.roadLines(LEN, [250, 200, 80]);
    for (let i = 0; i < 14; i++) {
      const s = i % 2 ? 1 : -1, x = s * k.range(46, 120), y = k.range(0, LEN), w = k.range(9, 24), h = k.range(8, 28);
      for (let j = 0; j < 4; j++) k.cyl(k.mat(ROCK[j % 3], { rough: 0.95 }), x, y, h * (0.13 + j * 0.24), w * (1 - j * 0.13), h * 0.25, 9).rotation.z = k.range(0, 3);
    }
    const cactus = k.mat([72, 128, 78], { rough: 0.85 });
    for (let i = 0; i < 34; i++) {
      const x = (i % 2 ? 1 : -1) * k.range(24, 52), y = k.range(0, LEN), h = k.range(2, 4.4), a = k.pick([-1, 1]);
      k.cyl(cactus, x, y, h / 2, 0.55, h, 9);
      k.cyl(cactus, x + a * 0.62, y, h * 0.68, 0.32, h * 0.4, 8);
      k.box(cactus, x + a * 0.34, y, h * 0.5, 0.7, 0.28, 0.28);
    }
    for (let i = 0; i < 70; i++) k.bush((i % 2 ? 1 : -1) * k.range(6, 42), k.range(0, LEN), 0.1, k.range(0.3, 1.1), k.pick<RGB>([[186, 142, 92], [150, 132, 78], [172, 108, 70]]));
  },
  far: (k) => [k.mountains([[196, 112, 76], [240, 186, 140]], 430, 160, 40, -4)],
  traffic: [],
};

const roof: Spec = {
  fog: [[244, 164, 122], 70, 640],
  sky: [[[0, [255, 196, 120]], [0.05, [255, 188, 108]], [0.14, [255, 140, 100]], [0.3, [156, 150, 206]], [0.75, [52, 108, 190]]], [255, 122, 100], 0.5],
  sun: [[255, 170, 104], 2.8, [26, -30, 16]],
  hemi: [[180, 170, 235], [140, 90, 90], 1.15],
  bloom: 0.3,
  segment(k) {
    k.ground([168, 120, 110], 0, 0, 24, LEN, 0.9, [8, 48], 0.16);
    for (let y = 1.5; y < LEN; y += 3) k.box(k.mat([104, 76, 78]), 0, y, 0.008, 24, 0.09, 0.01);
    for (let x = -9; x < 10; x += 3) k.box(k.mat([104, 76, 78]), x, LEN / 2, 0.006, 0.07, LEN, 0.01);
    for (const s of [-1, 1]) {
      k.box(k.mat([152, 80, 64]), s * 11.6, LEN / 2, 0.35, 0.8, LEN, 0.9);
      k.box(k.mat([220, 196, 176]), s * 11.6, LEN / 2, 0.86, 1, LEN, 0.14);
    }
    const wood = k.mat([142, 78, 56]), iron = k.mat([62, 44, 54], { metal: 0.6, rough: 0.5 }), vent = k.mat([178, 184, 198], { metal: 0.8, rough: 0.35 });
    const tower = (x: number, y: number) => {
      for (const dx of [-1.1, 1.1]) for (const dy of [-1.1, 1.1]) k.cyl(iron, x + dx, y + dy, 1.4, 0.2, 2.8, 8);
      for (const dx of [-1.1, 1.1]) for (const r of [-0.7, 0.7]) k.box(iron, x + dx, y, 1.4, 0.08, 3.4, 0.08).rotation.x = r;
      k.cyl(wood, x, y, 4.3, 3.2, 3, 24);
      for (const z of [3.1, 3.9, 4.8, 5.6]) k.cyl(iron, x, y, z, 3.3, 0.09, 24);
      k.cyl(k.mat([96, 62, 74], { metal: 0.3 }), x, y, 6.5, 3.6, 1.4, 24, 0.03);
    };
    for (let i = 0; i < 16; i++) {
      const y = 4 + i * 9;
      for (const s of [-1, 1]) {
        if ((i + (s > 0 ? 1 : 0)) % 2) tower(s * 8.2, y);
        else {
          k.box(vent, s * 7.6, y, 0.55, 2, 1.4, 1.1);
          k.cyl(iron, s * 7.6, y, 1.16, 0.9, 0.1);
          k.cyl(vent, s * 6, y + 1.6, 0.6, 0.5, 1.2);
        }
      }
    }
  },
  far(k) {
    const skyline = new THREE.Group();
    k.target = skyline;
    const walls: RGB[] = [[130, 84, 114], [162, 96, 96], [104, 86, 134], [180, 122, 102]];
    for (let i = 0; i < 80; i++) {
      const x = k.range(-260, 260), y = k.range(190, 520);
      if (Math.abs(x) < 14) continue;
      const w = Math.round(k.range(10, 22));
      k.building(x, y, -40, w, w, Math.round((k.rnd() < 0.8 ? k.range(30, 62) : k.range(62, 104)) / 8) * 8, k.pick(walls), 0.35, 4.2, 3.4);
    }
    const sun = new THREE.Mesh(k.own(new THREE.SphereGeometry(22, 24, 12)), k.own(new THREE.MeshBasicMaterial({ color: col([255, 232, 170]), fog: false })));
    sun.position.set(-34, 640, 34);
    return [skyline, sun];
  },
  traffic: [],
};

const SPECS: Record<WorldName, Spec> = { city, gas, desert, roof };

export function createWorld(name: WorldName, low: boolean): World {
  const spec = SPECS[name], k = new Kit(low), root = new THREE.Group();

  const segment = new THREE.Group();
  k.target = segment;
  spec.segment(k);
  const baked = k.bake(segment);
  const road = new THREE.Group();
  for (let i = 0; i < COPIES; i++) {
    const copy = i ? baked.clone() : baked;
    copy.position.y = i * LEN;
    road.add(copy);
  }

  const far = new THREE.Group();
  const sky = k.sky(...spec.sky);
  far.add(sky);
  for (const o of spec.far(k)) far.add(o instanceof THREE.Group ? k.bake(o) : o);
  // Дальний план в тень не рисуем: он за пределами теневой камеры.
  far.traverse((o) => { o.castShadow = false; });

  const cars = spec.traffic.map(([c, speed, fwd], i) => {
    const o = k.car(c, fwd);
    o.position.x = fwd ? 2.3 : -2.3;
    root.add(o);
    return { o, speed, shift: i * 61 };
  });

  const hemi = new THREE.HemisphereLight(col(spec.hemi[0]), col(spec.hemi[1]), spec.hemi[2]);
  hemi.position.set(0, 0, 1);
  const sun = new THREE.DirectionalLight(col(spec.sun[0]), spec.sun[1]);
  const from = new THREE.Vector3(...spec.sun[2]).multiplyScalar(3);
  if (!low) {
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -44, right: 44, top: 64, bottom: -64, near: 1, far: 320 });
    sun.shadow.bias = -0.0006;
    sun.shadow.autoUpdate = false;
  }
  root.add(road, far, hemi, sun, sun.target);

  const pumps: THREE.PointLight[] = [];
  if (name === 'gas') {
    const l = new THREE.PointLight(col([255, 236, 200]), 90, 30, 1.6);
    l.position.set(-10.5, 78, 7.4);
    pumps.push(l);
    root.add(l);
  }

  let snap = NaN;
  return {
    root,
    fog: new THREE.Fog(col(spec.fog[0]), spec.fog[1], spec.fog[2]),
    sun,
    bloom: spec.bloom,
    update(y, t) {
      const base = Math.floor(y / LEN) * LEN;
      road.position.y = base;
      far.position.y = y;
      (sky.material as THREE.ShaderMaterial).uniforms.t.value = t;
      // Мир уезжает вдаль, встречные появляются из-за камеры и уходят к горизонту.
      for (const c of cars) c.o.position.y = y - 20 + THREE.MathUtils.euclideanModulo(t * c.speed - y + c.shift, 150);
      for (const l of pumps) l.position.y = base + 78 + (y - base > 84 ? LEN : 0);
      // Тень пересчитываем раз в несколько метров: статика дешёвая, край не дрожит.
      const s = Math.round(y / 6) * 6;
      if (s !== snap) {
        snap = s;
        sun.target.position.set(0, s + 32, 0);
        sun.position.copy(sun.target.position).add(from);
        sun.shadow.needsUpdate = true;
      }
    },
    dispose: () => k.dispose(),
  };
}

/** Билборды проектов: стоят парами по обочинам, каждый слегка повёрнут к дороге. */
export const BOARD_GAP = 24;
export const boardY = (i: number) => 20 + i * BOARD_GAP;

export function createBillboards(boards: Billboard[], low: boolean) {
  const k = new Kit(low), root = new THREE.Group();
  const loader = new THREE.TextureLoader();
  const wood = k.mat([120, 72, 48]), frame = k.mat([255, 250, 240], { rough: 0.5 }), red = k.mat([196, 30, 40], { rough: 0.35 });
  const W = 8.8, H = W / 1.72;
  // Машина едет на зрителя, камера пятится: первый проект стоит дальше всех.
  boards.forEach((b, i) => {
    const s = b.index % 2 ? 1 : -1, g = new THREE.Group();
    g.position.set(s * 9.9, boardY(boards.length - 1 - i), 0);
    g.rotation.z = -s * 0.3;
    for (const dx of [-3, 3]) k.box(wood, dx, 0.25, 1.4, 0.3, 0.3, 3, g);
    k.box(red, 0, 0.14, 2.4 + H / 2, W + 0.55, 0.26, H + 0.55, g);
    k.box(frame, 0, 0.06, 2.4 + H / 2, W + 0.25, 0.26, H + 0.25, g);
    const m = k.own(new THREE.MeshBasicMaterial({ color: 0x3a3340, toneMapped: false, fog: false }));
    const face = new THREE.Mesh(k.own(new THREE.PlaneGeometry(W, H)), m);
    face.rotation.x = Math.PI / 2;
    face.position.set(0, -0.09, 2.4 + H / 2);
    face.userData.index = b.index;
    g.add(face);
    root.add(g);
    loader.load(b.image, (t) => {
      k.own(t);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = low ? 4 : 16;
      // object-fit: cover — обложки разных пропорций не растягиваются.
      const img = t.image as HTMLImageElement, r = img.width / img.height / (W / H);
      if (r > 1) { t.repeat.set(1 / r, 1); t.offset.set((1 - 1 / r) / 2, 0); }
      else { t.repeat.set(1, r); t.offset.set(0, (1 - r) / 2); }
      m.map = t;
      m.color.set(0xffffff);
      m.needsUpdate = true;
    });
  });
  return { root, dispose: () => k.dispose() };
}
