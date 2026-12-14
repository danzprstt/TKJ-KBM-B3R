import * as THREE from "three";
import { C, approach } from "../kit.js";
import { bx, cy, buildFan, P } from "../parts.js";

export const view = { pos: [0, 8.5, 13], target: [0, 0.8, 1.2] };

const TEXT = [
  "Power supply (PSU)\nMengubah listrik AC menjadi DC",
  "Di dalam PSU\nTrafo, kapasitor, dan heatsink",
  "24-pin ATX\nDaya utama motherboard",
  "4+4 pin (EPS12V)\nDaya khusus CPU",
  "PCIe 6+2 pin\n6-pin maks 75 W, 8-pin maks 150 W",
  "SATA dan Molex\nSATA 15 pin, Molex 4 pin",
  "Efisiensi 80 Plus\nSemakin tinggi, semakin sedikit panas terbuang",
];

const WIRES = [
  [C.orange, "+3,3 V"],
  [C.red, "+5 V"],
  [0xf2c200, "+12 V"],
  [P.black, "ground"],
  [C.green, "PS_ON"],
  [0x8e4dd0, "+5VSB"],
];

function pins(kit, g, cols, rows, x0, z0, dx, dz, y, color) {
  for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
    bx(kit, g, [0.1, 0.05, 0.1], color, [x0 + c * dx, y, z0 + r * dz], false);
  }
}

export function create({ kit }) {
  const root = kit.group();

  // Badan PSU: alas, penutup (bisa diangkat), dan komponen dalam
  const body = kit.group(root);
  body.position.set(0, 0, -2.2);
  bx(kit, body, [3.75, 0.1, 3.5], P.pcb, [0, 0.05, 0]);
  [[-1.2, 0.3], [1.2, 0.3]].forEach(([x, z]) => cy(kit, body, 0.4, 1.1, P.black, [x, 0.65, z - 0.5], 18));
  [[-1.2], [1.2]].forEach(([x]) => cy(kit, body, 0.41, 0.15, C.blue, [x, 0.8, -0.2], 18));
  bx(kit, body, [1.0, 0.9, 0.9], P.copper, [0, 0.55, 0.8]);
  bx(kit, body, [0.5, 0.6, 0.5], P.dark, [0, 1.1, 0.8]);
  [-1.5, 1.5].forEach((x) => {
    for (let i = 0; i < 8; i += 1) bx(kit, body, [0.04, 1.0, 1.4], P.silver, [x + (i - 3.5) * 0.12, 0.6, 1.0], false);
  });
  const cover = kit.group(body);
  bx(kit, cover, [3.75, 0.08, 3.5], P.black, [0, 2.18, 0]);
  const fan = buildFan(kit, cover, 2.0, C.grey);
  fan.g.position.set(0, 2.32, 0.1);
  bx(kit, cover, [3.75, 2.15, 0.08], P.black, [0, 1.1, -1.75]).visible = true;
  // Sisi samping tertutup
  const sideL = bx(kit, cover, [0.08, 2.15, 3.5], P.black, [-1.88, 1.1, 0]);
  const sideR = bx(kit, cover, [0.08, 2.15, 3.5], P.black, [1.88, 1.1, 0]);
  const front = bx(kit, cover, [3.75, 2.15, 0.08], P.dark, [0, 1.1, 1.75]);
  // Port modular di sisi depan
  const ports = [];
  for (let i = 0; i < 8; i += 1) {
    ports.push(bx(kit, cover, [0.32, 0.22, 0.04], i % 2 ? P.black : P.white, [-1.4 + i * 0.4, 0.6 + (i % 2) * 0.55, 1.8], false));
  }
  const sticker = bx(kit, cover, [1.4, 0.7, 0.02], C.green, [0, 1.6, 1.8], false);

  const text = (t, x, y, z, o = {}) => {
    const l = kit.label(t, { height: 0.3, parent: root, ...o });
    l.sprite.position.set(x, y, z);
    return l;
  };
  const sw = text("AC masuk", 0, 2.2, -4.2);

  // Konektor kabel di depan PSU
  const Z = 4.4;
  const mk = (name, x) => {
    const g = kit.group(root);
    g.position.set(x, 0, Z);
    return { g, x, name, lift: 0 };
  };
  const c24 = mk("24-pin", -5.0);
  bx(kit, c24.g, [1.7, 0.45, 0.5], P.white, [0, 0.3, 0]);
  pins(kit, c24.g, 12, 2, -0.62, -0.1, 0.113, 0.2, 0.55, P.gold);
  const ceps = mk("eps", -2.6);
  bx(kit, ceps.g, [0.95, 0.45, 0.5], P.white, [0, 0.3, 0]);
  bx(kit, ceps.g, [0.95, 0.45, 0.5], P.white, [1.0, 0.3, 0]);
  pins(kit, ceps.g, 4, 2, -0.3, -0.1, 0.2, 0.2, 0.55, P.gold);
  pins(kit, ceps.g, 4, 2, 0.7, -0.1, 0.2, 0.2, 0.55, P.gold);
  const cpcie = mk("pcie", 0.4);
  bx(kit, cpcie.g, [1.05, 0.45, 0.5], P.black, [0, 0.3, 0]);
  bx(kit, cpcie.g, [0.62, 0.45, 0.5], P.dark, [0.85, 0.3, 0]);
  pins(kit, cpcie.g, 3, 2, -0.25, -0.1, 0.25, 0.2, 0.55, P.gold);
  pins(kit, cpcie.g, 2, 2, 0.7, -0.1, 0.25, 0.2, 0.55, P.gold);
  const csata = mk("sata", 3.0);
  bx(kit, csata.g, [1.4, 0.25, 0.3], P.black, [0, 0.2, 0]);
  bx(kit, csata.g, [0.4, 0.25, 0.3], P.black, [0.9, 0.2, 0]);
  pins(kit, csata.g, 5, 1, -0.5, 0, 0.2, 0, 0.35, P.gold);
  const cmolex = mk("molex", 5.2);
  bx(kit, cmolex.g, [0.9, 0.35, 0.5], P.white, [0, 0.25, 0]);
  [P.black, C.red, 0xf2c200, P.black].forEach((c, i) => bx(kit, cmolex.g, [0.14, 0.2, 0.14], c, [-0.3 + i * 0.2, 0.45, 0], false));
  const conns = [c24, ceps, cpcie, csata, cmolex];
  const beams = conns.map((c) => {
    const b = kit.beam(P.black, 0.09, root);
    return { b, c };
  });
  const a = new THREE.Vector3(0, 1.0, -0.2);
  const bpt = new THREE.Vector3();

  // Legenda warna kabel (langkah 24-pin)
  const legend = kit.group(root);
  legend.position.set(-5.0, 0, 6.3);
  WIRES.forEach(([c, t], i) => {
    const sq = bx(kit, legend, [0.35, 0.35, 0.35], c, [(i % 3) * 1.9 - 1.0, 0.2, Math.floor(i / 3) * 0.7]);
    const l = kit.label(t, { height: 0.26, parent: legend });
    l.sprite.position.set((i % 3) * 1.9 - 0.2, 0.2, Math.floor(i / 3) * 0.7);
  });

  // Grafik 80 Plus
  const plus = [
    ["Bronze\n82%", 0.82, C.orange],
    ["Gold\n87%", 0.87, 0xf2c200],
    ["Platinum\n90%", 0.9, C.grey],
    ["Titanium\n94%", 0.94, C.blue],
  ].map(([t, v, c], i) => {
    const g = kit.group(root);
    g.position.set(-4.5 + i * 3, 0, 5.2);
    const box = bx(kit, g, [1.4, 1, 1.0], c, [0, 0.5, 0]);
    const l = kit.label(t, { height: 0.3, parent: g });
    return { g, box, l, h: (v - 0.7) * 14, cur: 0.001 };
  });

  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0, 5.4, -1);

  const S = { step: 0, cover: 0 };
  const FOCUS = [null, null, 0, 1, 2, 3, null];
  const labCon = ["24-pin", "4+4 pin", "PCIe 6+2", "SATA", "Molex"].map((n, i) => {
    const l = kit.label(n, { height: 0.28, parent: root });
    l.sprite.position.set(conns[i].x + (i === 4 ? 0 : 0.2), 1.2, Z);
    return l;
  });
  const hidden = [sideL, sideR, front, ports, sticker];

  return {
    setStep(i) {
      S.step = i;
      main.set(TEXT[i]);
      legend.visible = i === 2;
    },
    update(dt, t) {
      const i = S.step;
      S.cover = approach(S.cover, i === 1 ? 1 : 0, dt, 4);
      cover.position.set(0, S.cover * 3.5, 0);
      fan.rotor.rotation.y = t * 6;
      const showCables = i >= 2 && i <= 5;
      conns.forEach((c, n) => {
        const on = showCables && (i === 2 ? n === 0 : i === 3 ? n === 1 : i === 4 ? n === 2 : n >= 3);
        c.lift = approach(c.lift, on ? 0.7 : 0, dt, 6);
        c.g.position.y = c.lift;
        c.g.visible = showCables;
        labCon[n].sprite.visible = showCables && on;
        beams[n].b.mesh.visible = showCables;
        if (showCables) {
          bpt.set(c.x, 0.4, Z);
          a.set(c.x * 0.3, 1.0, -0.4);
          beams[n].b.set(a, bpt);
        }
      });
      plus.forEach((p) => {
        p.cur = approach(p.cur, i === 6 ? p.h : 0.001, dt, 5);
        p.box.scale.y = p.cur;
        p.box.position.y = p.cur / 2;
        p.l.sprite.position.set(0, p.cur + 0.7, 0);
        p.g.visible = p.cur > 0.02;
      });
      sw.sprite.visible = i === 0;
    },
  };
}
