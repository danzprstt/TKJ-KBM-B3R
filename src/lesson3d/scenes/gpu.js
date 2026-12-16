import { C, approach } from "../kit.js";
import { bx, cy, P } from "../parts.js";
import { makeTags, makeHighlight, pulse } from "../detail.js";

export const view = { pos: [0, 9.5, 12], target: [0, 1.2, 0] };

const TEXT = [
  "Kartu grafis (GPU)\nSatu papan, empat lapisan",
  "Kipas dan shroud\nMendorong udara ke heatsink",
  "Heatsink dan heat pipe\nPipa tembaga membawa panas ke sirip",
  "Chip GPU dan VRAM\nGPU di tengah, chip GDDR di sekelilingnya",
  "Daya\nSlot PCIe 75 W, konektor 6-pin 75 W, 8-pin 150 W",
  "Port keluaran\nHDMI dan DisplayPort di braket",
  "Konektor PCIe x16\nKontak emas masuk ke slot motherboard",
];

// offset y tiap lapisan per langkah: [backplate, pcb, heatsink, shroud]
const OFF = [
  [0, 0, 0, 0],
  [0, 0, 0, 3.4],
  [0, 0, 2.2, 6],
  [0, 0, 5, 6],
  [0, 0, 5, 6],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];

export function create({ kit }) {
  const root = kit.group();
  const back = kit.group(root);
  const pcbG = kit.group(root);
  const sinkG = kit.group(root);
  const shroudG = kit.group(root);

  // Backplate
  bx(kit, back, [7.4, 0.08, 3.2], P.dark, [0, -0.5, 0]);

  // PCB
  bx(kit, pcbG, [7.4, 0.08, 3.2], P.pcb, [0, 0, 0]);
  // jari emas PCIe di tepi depan
  for (let k = 0; k < 24; k += 1) bx(kit, pcbG, [0.1, 0.04, 0.25], P.gold, [-2.6 + k * 0.12, 0.0, 1.5], false);
  const die = bx(kit, pcbG, [1.3, 0.14, 1.3], P.black, [0.4, 0.11, 0]);
  bx(kit, pcbG, [0.8, 0.03, 0.8], P.silver, [0.4, 0.2, 0], false);
  // VRAM mengelilingi GPU
  const vramPos = [[-0.7, -1.0], [-0.7, 0], [-0.7, 1.0], [0.4, -1.2], [0.4, 1.2], [1.5, -1.0], [1.5, 0], [1.5, 1.0]];
  const vram = vramPos.map(([x, z]) => bx(kit, pcbG, [0.55, 0.08, 0.65], P.dark, [x, 0.08, z]));
  // VRM (regulator): choke dan MOSFET di sisi kanan
  for (let k = 0; k < 6; k += 1) {
    bx(kit, pcbG, [0.4, 0.28, 0.4], P.steel, [2.7, 0.18, -1.2 + k * 0.48]);
    bx(kit, pcbG, [0.3, 0.06, 0.25], P.black, [3.15, 0.07, -1.2 + k * 0.48]);
  }
  // Konektor daya 8-pin
  const pwr = [1, 2].map((n) => bx(kit, pcbG, [0.9, 0.35, 0.5], P.black, [2.9 - (n - 1) * 1.1, 0.23, -1.55]));
  // Braket + port
  const bracket = bx(kit, pcbG, [0.08, 1.8, 3.2], P.steel, [-3.75, 0.5, 0.0]);
  const ports = [];
  [-1.0, -0.3, 0.4].forEach((z, n) => {
    ports.push(bx(kit, pcbG, [0.3, 0.28, 0.55], n === 0 ? C.blue : P.black, [-3.6, 0.15, z]));
  });
  ports.push(bx(kit, pcbG, [0.3, 0.2, 0.6], P.black, [-3.6, 0.15, 1.1]));
  const hlDie = makeHighlight(kit, pcbG, [1.3, 1.3], [0.4, 0.035, 0]);
  const hlVram = vramPos.map(([x, z]) => makeHighlight(kit, pcbG, [0.55, 0.65], [x, 0.035, z]));
  const hlPwr = makeHighlight(kit, pcbG, [2.0, 0.5], [2.35, 0.035, -1.55]);
  const hlPorts = makeHighlight(kit, pcbG, [0.5, 3.0], [-3.55, 0.035, 0.1]);
  const hlGold = makeHighlight(kit, pcbG, [3.0, 0.3], [-1.2, 0.035, 1.5]);
  hlPorts.visible = false;

  // Heatsink: plat tembaga, heat pipe, sirip
  bx(kit, sinkG, [1.6, 0.14, 1.6], P.copper, [0.4, 0.45, 0]);
  const finMeshes = [];
  for (let k = 0; k < 22; k += 1) finMeshes.push(bx(kit, sinkG, [0.06, 0.7, 2.9], P.silver, [-3.1 + k * 0.28, 0.9, 0], true));
  [-0.45, -0.15, 0.15, 0.45].forEach((z) => {
    bx(kit, sinkG, [6.2, 0.1, 0.1], P.copper, [0.1, 0.62, z], false);
  });
  const heatDots = [];
  for (let k = 0; k < 8; k += 1) {
    const m = bx(kit, sinkG, [0.14, 0.14, 0.14], C.orange, [0, 0.7, 0], false);
    heatDots.push({ m, off: k / 8, z: [-0.45, -0.15, 0.15, 0.45][k % 4] });
  }

  // Shroud + 3 kipas
  bx(kit, shroudG, [7.2, 0.12, 3.1], P.dark, [0, 1.35, 0]);
  [[-2.2], [0], [2.2]].forEach(([x]) => bx(kit, shroudG, [1.9, 0.05, 1.9], P.black, [x, 1.41, 0], false));
  const fans = [-2.2, 0, 2.2].map((x) => {
    const g = kit.group(shroudG);
    g.position.set(x, 1.44, 0);
    cy(kit, g, 0.22, 0.06, P.silver, [0, 0.02, 0], 12);
    for (let b = 0; b < 9; b += 1) {
      const bl = bx(kit, g, [0.75, 0.03, 0.22], P.steel, [0, 0, 0], false);
      bl.position.set(Math.cos((b / 9) * Math.PI * 2) * 0.55, 0, Math.sin((b / 9) * Math.PI * 2) * 0.55);
      bl.rotation.y = -(b / 9) * Math.PI * 2 + 0.5;
    }
    return g;
  });
  // anak panah udara
  const air = [];
  for (let k = 0; k < 6; k += 1) {
    const m = bx(kit, root, [0.1, 0.4, 0.1], C.blue, [0, 0, 0], false);
    m.visible = false;
    air.push({ m, x: -2.2 + (k % 3) * 2.2 + (k > 2 ? 0.4 : -0.3), off: k * 0.17 });
  }

  const tag = makeTags(kit, root, [
    { t: "Shroud + 3 kipas", pos: [0, 2.0, 2.4], steps: [1] },
    { t: "Udara dingin\nmasuk", pos: [-3.3, 3.5, 0], steps: [1] },
    { t: "Sirip aluminium", pos: [-2.0, 4.1, 2.2], steps: [2] },
    { t: "Heat pipe tembaga", pos: [0.6, 3.3, 2.0], steps: [2] },
    { t: "Plat tembaga\nmenempel di GPU", pos: [3.2, 3.1, -0.6], steps: [2] },
    { t: "Chip GPU", pos: [0.4, 1.0, 0], steps: [3] },
    { t: "VRAM (GDDR)", pos: [-1.3, 1.0, -1.7], steps: [3] },
    { t: "VRM (regulator\ntegangan)", pos: [3.1, 1.2, 1.0], steps: [3] },
    { t: "Konektor daya\n8-pin", pos: [2.4, 1.2, -2.2], steps: [4] },
    { t: "Slot PCIe: 75 W", pos: [-1.0, 0.7, 2.4], steps: [4] },
    { t: "Port: HDMI,\nDisplayPort", pos: [-4.4, 1.5, 0], steps: [5] },
    { t: "Braket ke casing", pos: [-4.4, 2.5, 0], steps: [5] },
    { t: "Kontak emas PCIe x16", pos: [-1.0, 0.7, 2.4], steps: [6] },
  ]);
  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0, 6.8, 0);

  const S = { i: 0, o: [0, 0, 0, 0] };
  return {
    setStep(i) {
      S.i = i;
      main.set(TEXT[i]);
      tag(i);
    },
    update(dt, t) {
      const i = S.i;
      const want = OFF[i];
      [back, pcbG, sinkG, shroudG].forEach((g, n) => {
        S.o[n] = approach(S.o[n], want[n], dt, 4);
        g.position.y = S.o[n];
      });
      shroudG.visible = S.o[3] < 5.6;
      sinkG.visible = i <= 2 || S.o[2] < 4.6;
      fans.forEach((f) => { f.rotation.y -= dt * (i <= 1 ? 9 : 2); });
      pulse(hlDie, i === 3, t);
      hlVram.forEach((h) => pulse(h, i === 3, t));
      pulse(hlPwr, i === 4, t);
      pulse(hlPorts, i === 5, t);
      pulse(hlGold, i === 6, t);
      // panas mengalir dari plat ke sirip
      heatDots.forEach((d) => {
        d.m.visible = i === 2;
        if (i !== 2) return;
        const f = (t * 0.5 + d.off) % 1;
        d.m.position.set(0.4 - f * 3.3, 0.7, d.z);
      });
      // udara mengalir turun melewati kipas
      air.forEach((a) => {
        const on = i === 1;
        a.m.visible = on;
        if (!on) return;
        const f = (t * 0.8 + a.off) % 1;
        a.m.position.set(a.x, 3.6 - f * 2.2, (a.x > 0 ? 0.3 : -0.3));
      });
    },
  };
}
