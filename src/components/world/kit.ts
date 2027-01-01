import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ─────────────────────────────────────────────────────────────────────────────
// Конструктор миров из роликов @kamron_agent: вся графика рисуется кодом, без
// моделей и текстур с диска. Ось Z смотрит вверх, дорога уходит по +Y.
//
// Мир собирается из сотен мелких мешей, а перед показом склеивается по
// материалам (bake): вместо сотен draw call остаётся десяток.
// ─────────────────────────────────────────────────────────────────────────────

export type RGB = [number, number, number];
type MatOptions = { rough?: number; metal?: number; emit?: RGB; k?: number };

export const col = (c: RGB) => new THREE.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace);
const rgb = (c: RGB) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
const mul = (c: RGB, k: number) => c.map((v) => Math.min(255, v * k)) as RGB;

export class Kit {
  /** Сюда складывается статика сегмента; после bake группа заменяется склейкой. */
  target: THREE.Object3D = new THREE.Group();
  private seed = 7;
  private mats = new Map<string, THREE.MeshStandardMaterial>();
  private facades = new Map<string, THREE.MeshStandardMaterial>();
  private geos = new Map<string, THREE.BufferGeometry>();
  private trash: { dispose(): void }[] = [];

  constructor(private low: boolean) {}

  /** Свой генератор случайных чисел: город одинаковый при каждом заходе. */
  rnd() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }
  range(a: number, b: number) {
    return a + (b - a) * this.rnd();
  }
  pick<T>(a: T[]) {
    return a[Math.floor(this.rnd() * a.length)];
  }

  own<T extends { dispose(): void }>(x: T): T {
    this.trash.push(x);
    return x;
  }
  dispose() {
    this.trash.forEach((x) => x.dispose());
    this.trash = [];
  }

  mat(c: RGB, o: MatOptions = {}) {
    const key = JSON.stringify([c, o]);
    let m = this.mats.get(key);
    if (!m) {
      m = this.own(new THREE.MeshStandardMaterial({ color: col(c), roughness: o.rough ?? 0.8, metalness: o.metal ?? 0 }));
      if (o.emit) {
        m.emissive = col(o.emit);
        m.emissiveIntensity = o.k ?? 1;
      }
      this.mats.set(key, m);
    }
    return m;
  }

  geo(key: string, make: () => THREE.BufferGeometry) {
    let g = this.geos.get(key);
    if (!g) {
      g = this.own(make());
      this.geos.set(key, g);
    }
    return g;
  }

  add(g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], x: number, y: number, z: number, parent = this.target, cast = true) {
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.rotation.order = 'ZYX';
    o.castShadow = cast;
    o.receiveShadow = true;
    parent.add(o);
    return o;
  }

  box(m: THREE.Material, x: number, y: number, z: number, sx: number, sy: number, sz: number, parent = this.target) {
    const o = this.add(this.geo('box', () => new THREE.BoxGeometry(1, 1, 1)), m, x, y, z, parent);
    o.scale.set(sx, sy, sz);
    return o;
  }

  cyl(m: THREE.Material, x: number, y: number, z: number, d: number, h: number, seg = 16, top = 1, parent = this.target) {
    const g = this.geo(`cyl${seg}_${top}`, () => new THREE.CylinderGeometry(0.5 * top, 0.5, 1, seg).rotateX(Math.PI / 2));
    const o = this.add(g, m, x, y, z, parent);
    o.scale.set(d, d, h);
    return o;
  }

  canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    draw(c.getContext('2d')!, w, h);
    const t = this.own(new THREE.CanvasTexture(c));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = this.low ? 2 : 8;
    return t;
  }

  panel(px: number, py: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, x: number, y: number, z: number, w: number, h: number, turn = 0, parent = this.target) {
    const m = this.own(new THREE.MeshBasicMaterial({ map: this.canvasTexture(px, py, draw), transparent: true }));
    const o = new THREE.Mesh(this.own(new THREE.PlaneGeometry(w, h)), m);
    o.position.set(x, y, z);
    o.rotation.order = 'ZYX';
    o.rotation.x = Math.PI / 2;
    o.rotation.z = turn;
    parent.add(o);
    return o;
  }

  text(s: string, c: RGB, x: number, y: number, z: number, w: number, h: number, turn = 0) {
    return this.panel(Math.round(w * 120), Math.round(h * 120), (g, pw, ph) => {
      g.fillStyle = rgb(c);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const f = ph * 0.82;
      g.font = `900 ${f}px Arial`;
      const tw = g.measureText(s).width;
      if (tw > pw * 0.94) g.font = `900 ${(f * pw * 0.94) / tw}px Arial`;
      g.fillText(s, pw / 2, ph / 2);
    }, x, y, z, w, h, turn);
  }

  /** Фасад с окнами: в тёмной карте рамы и кирпич, в светящейся — только зажжённые окна. */
  private facade(wall: RGB, cols: number, rows: number, lit: number, id: number) {
    const key = [wall, cols, rows, lit, id].join();
    const known = this.facades.get(key);
    if (known) return known;
    const s = this.low ? 0.5 : 1;
    const cw = 96, rh = 128;
    const on = Array.from({ length: cols * rows }, () => this.rnd() < lit);
    const paint = (glow: boolean) =>
      this.canvasTexture(cols * cw * s, rows * rh * s, (g) => {
        g.scale(s, s);
        const w = cols * cw, h = rows * rh;
        g.fillStyle = glow ? '#000' : rgb(wall);
        g.fillRect(0, 0, w, h);
        if (!glow) {
          for (let y = 0; y < h; y += 12) {
            g.fillStyle = 'rgba(0,0,0,.13)';
            g.fillRect(0, y, w, 2);
            for (let x = ((y / 12) % 2) * 20; x < w; x += 40) g.fillRect(x, y, 2, 12);
          }
        }
        for (let i = 0; i < cols; i++)
          for (let j = 0; j < rows; j++) {
            const x = i * cw + 22, y = j * rh + 26, lamp = on[i + j * cols];
            if (!glow) {
              g.fillStyle = rgb([232, 212, 190]);
              g.fillRect(x - 7, y - 10, 66, 92);
              g.fillRect(x - 12, y + 80, 76, 9);
              g.fillStyle = 'rgba(0,0,0,.3)';
              g.fillRect(x - 12, y + 89, 76, 6);
            }
            if (lamp) {
              const gr = g.createLinearGradient(x, y, x, y + 76);
              gr.addColorStop(0, '#ffe3a8');
              gr.addColorStop(1, '#f3a353');
              g.fillStyle = gr;
            } else g.fillStyle = glow ? '#000' : rgb([52, 58, 96]);
            g.fillRect(x, y, 52, 76);
            g.fillStyle = glow ? '#000' : rgb([226, 206, 186]);
            g.fillRect(x + 24, y, 4, 76);
            g.fillRect(x, y + 34, 52, 4);
          }
      });
    const m = this.own(new THREE.MeshStandardMaterial({ map: paint(false), emissive: 0xffffff, emissiveMap: paint(true), emissiveIntensity: 0.95, roughness: 0.85 }));
    this.facades.set(key, m);
    return m;
  }

  building(x: number, y: number, z0: number, w: number, d: number, h: number, wall: RGB, lit = 0.45, rowH = 2.7, colW = 1.9) {
    const rows = Math.max(1, Math.round(h / rowH)), nx = Math.max(1, Math.round(w / colW)), ny = Math.max(1, Math.round(d / colW));
    const v = Math.floor(this.rnd() * 2);
    const side = this.facade(wall, ny, rows, lit, v), front = this.facade(wall, nx, rows, lit, v + 3), plain = this.mat(mul(wall, 0.8));
    const g = this.own(new THREE.BoxGeometry(w, d, h));
    const uv = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < 16; i++) {
      const f = Math.floor(i / 4), up = p.getZ(i) / h + 0.5;
      if (f < 2) uv.setXY(i, ((f === 0 ? 1 : -1) * p.getY(i)) / d + 0.5, up);
      else uv.setXY(i, ((f === 2 ? -1 : 1) * p.getX(i)) / w + 0.5, up);
    }
    this.add(g, [side, side, front, front, plain, plain], x, y, z0 + h / 2);
    this.box(this.mat([226, 206, 186]), x, y, z0 + h + 0.12, w + 0.3, d + 0.3, 0.24);
  }

  private leaf(i: number) {
    return this.geo(`leaf${i}`, () => {
      const g = new THREE.IcosahedronGeometry(0.5, this.low ? 1 : 2), p = g.attributes.position, v = new THREE.Vector3();
      for (let k = 0; k < p.count; k++) {
        v.fromBufferAttribute(p, k);
        v.multiplyScalar(1 + 0.16 * Math.sin(v.x * 19 + i * 7) * Math.sin(v.y * 23) * Math.sin(v.z * 17 + i) + 0.1 * Math.sin(v.x * 41 + v.z * 37 + i * 3));
        p.setXYZ(k, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
      return g;
    });
  }

  bush(x: number, y: number, z: number, s: number, c: RGB) {
    const o = this.add(this.leaf(Math.floor(this.rnd() * 4)), this.mat(c, { rough: 0.9 }), x, y, z);
    o.scale.setScalar(s);
    o.rotation.z = this.rnd() * 6;
  }

  tree(x: number, y: number, h: number) {
    this.cyl(this.mat([92, 64, 56]), x, y, h * 0.22, 0.28, h * 0.46, 7);
    for (const [dx, dz, d] of [[0, 0.66, 0.55], [-0.2, 0.52, 0.38], [0.22, 0.55, 0.4], [0.02, 0.84, 0.36]])
      this.bush(x + dx * h * 0.8, y + this.range(-0.3, 0.3), dz * h, d * h * this.range(0.9, 1.1), this.pick<RGB>([[66, 112, 84], [84, 128, 86], [52, 96, 88]]));
  }

  lamp(x: number, y: number) {
    const pole = this.mat([52, 54, 72], { rough: 0.4, metal: 0.6 }), s = x > 0 ? -1 : 1;
    this.cyl(pole, x, y, 2.9, 0.16, 5.8, 8);
    this.box(pole, x + s * 0.55, y, 5.75, 1.2, 0.09, 0.09);
    this.box(pole, x + s * 1.05, y, 5.66, 0.5, 0.26, 0.14);
    this.box(this.mat([255, 214, 150], { emit: [255, 214, 150], k: 3 }), x + s * 1.05, y, 5.56, 0.38, 0.2, 0.05);
  }

  ground(c: RGB, x: number, z: number, w: number, len: number, rough: number, rep: [number, number], amp: number, extra: THREE.MeshStandardMaterialParameters = {}) {
    const t = this.canvasTexture(512, 512, (g, pw, ph) => {
      g.fillStyle = rgb(c);
      g.fillRect(0, 0, pw, ph);
      for (let i = 0; i < 9000; i++) {
        g.fillStyle = this.rnd() < 0.5 ? `rgba(255,255,255,${amp * this.rnd()})` : `rgba(0,0,0,${amp * 1.4 * this.rnd()})`;
        const s = 2 + this.rnd() * 7;
        g.fillRect(this.rnd() * pw, this.rnd() * ph, s, s);
      }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...rep);
    const m = this.own(new THREE.MeshStandardMaterial({ map: t, roughness: rough, ...extra }));
    return this.add(this.own(new THREE.PlaneGeometry(w, len)), m, x, len / 2, z, this.target, false);
  }

  roadLines(len: number, c: RGB) {
    const m = this.mat(c, { emit: c, k: 0.12 });
    for (const s of [-1, 1]) this.box(m, s * 4.25, len / 2, 0.012, 0.14, len, 0.01);
    for (let y = 1.5; y < len; y += 6) this.box(m, 0, y, 0.014, 0.18, 2.6, 0.012);
  }

  /** Машинка на дороге; fwd — едет от нас. */
  car(c: RGB, fwd: boolean) {
    const e = new THREE.Group();
    const paint = this.mat(c, { rough: 0.25, metal: 0.35 }), glass = this.mat([60, 84, 128], { rough: 0.08, metal: 0.6 }), tyre = this.mat([20, 20, 26]);
    this.add(this.rounded(1.8, 4, 0.66, 0.24), paint, 0, 0, 0.68, e, false);
    this.add(this.rounded(1.6, 2.1, 0.6, 0.24), glass, 0, -0.15, 1.2, e, false);
    this.add(this.rounded(1.5, 1.5, 0.14, 0.06), paint, 0, -0.2, 1.52, e, false);
    for (const sx of [-0.9, 0.9])
      for (const sy of [-1.3, 1.3]) {
        const t = this.cyl(tyre, sx, sy, 0.36, 0.72, 0.28, 16, 1, e);
        t.rotation.y = Math.PI / 2;
      }
    for (const sx of [-0.6, 0.6]) {
      this.box(this.mat([255, 70, 60], { emit: [255, 50, 40], k: 2.5 }), sx, -2, 0.78, 0.36, 0.05, 0.16, e);
      this.box(this.mat([255, 244, 200], { emit: [255, 240, 190], k: 2.5 }), sx, 2, 0.76, 0.36, 0.05, 0.18, e);
    }
    if (!fwd) e.rotation.z = Math.PI;
    return e;
  }

  private rounded(w: number, d: number, h: number, r: number) {
    const g = this.own(new THREE.BoxGeometry(w, d, h, 6, 6, 6)), p = g.attributes.position, v = new THREE.Vector3(), q = new THREE.Vector3();
    const c = THREE.MathUtils.clamp;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      q.set(c(v.x, -w / 2 + r, w / 2 - r), c(v.y, -d / 2 + r, d / 2 - r), c(v.z, -h / 2 + r, h / 2 - r));
      v.sub(q).setLength(r).add(q);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }

  /** Склеивает статику группы по материалам. Прозрачные панели тоже склеиваются: текстура у каждой своя. */
  bake(src: THREE.Object3D) {
    src.updateMatrixWorld(true);
    const buckets = new Map<THREE.Material, { geos: THREE.BufferGeometry[]; cast: boolean }>();
    const put = (m: THREE.Material, g: THREE.BufferGeometry, cast: boolean) => {
      const b = buckets.get(m) ?? { geos: [], cast: false };
      b.geos.push(g);
      b.cast ||= cast;
      buckets.set(m, b);
    };
    src.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const source = o.geometry as THREE.BufferGeometry;
      const flat = source.index ? source.toNonIndexed() : source.clone();
      for (const name of Object.keys(flat.attributes)) if (!['position', 'normal', 'uv'].includes(name)) flat.deleteAttribute(name);
      flat.applyMatrix4(o.matrixWorld);
      if (!Array.isArray(o.material)) {
        flat.clearGroups();
        put(o.material, flat, o.castShadow);
        return;
      }
      for (const gr of source.groups) {
        const part = new THREE.BufferGeometry();
        for (const name of ['position', 'normal', 'uv']) {
          const a = flat.attributes[name] as THREE.BufferAttribute;
          part.setAttribute(name, new THREE.BufferAttribute((a.array as Float32Array).slice(gr.start * a.itemSize, (gr.start + gr.count) * a.itemSize), a.itemSize));
        }
        put(o.material[gr.materialIndex!], part, o.castShadow);
      }
      flat.dispose();
    });
    const out = new THREE.Group();
    buckets.forEach(({ geos, cast }, m) => {
      const merged = this.own(mergeGeometries(geos)!);
      geos.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(merged, m);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      out.add(mesh);
    });
    return out;
  }

  sky(stops: [number, RGB][], cloud: RGB, cover: number) {
    const n = stops.length;
    const m = this.own(
      new THREE.ShaderMaterial({
        uniforms: { s: { value: stops.map((x) => x[0]) }, c: { value: stops.map((x) => col(x[1])) }, cl: { value: col(cloud) }, cover: { value: cover }, t: { value: 0 } },
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: `uniform float s[${n}]; uniform vec3 c[${n}]; uniform vec3 cl; uniform float cover; uniform float t; varying vec3 d;
        float h(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
        float n(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
        float fbm(vec3 p){ float a=.5,r=0.; for(int k=0;k<${this.low ? 4 : 6};k++){ r+=a*n(p); p*=2.03; a*=.55; } return r; }
        void main(){ vec3 v=normalize(d); float z=max(0.,v.z); vec3 q=c[0]; for(int i=1;i<${n};i++) q=mix(q,c[i],clamp((z-s[i-1])/(s[i]-s[i-1]),0.,1.));
          float k=smoothstep(cover,cover+.24,fbm(v*vec3(3.2,3.2,13.)+vec3(t*.012,0.,0.)))*smoothstep(.02,.16,z); gl_FragColor=vec4(mix(q,cl,k*.92),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      }),
    );
    const o = new THREE.Mesh(this.own(new THREE.SphereGeometry(1200, 32, 16)), m);
    o.renderOrder = -1;
    return o;
  }

  mountains(colors: [RGB, RGB], y: number, depth: number, hmax: number, drop: number) {
    const g = this.own(new THREE.PlaneGeometry(900, depth, this.low ? 120 : 220, 40)), p = g.attributes.position, c: number[] = [];
    const f = (x: number, yy: number) => Math.sin(x * 0.031 + 1) * 0.5 + Math.sin(x * 0.077 + yy * 0.05) * 0.28 + Math.sin(x * 0.19 - yy * 0.11) * 0.12 + Math.sin(x * 0.43 + yy * 0.29) * 0.06;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), yy = p.getY(i), u = Math.max(0, 1 - Math.abs(yy) / (depth / 2));
      const h = u * (hmax * 0.45 + hmax * 0.77 * Math.abs(f(x, yy))) * (1 + 0.18 * f(x * 3, yy * 3)) + drop;
      p.setZ(i, h);
      const t = col(h > hmax * 0.62 ? colors[1] : colors[0]);
      c.push(t.r, t.g, t.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    g.computeVertexNormals();
    const o = new THREE.Mesh(g, this.own(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true })));
    o.position.y = y;
    return o;
  }
}
