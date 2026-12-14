import * as THREE from "three";

// Palet ilustrasi 3D. Semua warna flat (MeshBasicMaterial), tanpa gradien.
export const C = {
  ink: 0x0f1b2d,
  ink2: 0x1c2b44,
  paper: 0xe5ecf5,
  white: 0xffffff,
  blue: 0x2f5bff,
  orange: 0xff7a1a,
  green: 0x19a974,
  red: 0xe5484d,
  grey: 0x7d8aa0,
  line: 0x3b4d6b,
};

// Bergerak menuju target. Jika dt besar (mis. 100), langsung sampai (dipakai untuk reduced motion).
export const approach = (cur, target, dt, speed = 7) =>
  cur + (target - cur) * Math.min(1, dt * speed);

const UP = new THREE.Vector3(0, 1, 0);

// Posisi di sepanjang jalur titik-titik (array [x,y,z]) pada progres p (0..1). Hasil ditulis ke `out`.
export function along(points, p, out) {
  const lens = [];
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    lens.push(l);
    total += l;
  }
  let d = Math.min(Math.max(p, 0), 1) * total;
  for (let i = 0; i < lens.length; i += 1) {
    if (d <= lens[i] || i === lens.length - 1) {
      const k = lens[i] > 0 ? Math.min(d / lens[i], 1) : 0;
      const a = points[i];
      const b = points[i + 1];
      return out.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
    }
    d -= lens[i];
  }
  return out;
}

// Pengelola objek 3D: semua geometri, material, dan tekstur dilacak agar bisa dibuang bersih.
export class Kit {
  constructor(scene) {
    this.scene = scene;
    this.geos = [];
    this.mats = [];
    this.texs = [];
    this.disposers = [];
    this._shared = {};
    this._lineMat = null;
    this._glyphs = new Map();
  }

  keep(list, item) {
    list.push(item);
    return item;
  }

  shared(name, make) {
    if (!this._shared[name]) this._shared[name] = this.keep(this.geos, make());
    return this._shared[name];
  }

  mat(color) {
    return this.keep(this.mats, new THREE.MeshBasicMaterial({ color }));
  }

  group(parent = this.scene) {
    const g = new THREE.Group();
    parent.add(g);
    return g;
  }

  // Kotak berwarna flat dengan garis tepi tipis supaya bentuk 3D tetap terbaca.
  box(w, h, d, color, parent = this.scene, outline = true) {
    const mesh = new THREE.Mesh(
      this.shared("box", () => new THREE.BoxGeometry(1, 1, 1)),
      this.mat(color)
    );
    mesh.scale.set(w, h, d);
    if (outline) {
      if (!this._lineMat) {
        this._lineMat = this.keep(this.mats, new THREE.LineBasicMaterial({ color: C.ink }));
      }
      const edges = new THREE.LineSegments(
        this.shared("edges", () => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1))),
        this._lineMat
      );
      edges.scale.setScalar(1.002);
      mesh.add(edges);
    }
    parent.add(mesh);
    return mesh;
  }

  // Silinder tegak (sumbu y) berjari-jari r dan tinggi h, dengan garis tepi tipis.
  cyl(r, h, color, parent = this.scene, segments = 20) {
    const mesh = new THREE.Mesh(
      this.shared(`cyl${segments}`, () => new THREE.CylinderGeometry(1, 1, 1, segments)),
      this.mat(color)
    );
    mesh.scale.set(r, h, r);
    parent.add(mesh);
    return mesh;
  }

  sphere(r, color, parent = this.scene) {
    const mesh = new THREE.Mesh(
      this.shared("sphere", () => new THREE.SphereGeometry(1, 24, 18)),
      this.mat(color)
    );
    mesh.scale.setScalar(r);
    parent.add(mesh);
    return mesh;
  }

  // Batang silinder tipis antara dua titik (kabel). `color` boleh angka atau material.
  beam(color, thickness = 0.07, parent = this.scene) {
    const mesh = new THREE.Mesh(
      this.shared("cyl", () => new THREE.CylinderGeometry(1, 1, 1, 8)),
      typeof color === "number" ? this.mat(color) : color
    );
    parent.add(mesh);
    const dir = new THREE.Vector3();
    const self = {
      mesh,
      thickness,
      set(p, q) {
        dir.subVectors(q, p);
        const len = dir.length();
        if (len < 1e-6) {
          mesh.visible = false;
          return;
        }
        mesh.visible = true;
        mesh.position.addVectors(p, q).multiplyScalar(0.5);
        mesh.scale.set(self.thickness, len, self.thickness);
        mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
      },
    };
    return self;
  }

  // Label teks (sprite). Panggil .set(teks) untuk mengganti isinya; boleh multi-baris dengan \n.
  label(text, { height = 0.34, color = "#ffffff", bg = "rgba(28,43,68,0.94)", parent = this.scene } = {}) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false }));
    this.keep(this.mats, sprite.material);
    sprite.renderOrder = 10;
    parent.add(sprite);
    let tex = null;

    const api = {
      sprite,
      set(value) {
        const lines = String(value).split("\n");
        const px = 36;
        const lh = 46;
        const padX = 16;
        const padY = 10;
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const font = `600 ${px}px "Instrument Sans", system-ui, -apple-system, "Segoe UI", sans-serif`;
        ctx.font = font;
        const textW = Math.max(...lines.map((l) => ctx.measureText(l).width), 1);
        const w = Math.ceil(textW + padX * 2);
        const h = lines.length * lh + padY * 2;
        canvas.width = w;
        canvas.height = h;
        ctx.font = font;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        if (bg) {
          ctx.fillStyle = bg;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(0, 0, w, h, 12);
          else ctx.rect(0, 0, w, h);
          ctx.fill();
        }
        ctx.fillStyle = color;
        lines.forEach((l, i) => ctx.fillText(l, w / 2, padY + lh * (i + 0.5) + 1));

        const next = new THREE.CanvasTexture(canvas);
        next.colorSpace = THREE.SRGBColorSpace;
        next.minFilter = THREE.LinearFilter;
        next.generateMipmaps = false;
        sprite.material.map = next;
        sprite.material.needsUpdate = true;
        if (tex) tex.dispose();
        tex = next;

        const k = height / lh;
        sprite.scale.set(w * k, h * k, 1);
      },
    };
    api.set(text);
    this.disposers.push(() => {
      if (tex) tex.dispose();
    });
    return api;
  }

  // Satu karakter (mis. "0", "1") dengan material yang dipakai bersama.
  glyph(ch, { color = "#ffffff", size = 0.4, parent = this.scene } = {}) {
    const key = ch + color;
    let mat = this._glyphs.get(key);
    if (!mat) {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      ctx.font = '700 48px "JetBrains Mono", ui-monospace, Menlo, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      // Garis tepi gelap supaya angka terbaca di atas warna apa pun.
      ctx.lineJoin = "round";
      ctx.lineWidth = 9;
      ctx.strokeStyle = "#0f1b2d";
      ctx.strokeText(ch, 32, 34);
      ctx.fillStyle = color;
      ctx.fillText(ch, 32, 34);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      this.keep(this.texs, tex);
      mat = this.keep(this.mats, new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
      this._glyphs.set(key, mat);
    }
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(size, size, 1);
    sprite.renderOrder = 11;
    parent.add(sprite);
    return sprite;
  }

  // Perangkat jaringan sederhana: pc, server, switch, router, cloud. Alas di y = 0, menghadap +z.
  device(kind, parent = this.scene) {
    const g = this.group(parent);
    const at = (mesh, x, y, z) => {
      mesh.position.set(x, y, z);
      return mesh;
    };
    if (kind === "pc") {
      at(this.box(0.95, 0.65, 0.1, C.blue, g), 0, 0.78, 0);
      at(this.box(0.14, 0.32, 0.14, C.grey, g), 0, 0.34, 0);
      at(this.box(0.62, 0.07, 0.4, C.grey, g), 0, 0.04, 0);
    } else if (kind === "server") {
      for (let i = 0; i < 3; i += 1) {
        const y = 0.2 + i * 0.36;
        at(this.box(1.05, 0.3, 0.7, C.green, g), 0, y, 0);
        at(this.box(0.1, 0.08, 0.02, C.paper, g, false), 0.38, y, 0.36);
      }
    } else if (kind === "switch") {
      at(this.box(1.6, 0.28, 0.7, C.orange, g), 0, 0.2, 0);
      for (let i = 0; i < 6; i += 1) {
        at(this.box(0.14, 0.1, 0.02, C.ink, g, false), -0.55 + i * 0.22, 0.2, 0.36);
      }
    } else if (kind === "router") {
      at(this.box(1.3, 0.28, 0.75, C.paper, g), 0, 0.2, 0);
      at(this.box(0.05, 0.6, 0.05, C.grey, g, false), -0.45, 0.65, -0.2);
      at(this.box(0.05, 0.6, 0.05, C.grey, g, false), 0.45, 0.65, -0.2);
      at(this.box(0.1, 0.08, 0.02, C.green, g, false), 0.5, 0.2, 0.38);
    } else if (kind === "cloud") {
      [
        [-0.75, 0.5, 0.5],
        [0, 0.85, 0.66],
        [0.75, 0.5, 0.5],
        [0, 0.45, 0.62],
      ].forEach(([x, y, r]) => at(this.sphere(r, C.paper, g), x, y, 0));
    }
    return g;
  }

  dispose() {
    this.disposers.forEach((fn) => fn());
    this.geos.forEach((g) => g.dispose());
    this.mats.forEach((m) => m.dispose());
    this.texs.forEach((t) => t.dispose());
  }
}
