import { C, approach, along } from "../kit.js";
import { bx, cy, P } from "../parts.js";
import { makeTags, makeHighlight, pulse } from "../detail.js";

export const view = { pos: [0, 8.5, 13], target: [0, 2.2, 0] };

const TEXT = [
  "CPU menghasilkan panas\nPanas harus dibuang",
  "Pasta termal\nMengisi celah udara di antara dua logam",
  "Heatsink dan heat pipe\nPanas naik lewat pipa ke sirip",
  "Kipas heatsink\nUdara menyapu sirip, membawa panas",
  "Aliran udara casing\nMasuk depan, keluar belakang dan atas",
  "Pendingin cair (AIO)\nBlok pompa, selang, radiator",
  "Thermal throttling\nPanas berlebih = clock turun",
];

// Demo CPU + pendingin udara (skala penuh pada langkah 0..3, mengecil masuk casing pada 4..6)
export function create({ kit }) {
  const root = kit.group();
  const demo = kit.group(root);

  // Papan + soket + CPU
  bx(kit, demo, [6, 0.2, 6], P.pcb, [0, -0.1, 0]);
  bx(kit, demo, [2.6, 0.12, 2.6], P.steel, [0, 0.06, 0]);
  const cpu = bx(kit, demo, [1.8, 0.18, 1.8], P.silver, [0, 0.21, 0]); // IHS
  const hot = makeHighlight(kit, demo, [1.8, 1.8], [0, 0.32, 0]);
  hot.visible = false;

  // Pasta termal
  const paste = bx(kit, demo, [1.5, 0.04, 1.5], P.white, [0, 0.32, 0], false);
  paste.visible = false;

  // Pendingin udara
  const air = kit.group(demo);
  bx(kit, air, [2.0, 0.22, 2.0], P.copper, [0, 0.5, 0]); // dasar tembaga
  const pipes = [];
  [-0.6, -0.2, 0.2, 0.6].forEach((x) => {
    bx(kit, air, [0.12, 2.4, 0.12], P.copper, [x, 1.7, 0], false);
    pipes.push(x);
  });
  for (let k = 0; k < 14; k += 1) bx(kit, air, [2.4, 0.05, 1.9], P.steel, [0, 1.0 + k * 0.17, 0]);
  const fan = kit.group(air);
  fan.position.set(0, 1.9, 1.15);
  fan.rotation.x = Math.PI / 2;
  bx(kit, fan, [2.4, 0.18, 2.4], P.dark, [0, 0, 0]);
  const blades = kit.group(fan);
  cy(kit, blades, 0.3, 0.22, P.black, [0, 0.0, 0], 12);
  for (let b = 0; b < 7; b += 1) {
    const bl = bx(kit, blades, [0.9, 0.05, 0.3], P.silver, [0, 0.1, 0], false);
    bl.position.set(Math.cos((b / 7) * Math.PI * 2) * 0.65, 0.1, Math.sin((b / 7) * Math.PI * 2) * 0.65);
    bl.rotation.y = -(b / 7) * Math.PI * 2 + 0.5;
  }
  // Paket panas dan aliran udara
  const heat = [];
  for (let k = 0; k < 8; k += 1) {
    const m = bx(kit, demo, [0.16, 0.16, 0.16], C.orange, [0, 0, 0], false);
    m.visible = false;
    heat.push({ m, off: k / 8, x: pipes[k % 4] });
  }
  const wind = [];
  for (let k = 0; k < 8; k += 1) {
    const m = bx(kit, demo, [0.5, 0.08, 0.08], C.blue, [0, 0, 0], false);
    m.visible = false;
    wind.push({ m, off: k / 8, y: 1.15 + (k % 4) * 0.45 });
  }

  // Blok pompa AIO (menggantikan pendingin udara)
  const aio = kit.group(demo);
  bx(kit, aio, [1.9, 0.5, 1.9], P.black, [0, 0.55, 0]);
  cy(kit, aio, 0.7, 0.08, P.dark, [0, 0.84, 0], 20);
  bx(kit, aio, [0.3, 0.08, 0.3], C.blue, [0, 0.9, 0], false);
  aio.visible = false;

  // Casing (rangka) dan kipas casing
  const casing = kit.group(root);
  casing.visible = false;
  const CW = 11; const CH = 8; const CD = 6;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => bx(kit, casing, [0.1, CH, 0.1], P.steel, [sx * CW / 2, CH / 2 - 0.6, sz * CD / 2], false));
  [-1, 1].forEach((sy) => [-1, 1].forEach((sz) => bx(kit, casing, [CW, 0.1, 0.1], P.steel, [0, sy > 0 ? CH - 0.6 : -0.6, sz * CD / 2], false)));
  [-1, 1].forEach((sx) => [-1, 1].forEach((sy) => bx(kit, casing, [0.1, 0.1, CD], P.steel, [sx * CW / 2, sy > 0 ? CH - 0.6 : -0.6, 0], false)));
  const cf = [
    [-CW / 2, 1.6, 0], [-CW / 2, 4.2, 0], [CW / 2, 5.0, 0], [-1.2, CH - 0.6, 0],
  ];
  const caseFans = cf.map(([x, y, z], n) => {
    const g = kit.group(casing);
    g.position.set(x, y, z);
    if (n < 3) g.rotation.z = Math.PI / 2;
    bx(kit, g, [1.8, 0.2, 1.8], P.dark, [0, 0, 0]);
    const r = kit.group(g);
    cy(kit, r, 0.25, 0.24, P.black, [0, 0, 0], 10);
    for (let b = 0; b < 7; b += 1) {
      const bl = bx(kit, r, [0.7, 0.05, 0.25], P.silver, [0, 0.1, 0], false);
      bl.position.set(Math.cos((b / 7) * Math.PI * 2) * 0.5, 0.1, Math.sin((b / 7) * Math.PI * 2) * 0.5);
      bl.rotation.y = -(b / 7) * Math.PI * 2 + 0.5;
    }
    return r;
  });
  const flow = [];
  for (let k = 0; k < 12; k += 1) {
    const m = bx(kit, casing, [0.4, 0.1, 0.1], C.blue, [0, 0, 0], false);
    m.visible = false;
    flow.push({ m, off: k / 12, y: 1.2 + (k % 4) * 0.9, z: -1.2 + (k % 3) * 1.1, top: k % 4 === 3 });
  }

  // Radiator + selang AIO (langkah 5)
  const rad = kit.group(casing);
  rad.visible = false;
  bx(kit, rad, [0.5, 3.6, 1.6], P.dark, [CW / 2 - 1.8, 3.0, -1.2]);
  for (let k = 0; k < 10; k += 1) bx(kit, rad, [0.4, 0.05, 1.5], P.steel, [CW / 2 - 1.8, 1.4 + k * 0.33, -1.2], false);
  const path = [[-1.0, 0.7, 0], [-1.0, 1.5, -0.2], [1.5, 2.2, -0.6], [3.5, 3.2, -1.2]];
  const tube = [];
  for (let k = 0; k < path.length - 1; k += 1) {
    const a = path[k]; const b = path[k + 1];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const m = bx(kit, rad, [len, 0.14, 0.14], C.blue, [0, 0, 0], false);
    m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]);
    tube.push(m);
  }
  const drops = [];
  for (let k = 0; k < 8; k += 1) {
    const m = bx(kit, rad, [0.2, 0.2, 0.2], C.orange, [0, 0, 0], false);
    drops.push({ m, off: k / 8 });
  }

  // Grafik throttling (langkah 6)
  const thr = kit.group(root);
  thr.position.set(0, 0, 4.6);
  thr.visible = false;
  const temp = bx(kit, thr, [1.2, 1, 1.2], C.red, [-2.2, 0.5, 0]);
  const clock = bx(kit, thr, [1.2, 1, 1.2], C.green, [2.2, 0.5, 0]);
  bx(kit, thr, [3.2, 0.04, 0.06], C.ink, [-2.2, 2.72, 0.7], false);
  const lt = kit.label("Suhu", { height: 0.34, parent: thr });
  const lc = kit.label("Clock CPU", { height: 0.34, parent: thr });
  const ll = kit.label("batas suhu", { height: 0.26, parent: thr });
  ll.sprite.position.set(-4.4, 2.72, 0.7);

  const tag = makeTags(kit, root, [
    { t: "CPU (IHS)", pos: [0, 1.3, 2.5], steps: [0] },
    { t: "Panas dari ratusan\njuta transistor", pos: [-3.6, 1.0, 0], steps: [0], h: 0.28 },
    { t: "Pasta termal (tipis)", pos: [-2.8, 1.1, 1.2], steps: [1] },
    { t: "Dasar tembaga", pos: [-2.8, 2.6, 0.6], steps: [1] },
    { t: "Heat pipe: cairan\nmenguap lalu mengembun", pos: [-3.6, 2.6, 0], steps: [2], h: 0.27 },
    { t: "Sirip aluminium", pos: [3.3, 2.0, 0], steps: [2] },
    { t: "Kipas", pos: [0, 4.2, 1.2], steps: [3] },
    { t: "Udara dingin", pos: [-3.2, 3.2, 3.0], steps: [3] },
    { t: "Intake depan", pos: [-6.2, 1.3, 2.6], steps: [4] },
    { t: "Exhaust belakang", pos: [6.2, 6.0, 2.6], steps: [4] },
    { t: "Exhaust atas", pos: [-1.2, 8.3, 2.0], steps: [4] },
    { t: "Pompa + blok\ndi atas CPU", pos: [-0.8, 3.0, 1.6], steps: [5], h: 0.27 },
    { t: "Radiator + kipas", pos: [4.0, 6.0, 2.2], steps: [5] },
  ]);
  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0, 9.6, 0);

  const S = { i: 0, k: 1, bt: 0, bc: 1, ph: 0 };
  const tmp = { x: 0, y: 0, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } };
  return {
    setStep(i) {
      S.i = i;
      main.set(TEXT[i]);
      tag(i);
      paste.visible = i === 1;
      aio.visible = i === 5;
      rad.visible = i === 5;
      thr.visible = i === 6;
      casing.visible = i >= 4 && i <= 5;
      tube.forEach((m) => { m.visible = i === 5; });
      drops.forEach((d) => { d.m.visible = i === 5; });
      lt.sprite.position.set(-2.2, 1.6, 0);
      lc.sprite.position.set(2.2, 1.6, 0);
    },
    update(dt, t) {
      const i = S.i;
      // skala dan posisi demo
      const small = i >= 4 && i <= 5;
      S.k = approach(S.k, small ? 0.42 : i === 6 ? 0.6 : 1, dt, 4);
      demo.scale.setScalar(S.k);
      demo.position.set(small ? -1.0 : 0, small ? 0.2 : 0, 0);
      // pendingin udara: terangkat saat langkah 1
      S.ph = approach(S.ph, i === 1 ? 2.2 : 0, dt, 4);
      air.position.y = S.ph;
      air.visible = i !== 5 && i !== 0;
      pulse(hot, i === 0, t);
      blades.rotation.y -= dt * (i >= 3 && i <= 4 ? 10 : i === 2 ? 3 : 0);
      caseFans.forEach((f) => { f.rotation.y -= dt * (i >= 4 && i <= 5 ? 8 : 0); });
      heat.forEach((h) => {
        const on = i === 2;
        h.m.visible = on;
        if (!on) return;
        const f = (t * 0.5 + h.off) % 1;
        h.m.position.set(h.x, 0.6 + f * 2.2, 0);
      });
      wind.forEach((w) => {
        const on = i === 3;
        w.m.visible = on;
        if (!on) return;
        const f = (t * 0.7 + w.off) % 1;
        w.m.position.set(-2.4 + f * 4.8, w.y, 1.1 + 0.0);
      });
      // aliran udara casing: depan (-x) ke belakang (+x) dan atas
      flow.forEach((fl) => {
        const on = i === 4;
        fl.m.visible = on;
        if (!on) return;
        const f = (t * 0.25 + fl.off) % 1;
        fl.m.position.set(-5.4 + f * 10.8, fl.top ? 1.2 + f * 6.4 : fl.y + (f > 0.5 ? (f - 0.5) * 3 : 0), fl.z);
        fl.m.rotation.z = 0;
        if (fl.top) fl.m.position.x = -5 + f * 3.8;
      });
      // cairan AIO
      drops.forEach((d) => {
        if (i !== 5) return;
        const f = (t * 0.35 + d.off) % 1;
        along(path, f, tmp);
        d.m.position.set(tmp[0], tmp[1], tmp[2]);
      });
      // grafik throttling
      if (i === 6) {
        S.ph2 = (S.ph2 || 0) + dt;
        const cyc = (S.ph2 % 6) / 6;
        const wantT = cyc < 0.6 ? 0.2 + cyc / 0.6 * 0.9 : 1.1 - (cyc - 0.6) / 0.4 * 0.5;
        const over = wantT > 0.85;
        S.bt = approach(S.bt, wantT * 3.2, dt, 8);
        S.bc = approach(S.bc, over ? 0.55 : 1, dt, 6);
        temp.scale.y = Math.max(0.05, S.bt); temp.position.y = temp.scale.y / 2;
        clock.scale.y = Math.max(0.05, S.bc * 3); clock.position.y = clock.scale.y / 2;
        lt.sprite.position.y = temp.scale.y + 0.6;
        lc.sprite.position.y = clock.scale.y + 0.6;
      }
    },
  };
}
