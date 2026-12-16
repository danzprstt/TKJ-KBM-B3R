import { C, approach, along } from "../kit.js";
import { bx, cy, P } from "../parts.js";
import { makeTags, makeHighlight, pulse } from "../detail.js";

export const view = { pos: [-3.5, 10.5, 12.5], target: [-0.5, 1.4, 0] };

const TEXT = [
  "Kartu grafis (GPU)\nPapan sendiri dengan banyak komponen",
  "Port keluaran\nDVI, HDMI, dan DisplayPort di braket",
  "Kipas dan shroud\nMendorong udara ke heatsink",
  "Heatsink dan heat pipe\nPipa tembaga membawa panas ke sirip",
  "Plat tembaga, pasta, thermal pad\nMenyalurkan panas dari chip",
  "Di dalam chip GPU\nBanyak unit hitung paralel",
  "VRAM (GDDR)\nMemori khusus di sekeliling GPU",
  "Regulator dan daya\nSlot 75 W, 6-pin 75 W, 8-pin 150 W",
  "BIOS, PCIe, dan bridge\nFirmware, jalur ke motherboard, kartu ganda",
];

// offset y [heatsink, shroud] per langkah
const OFF = [[0, 0], [0, 0], [0, 3.6], [2.5, 6.6], [5.2, 6.6], [7, 8], [7, 8], [7, 8], [7, 8]];

const Y = 0.3;
const VRAM = [[-1.15, -1.1], [-1.15, 0], [-1.15, 1.1], [1.55, -1.1], [1.55, 0], [1.55, 1.1], [0.2, -1.45], [0.2, 1.45]];
const PATHS = [
  ...VRAM.map(([x, z]) => ({ pts: [[x, Y + 0.1, z], [0.2 + Math.sign(x - 0.2) * 0.6, Y + 0.1, Math.abs(z) > 1.2 ? Math.sign(z) * 0.6 : 0]], col: C.blue, steps: [6], bi: true })),
  { pts: [[3.0, Y + 0.4, -1.6], [3.0, Y + 0.1, -0.9], [2.0, Y + 0.1, 0], [1.0, Y + 0.1, 0]], col: C.orange, steps: [7] },
  { pts: [[-2.0, Y, 1.7], [-1.3, Y, 0.9], [-0.3, Y + 0.1, 0.5]], col: C.orange, steps: [7] },
  { pts: [[-2.0, Y, 1.7], [-1.1, Y, 1.0], [-0.3, Y + 0.1, 0.3]], col: C.blue, steps: [8] },
];

export function create({ kit }) {
  const root = kit.group();
  const sinkG = kit.group(root);
  const shroudG = kit.group(root);

  // ---------- PCB dan komponen ----------
  bx(kit, root, [8.0, 0.1, 3.4], P.pcb, [0, 0, 0]);
  // GPU: substrat + die + sekrup
  bx(kit, root, [1.7, 0.08, 1.7], P.dark, [0.2, 0.09, 0]);
  const die = bx(kit, root, [1.0, 0.1, 1.0], P.silver, [0.2, 0.2, 0]);
  [[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]].forEach(([dx, dz]) => cy(kit, root, 0.07, 0.1, P.gold, [0.2 + dx * 1.2, 0.12, dz * 1.2], 8));
  // VRAM
  const vramM = VRAM.map(([x, z]) => {
    const m = bx(kit, root, [0.6, 0.08, 0.7], P.black, [x, 0.14, z]);
    bx(kit, root, [0.1, 0.01, 0.1], P.white, [x - 0.2, 0.19, z - 0.25], false);
    return m;
  });
  // VRM: choke, DrMOS, kapasitor, pengontrol PWM
  const vrmY = 0.17;
  for (let k = 0; k < 6; k += 1) {
    const z = -1.25 + k * 0.5;
    bx(kit, root, [0.38, 0.3, 0.38], P.steel, [2.6, vrmY + 0.1, z]);
    bx(kit, root, [0.3, 0.06, 0.3], P.black, [2.2, 0.1, z]);
    cy(kit, root, 0.12, 0.3, P.black, [3.35, 0.2, z], 10);
    cy(kit, root, 0.12, 0.02, P.silver, [3.35, 0.36, z], 10);
  }
  bx(kit, root, [0.4, 0.06, 0.4], P.dark, [1.95, 0.1, 1.45]);
  // Video BIOS (flash kecil berlabel hijau)
  const bios = bx(kit, root, [0.38, 0.06, 0.24], P.black, [-2.6, 0.1, -1.1]);
  bx(kit, root, [0.14, 0.01, 0.1], C.green, [-2.6, 0.14, -1.1], false);
  // Konektor daya 8-pin dan 6-pin di tepi atas
  const pwr8 = bx(kit, root, [0.95, 0.4, 0.5], P.black, [3.0, 0.25, -1.55]);
  const pwr6 = bx(kit, root, [0.7, 0.4, 0.5], P.black, [1.9, 0.25, -1.55]);
  for (let i = 0; i < 8; i += 1) bx(kit, root, [0.05, 0.04, 0.05], P.gold, [2.62 + i * 0.1, 0.46, -1.55], false);
  for (let i = 0; i < 6; i += 1) bx(kit, root, [0.05, 0.04, 0.05], P.gold, [1.68 + i * 0.09, 0.46, -1.55], false);
  // Jari emas PCIe + takik, dan konektor bridge SLI/NVLink
  for (let k = 0; k < 28; k += 1) {
    if (k === 10) continue;
    bx(kit, root, [0.09, 0.04, 0.22], P.gold, [-3.5 + k * 0.1, 0.0, 1.62], false);
  }
  const bridge = kit.group(root);
  for (let k = 0; k < 12; k += 1) bx(kit, bridge, [0.05, 0.05, 0.22], P.gold, [-1.6 + k * 0.1, 0.07, -1.62], false);
  bx(kit, bridge, [1.3, 0.03, 0.06], P.dark, [-1.05, 0.06, -1.48], false);

  // ---------- Braket dan port ----------
  const BX = -4.3;
  bx(kit, root, [0.08, 1.3, 3.5], P.steel, [BX, 0.45, 0]);
  for (let k = 0; k < 9; k += 1) bx(kit, root, [0.1, 0.08, 0.2], P.black, [BX, 0.9, -1.55 + k * 0.35], false);
  const frames = [];
  const frame = (z, w, h) => {
    const f = bx(kit, root, [0.03, h + 0.25, w + 0.25], C.orange, [BX + 0.05, 0.3, z], false);
    f.visible = false;
    frames.push(f);
  };
  const hole = (z, w, h, x) => bx(kit, root, [0.03, h, w], P.black, [x, 0.3, z], false);
  // DVI-D (kartu lama)
  bx(kit, root, [0.4, 0.32, 0.95], P.silver, [BX - 0.2, 0.3, -1.2]);
  hole(-1.2, 0.82, 0.2, BX - 0.41);
  bx(kit, root, [0.02, 0.06, 0.5], P.silver, [BX - 0.42, 0.3, -1.1], false);
  for (let r = 0; r < 3; r += 1) for (let c = 0; c < 8; c += 1) bx(kit, root, [0.02, 0.025, 0.025], P.gold, [BX - 0.42, 0.25 + r * 0.04, -1.5 + c * 0.065], false);
  frame(-1.2, 0.95, 0.32);
  // HDMI
  bx(kit, root, [0.4, 0.22, 0.55], P.silver, [BX - 0.2, 0.3, -0.38]);
  hole(-0.38, 0.46, 0.1, BX - 0.41);
  hole(-0.38, 0.3, 0.06, BX - 0.41);
  frame(-0.38, 0.55, 0.22);
  // DisplayPort x3
  [0.2, 0.8, 1.4].forEach((z) => {
    bx(kit, root, [0.4, 0.24, 0.5], P.silver, [BX - 0.2, 0.3, z]);
    hole(z, 0.4, 0.14, BX - 0.41);
    const cut = bx(kit, root, [0.04, 0.09, 0.09], P.silver, [BX - 0.42, 0.34, z + 0.2], false);
    cut.rotation.x = Math.PI / 4;
    frame(z, 0.5, 0.24);
  });
  // Colokan kabel (HDMI dan DP) yang masuk pada langkah port
  const plugs = [];
  const plug = (z, w, h) => {
    const g = kit.group(root);
    g.position.set(BX - 0.4, 0.3, z);
    bx(kit, g, [0.4, h - 0.04, w - 0.06], P.steel, [0.1, 0, 0]);
    bx(kit, g, [0.8, h + 0.1, w + 0.08], P.dark, [-0.4, 0, 0]);
    bx(kit, g, [3.0, 0.14, 0.14], P.black, [-2.3, 0, 0], false);
    g.visible = false;
    plugs.push({ g, gap: 2 });
  };
  plug(-0.38, 0.55, 0.22);
  plug(0.8, 0.5, 0.24);

  // ---------- Thermal pad + pasta (tetap di atas chip) ----------
  const pads = kit.group(root);
  bx(kit, pads, [0.9, 0.04, 0.9], P.white, [0.2, 0.275, 0], false);
  VRAM.forEach(([x, z]) => bx(kit, pads, [0.6, 0.14, 0.7], 0x6aa6c9, [x, 0.23, z], false));
  [0, 1, 2, 3, 4, 5].forEach((k) => bx(kit, pads, [0.38, 0.1, 0.38], 0x6aa6c9, [2.6, 0.38 - 0.0, -1.25 + k * 0.5], false));

  // ---------- Heatsink ----------
  bx(kit, sinkG, [1.9, 0.12, 1.9], P.copper, [0.2, 0.36, 0]);
  for (let k = 0; k < 22; k += 1) bx(kit, sinkG, [0.06, 0.7, 2.9], P.silver, [-3.1 + k * 0.28, 0.95, 0]);
  const pipeZ = [-0.55, -0.18, 0.18, 0.55];
  pipeZ.forEach((z) => bx(kit, sinkG, [6.2, 0.1, 0.1], P.copper, [0.1, 0.62, z], false));
  const dots = [];
  for (let k = 0; k < 8; k += 1) {
    const m = bx(kit, sinkG, [0.14, 0.14, 0.14], C.orange, [0, 0.7, 0], false);
    m.visible = false;
    dots.push({ m, off: k / 8, z: pipeZ[k % 4] });
  }

  // ---------- Shroud + kipas ----------
  bx(kit, shroudG, [7.4, 0.12, 3.2], P.dark, [0, 1.4, 0]);
  const fans = [-2.3, 0, 2.3].map((x) => {
    bx(kit, shroudG, [1.95, 0.05, 1.95], P.black, [x, 1.46, 0], false);
    const g = kit.group(shroudG);
    g.position.set(x, 1.5, 0);
    cy(kit, g, 0.22, 0.06, P.silver, [0, 0.02, 0], 12);
    for (let b = 0; b < 9; b += 1) {
      const bl = bx(kit, g, [0.75, 0.03, 0.22], P.steel, [0, 0, 0], false);
      bl.position.set(Math.cos((b / 9) * Math.PI * 2) * 0.55, 0, Math.sin((b / 9) * Math.PI * 2) * 0.55);
      bl.rotation.y = -(b / 9) * Math.PI * 2 + 0.5;
    }
    return g;
  });
  const air = [];
  for (let k = 0; k < 6; k += 1) {
    const m = bx(kit, root, [0.1, 0.4, 0.1], C.blue, [0, 0, 0], false);
    m.visible = false;
    air.push({ m, x: -2.3 + (k % 3) * 2.3 + (k > 2 ? 0.4 : -0.3), off: k * 0.17 });
  }

  // ---------- Peta isi chip (langkah 5) ----------
  const map = kit.group(root);
  map.position.set(0.2, 2.8, 0);
  bx(kit, map, [3.8, 0.06, 3.4], P.silver, [0, 0, 0]);
  [[-1.8, -1.6], [1.8, -1.6], [-1.8, 1.6], [1.8, 1.6]].forEach(([x, z]) => bx(kit, map, [0.03, 2.6, 0.03], C.grey, [x * 0.55, -1.3, z * 0.3], false));
  const mapParts = [];
  const mp = (w, d, x, z, col) => {
    const m = bx(kit, map, [w, 0.14, d], col, [x, 0.1, z]);
    mapParts.push(m);
    return m;
  };
  for (let r = 0; r < 3; r += 1) for (let c = 0; c < 4; c += 1) mp(0.55, 0.42, -0.75 + c * 0.62, -0.95 + r * 0.52, C.green);
  for (let c = 0; c < 4; c += 1) mp(0.45, 0.32, -0.75 + c * 0.62, 0.8, C.orange);
  for (let c = 0; c < 4; c += 1) mp(0.45, 0.32, -0.75 + c * 0.62, 1.22, C.blue);
  mp(0.4, 2.6, -1.6, -0.1, P.dark);
  mp(0.4, 2.6, 1.6, -0.1, P.dark);
  mp(0.5, 0.4, -1.1, -1.55, C.red);
  mp(0.5, 0.4, 0.0, -1.55, C.white);
  map.visible = false;

  // ---------- Sorotan ----------
  const hlDie = makeHighlight(kit, root, [1.7, 1.7], [0.2, 0.065, 0]);
  const hlVram = VRAM.map(([x, z]) => makeHighlight(kit, root, [0.6, 0.7], [x, 0.065, z]));
  const hlVrm = makeHighlight(kit, root, [1.6, 3.2], [2.75, 0.065, -0.0]);
  const hlPwr = makeHighlight(kit, root, [2.0, 0.5], [2.45, 0.065, -1.55]);
  const hlBios = makeHighlight(kit, root, [0.38, 0.24], [-2.6, 0.065, -1.1]);
  const hlPcie = makeHighlight(kit, root, [2.8, 0.22], [-2.1, 0.065, 1.62]);
  const hlBridge = makeHighlight(kit, root, [1.2, 0.22], [-1.05, 0.065, -1.62]);
  const hlPads = makeHighlight(kit, root, [0.9, 0.9], [0.2, 0.065, 0]);

  // ---------- Jalur data/daya ----------
  const tmp = { x: 0, y: 0, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } };
  const flows = PATHS.map((p) => {
    const pk = [];
    for (let n = 0; n < 3; n += 1) {
      const m = bx(kit, root, [0.14, 0.1, 0.14], p.col, [0, 0, 0], false);
      m.visible = false;
      pk.push({ m, off: n / 3, rev: p.bi && n % 2 === 1 });
    }
    return { ...p, pk };
  });

  const tag = makeTags(kit, root, [
    { t: "DVI-D\n(kartu lama)", pos: [-5.6, 1.9, -1.2], steps: [1], h: 0.26 },
    { t: "HDMI", pos: [-5.6, 2.9, -0.38], steps: [1], h: 0.28 },
    { t: "DisplayPort x3", pos: [-5.6, 1.9, 0.8], steps: [1], h: 0.28 },
    { t: "Braket ke casing", pos: [-5.6, 0.2, 0.0], steps: [1], h: 0.26 },
    { t: "Shroud + kipas", pos: [0, 2.4, 2.2], steps: [2], h: 0.3 },
    { t: "Udara dingin", pos: [-3.7, 4.0, 0], steps: [2], h: 0.28 },
    { t: "Sirip heatsink", pos: [-2.0, 3.7, 2.0], steps: [3], h: 0.28 },
    { t: "Heat pipe tembaga", pos: [1.6, 3.4, 2.0], steps: [3], h: 0.28 },
    { t: "Plat tembaga", pos: [0.2, 5.6, 1.6], steps: [4], h: 0.28 },
    { t: "Pasta termal\ndi atas GPU", pos: [-2.2, 1.4, 0.2], steps: [4], h: 0.26 },
    { t: "Thermal pad\n(VRAM dan VRM)", pos: [3.8, 1.5, 1.8], steps: [4], h: 0.26 },
    { t: "Unit hitung (SM/CU)", pos: [-2.6, 3.5, -1.0], steps: [5], h: 0.28 },
    { t: "Ray tracing", pos: [-2.7, 3.2, 1.0], steps: [5], h: 0.26 },
    { t: "Tensor (AI)", pos: [-2.5, 3.0, 1.6], steps: [5], h: 0.26 },
    { t: "Pengontrol memori", pos: [4.2, 3.6, 0.0], steps: [5], h: 0.26 },
    { t: "Video encode\ndan layar", pos: [0.2, 3.3, -2.5], steps: [5], h: 0.26 },
    { t: "Chip memori GDDR", pos: [-2.9, 1.2, 1.7], steps: [6], h: 0.3 },
    { t: "2-24 GB: frame buffer,\ntekstur, shader", pos: [0.2, 1.9, 2.5], steps: [6], h: 0.26 },
    { t: "VRM:\nchoke + MOSFET\n+ kapasitor", pos: [3.6, 1.7, 2.0], steps: [7], h: 0.26 },
    { t: "6-pin 75 W\n8-pin 150 W", pos: [2.4, 1.3, -2.4], steps: [7], h: 0.26 },
    { t: "Slot PCIe: 75 W", pos: [-2.0, 0.9, 2.5], steps: [7], h: 0.26 },
    { t: "Video BIOS", pos: [-2.6, 0.9, -1.9], steps: [8], h: 0.28 },
    { t: "Jari emas PCIe", pos: [-2.0, 0.9, 2.5], steps: [8], h: 0.28 },
    { t: "Bridge\nSLI/NVLink/CrossFire", pos: [-1.0, 1.0, -2.4], steps: [8], h: 0.26 },
  ]);
  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(-0.5, 7.4, 0);

  const S = { i: 0, o: [0, 0] };
  return {
    setStep(i) {
      S.i = i;
      main.set(TEXT[i]);
      tag(i);
      map.visible = i === 5;
      frames.forEach((f) => { f.visible = i === 1; });
    },
    update(dt, t) {
      const i = S.i;
      OFF[i].forEach((w, n) => { S.o[n] = approach(S.o[n], w, dt, 4); });
      sinkG.position.y = S.o[0];
      shroudG.position.y = S.o[1];
      sinkG.visible = S.o[0] < 6.5;
      shroudG.visible = S.o[1] < 7.5;
      fans.forEach((f) => { f.rotation.y -= dt * (i <= 2 ? 9 : 2); });
      plugs.forEach((p) => {
        p.gap = approach(p.gap, i === 1 ? 0 : 2, dt, 3);
        p.g.visible = p.gap < 1.95;
        p.g.position.x = BX - 0.4 - p.gap;
      });
      pulse(hlDie, i === 5, t);
      hlVram.forEach((h) => pulse(h, i === 6, t));
      pulse(hlVrm, i === 7, t);
      pulse(hlPwr, i === 7, t);
      pulse(hlBios, i === 8, t);
      pulse(hlPcie, i === 8, t);
      pulse(hlBridge, i === 8, t);
      pulse(hlPads, i === 4, t);
      pads.visible = true;
      dots.forEach((d) => {
        d.m.visible = i === 3;
        if (i !== 3) return;
        d.m.position.set(0.2 - ((t * 0.5 + d.off) % 1) * 3.3, 0.7, d.z);
      });
      air.forEach((a) => {
        a.m.visible = i === 2;
        if (i !== 2) return;
        const f = (t * 0.8 + a.off) % 1;
        a.m.position.set(a.x, 4.2 - f * 2.5, a.x > 0 ? 0.3 : -0.3);
      });
      mapParts.forEach((m, n) => { if (m.visible && n < 12) m.scale.y = 0.14 + 0.05 * Math.sin(t * 5 + n); });
      flows.forEach((p) => {
        const on = p.steps.includes(i);
        p.pk.forEach((k) => {
          k.m.visible = on;
          if (!on) return;
          let f = (t * 0.45 + k.off) % 1;
          if (k.rev) f = 1 - f;
          along(p.pts, f, tmp);
          k.m.position.set(tmp.x, tmp.y, tmp.z);
        });
      });
    },
  };
}
