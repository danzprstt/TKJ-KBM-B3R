import { C, approach, along } from "../kit.js";
import { bx, cy, buildBoard, buildDimm, buildGpu, P } from "../parts.js";
import { makeTags, makeHighlight, pulse } from "../detail.js";

export const view = { pos: [-0.5, 13.5, 16], target: [-0.5, 0.6, 0.3] };

const TEXT = [
  "Komponen di motherboard\nSemua terhubung lewat jalur di papan",
  "1. Listrik dari PSU\n24-pin untuk papan, 8-pin untuk CPU",
  "2. Program dimuat\nDari SSD ke RAM, diatur CPU",
  "3. CPU memproses\nAmbil instruksi dari RAM, hitung, kembalikan",
  "4. Tampil di layar\nCPU kirim data ke GPU lewat PCIe, GPU ke monitor",
  "5. Hasil disimpan\nDari RAM kembali ke SSD",
  "6. Perangkat lain\nChipset mengurus USB dan SATA",
];

const Y = 0.28;
const ORANGE = C.orange;

// Jalur data. steps: { langkah: arah } (1 maju, -1 mundur, 0 dua arah).
const PATHS = [
  { pts: [[5.7, Y, -1.4], [3.5, Y, -1.4]], col: ORANGE, steps: { 1: 1 } },
  { pts: [[5.7, Y, -3.6], [-2.9, Y, -3.6], [-2.9, Y, -2.85], [-2.55, Y, -1.9], [-1.5, Y, -1.2]], col: ORANGE, steps: { 1: 1 } },
  { pts: [[3.3, Y, -1.4], [2.5, Y, -0.4], [2.3, Y, 1.2]], col: ORANGE, steps: { 1: 1 } },
  { pts: [[3.3, Y, -1.4], [1.3, Y, -1.4]], col: ORANGE, steps: { 1: 1 } },
  { pts: [[-1.9, Y, 0.62], [-1.5, Y, -0.4], [-1.5, Y, -1.2]], col: C.green, steps: { 2: 1, 5: -1 } },
  { pts: [[-0.8, Y, -1.2], [1.3, Y, -1.2]], col: C.green, steps: { 2: 1, 3: 0, 5: -1 } },
  { pts: [[-1.2, Y, -0.4], [-1.2, Y, 1.2], [-0.5, Y, 1.5]], col: C.blue, steps: { 4: 1 } },
  { pts: [[-3.2, 2.3, 1.05], [-8.0, 2.3, 1.05], [-9.3, 2.3, 1.0]], col: C.white, steps: { 4: 1 } },
  { pts: [[-0.8, Y, -0.6], [1.5, Y, -0.6], [2.3, Y, 1.0]], col: C.blue, steps: { 6: 1 } },
  { pts: [[2.6, Y, 1.5], [3.4, Y, 1.7], [5.4, 0.45, 2.3]], col: C.blue, steps: { 6: 0 } },
  { pts: [[2.3, Y, 0.9], [2.3, Y, 0.2], [-3.0, Y, 0.2], [-3.4, Y, -1.3], [-5.0, 0.45, -1.3]], col: C.blue, steps: { 6: 0 } },
];
const PER_PATH = 5;

export function create({ kit }) {
  const root = kit.group();
  const { root: board } = buildBoard(kit, root);

  // RAM terpasang (dual channel: slot 1 dan 3)
  [0.5, 1.3].forEach((x) => {
    const d = buildDimm(kit, root, { notchX: -0.2 });
    d.position.set(x, 0.22, -1.2);
    d.rotation.y = Math.PI / 2;
  });
  // SSD M.2 terpasang
  bx(kit, root, [2.0, 0.04, 0.55], P.pcb, [-1.05, 0.3, 0.62]);
  [-1.5, -0.95].forEach((x) => bx(kit, root, [0.5, 0.05, 0.4], P.black, [x, 0.34, 0.62]));
  bx(kit, root, [0.32, 0.05, 0.32], P.dark, [-0.38, 0.34, 0.62]);
  // Kartu grafis berdiri di slot PCIe x16
  const gpuG = kit.group(root);
  gpuG.position.set(0, 1.46, 1.55);
  gpuG.rotation.x = -Math.PI / 2;
  gpuG.scale.setScalar(0.9);
  const gpu = buildGpu(kit, gpuG, false);

  // Perangkat luar: PSU, drive SATA, USB, monitor
  const psu = kit.group(root);
  psu.position.set(7.4, 0, -2.4);
  bx(kit, psu, [3.4, 2.6, 3.8], P.dark, [0, 1.3, 0]);
  cy(kit, psu, 0.9, 0.06, P.black, [-1.72, 1.3, 0], 20).rotation.z = Math.PI / 2;
  bx(kit, psu, [0.05, 0.5, 1.4], C.green, [-1.72, 0.45, 0], false);
  const sataDrive = bx(kit, root, [2.2, 0.4, 2.8], P.steel, [6.6, 0.2, 2.6]);
  bx(kit, root, [2.0, 0.02, 1.2], C.blue, [6.6, 0.42, 2.6], false);
  bx(kit, root, [1.3, 0.3, 0.55], C.blue, [-5.6, 0.15, -1.3]);
  bx(kit, root, [0.3, 0.12, 0.3], P.silver, [-4.8, 0.1, -1.3], false);
  const mon = kit.group(root);
  mon.position.set(-9.6, 0, 1.0);
  bx(kit, mon, [1.4, 0.12, 1.8], P.dark, [0, 0.06, 0]);
  bx(kit, mon, [0.2, 1.4, 0.3], P.dark, [0, 0.8, 0]);
  bx(kit, mon, [0.2, 2.5, 4.2], P.black, [0, 2.5, 0]);
  const screen = bx(kit, mon, [0.05, 2.2, 3.8], C.blue, [0.13, 2.5, 0], false);
  const px = [C.orange, C.green, C.white].map((c, n) => bx(kit, mon, [0.06, 0.5, 0.7], c, [0.17, 2.5, -1 + n], false));
  px.forEach((m) => { m.visible = false; });

  // Jalan (jalur) dan paket data
  const tmp = { x: 0, y: 0, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } };
  const paths = PATHS.map((p) => {
    const road = kit.group(root);
    for (let k = 1; k < p.pts.length; k += 1) {
      const a = p.pts[k - 1]; const b = p.pts[k];
      const dx = b[0] - a[0]; const dz = b[2] - a[2]; const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy, dz);
      if (len < 0.01) continue;
      const m = bx(kit, road, [len, 0.04, 0.08], C.grey, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.1, (a[2] + b[2]) / 2], false);
      m.rotation.y = -Math.atan2(dz, dx);
      m.rotation.z = Math.atan2(dy, Math.hypot(dx, dz));
    }
    road.visible = false;
    const pk = [];
    for (let n = 0; n < PER_PATH; n += 1) {
      const m = bx(kit, root, [0.2, 0.14, 0.2], p.col, [0, 0, 0], false);
      m.visible = false;
      pk.push({ m, off: n / PER_PATH, rev: n % 2 === 1 });
    }
    return { ...p, road, pk };
  });

  // Sorotan CPU
  const hlCpu = makeHighlight(kit, root, [1.25, 1.25], [-1.5, 0.13, -1.2]);
  hlCpu.scale.x = 1.0;

  // Panel meter realtime
  const meters = kit.group(root);
  meters.position.set(-1.5, 0, 5.4);
  const names = ["CPU", "RAM", "SSD", "GPU"];
  const bars = names.map((n, k) => {
    const g = kit.group(meters);
    g.position.set(-3.3 + k * 2.2, 0, 0);
    bx(kit, g, [1.5, 0.05, 1.0], P.dark, [0, 0.0, 0]);
    const b = bx(kit, g, [1.0, 1, 0.8], [C.blue, C.orange, C.green, C.red][k], [0, 0.5, 0]);
    const l = kit.label(n, { height: 0.34, parent: g });
    l.sprite.position.set(0, -0.35, 0.8);
    const v = kit.label("0%", { height: 0.3, parent: g });
    return { b, v, cur: 0.05, txt: "" };
  });
  const lm = kit.label("Beban komponen (simulasi)", { height: 0.3, parent: meters });
  lm.sprite.position.set(0, 3.6, 0);
  const LOAD = [[0.1, 0.2, 0.05, 0.05], [0.04, 0.04, 0.02, 0.02], [0.3, 0.65, 0.9, 0.05], [0.9, 0.7, 0.1, 0.05], [0.6, 0.6, 0.05, 0.9], [0.4, 0.5, 0.85, 0.05], [0.25, 0.3, 0.35, 0.08]];

  const tag = makeTags(kit, root, [
    { t: "CPU", pos: [-1.5, 1.6, -1.2], steps: [0, 3] },
    { t: "RAM", pos: [0.9, 1.7, -1.2], steps: [0, 2, 3, 5] },
    { t: "SSD M.2 NVMe", pos: [-1.0, 1.0, 1.2], steps: [0, 2, 5] },
    { t: "GPU", pos: [0, 3.9, 1.5], steps: [0, 4] },
    { t: "Chipset", pos: [2.3, 0.9, 1.6], steps: [0, 6] },
    { t: "Monitor", pos: [-9.6, 5.1, 1.0], steps: [0, 4] },
    { t: "PSU", pos: [7.4, 3.3, -2.4], steps: [0, 1] },
    { t: "24-pin: daya papan", pos: [4.3, 1.6, -0.4], steps: [1] },
    { t: "8-pin: daya CPU", pos: [-2.9, 1.2, -4.2], steps: [1] },
    { t: "Program dari SSD\nsalin ke RAM", pos: [0.3, 2.4, 0.2], steps: [2] },
    { t: "CPU ambil instruksi\ndari RAM, hitung,\nsimpan hasil ke RAM", pos: [0.3, 2.5, -0.2], steps: [3], h: 0.28 },
    { t: "PCIe x16:\njalur ke GPU", pos: [-1.8, 1.4, 0.6], steps: [4] },
    { t: "Kabel HDMI/DP", pos: [-6.0, 2.9, 1.05], steps: [4] },
    { t: "Hasil ditulis\nkembali ke SSD", pos: [0.3, 2.3, 0.2], steps: [5] },
    { t: "Drive SATA", pos: [6.6, 1.2, 2.6], steps: [6] },
    { t: "Port USB", pos: [-5.6, 1.1, -1.3], steps: [6] },
  ]);
  const main = kit.label(TEXT[0], { height: 0.55, parent: root });
  main.sprite.position.set(-0.5, 6.4, -2.5);

  const S = { i: 0, t0: 0 };
  return {
    setStep(i) {
      S.i = i;
      main.set(TEXT[i]);
      tag(i);
      paths.forEach((p) => { p.road.visible = p.steps[i] !== undefined; });
      px.forEach((m) => { m.visible = i === 4; });
      bars.forEach((b) => b.v.set("..."));
    },
    update(dt, t) {
      const i = S.i;
      paths.forEach((p) => {
        const dir = p.steps[i];
        const on = dir !== undefined;
        p.pk.forEach((k) => {
          k.m.visible = on;
          if (!on) return;
          let f = (t * 0.35 + k.off) % 1;
          if (dir === -1 || (dir === 0 && k.rev)) f = 1 - f;
          along(p.pts, f, tmp);
          k.m.position.set(tmp.x, tmp.y + 0.08, tmp.z);
        });
      });
      pulse(hlCpu, i === 3 || i === 2 || i === 5, t);
      gpu.fans.forEach((f) => { f.rotation.y -= dt * (i === 4 ? 12 : 1.2); });
      px.forEach((m, n) => {
        m.position.z = -1 + n + Math.sin(t * 3 + n) * 0.5;
        m.position.y = 2.5 + Math.cos(t * 2.4 + n * 2) * 0.6;
      });
      screen.visible = true;
      // meter realtime
      const want = LOAD[i];
      bars.forEach((b, k) => {
        const jitter = want[k] > 0.1 ? Math.sin(t * (3 + k) + k) * 0.06 : 0;
        const val = Math.min(1, Math.max(0.02, want[k] + jitter));
        b.cur = approach(b.cur, val, dt, 6);
        b.b.scale.y = Math.max(0.05, b.cur * 3);
        b.b.position.y = b.b.scale.y / 2;
        b.v.sprite.position.set(0, b.b.scale.y + 0.4, 0);
        const txt = `${Math.round(b.cur * 20) * 5}%`;
        if (txt !== b.txt) {
          b.txt = txt;
          b.v.set(txt);
        }
      });
    },
  };
}
