import { C, approach } from "../kit.js";
import { bx, cy, P } from "../parts.js";
import { makeTags } from "../detail.js";

export const view = { pos: [1.5, 9, 14.5], target: [0.5, 0.9, 1.0] };

const X0 = -2.4; // sisi belakang slot (dekat braket)
const SLOTS = [
  { lanes: 1, len: 1.0, z: -2.4 },
  { lanes: 4, len: 1.8, z: -0.8 },
  { lanes: 8, len: 2.7, z: 0.8 },
  { lanes: 16, len: 4.6, z: 2.4 },
];

const TEXT = [
  "Slot PCIe\nx1, x4, x8, x16: makin panjang, makin banyak lane",
  "Slot x1\nKartu kecil: Wi-Fi, suara, USB tambahan",
  "Slot x4\nAdaptor SSD NVMe, kartu capture",
  "Slot x8\nKartu jaringan 10 GbE atau RAID",
  "Slot x16\nKartu grafis (GPU)",
  "Kecepatan\nPer arah, slot x16",
  "Daya\nSlot dan kabel PSU",
];

// Kartu yang sesuai tiap slot. Jari emas selalu selebar slotnya.
function slotCard(kit, parent, idx) {
  const s = SLOTS[idx];
  const g = kit.group(parent);
  g.position.set(X0, 0.3, s.z);
  const L = [1.7, 2.6, 3.4, 5.4][idx];
  const H = [0.95, 1.0, 1.1, 1.7][idx];
  const spin = [];
  bx(kit, g, [L, H, 0.06], P.pcb, [L / 2, H / 2 + 0.1, 0]);
  // jari emas dan takik kunci
  bx(kit, g, [s.len - 0.15, 0.12, 0.07], P.gold, [0.12 + (s.len - 0.15) / 2, 0.06, 0], false);
  bx(kit, g, [0.06, 0.14, 0.08], P.pcb, [0.12 + Math.min(0.7, s.len * 0.45), 0.07, 0], false);
  // braket logam
  bx(kit, g, [0.06, H + 0.5, 0.5], P.steel, [-0.08, (H + 0.5) / 2, 0.15]);
  if (idx === 0) {
    // Kartu Wi-Fi: chip dan dua antena
    bx(kit, g, [0.5, 0.45, 0.1], P.black, [0.9, 0.55, 0.06]);
    bx(kit, g, [0.3, 0.3, 0.08], P.dark, [1.4, 0.65, 0.06]);
    [0.05, 0.35].forEach((z) => {
      cy(kit, g, 0.07, 0.2, P.gold, [-0.2, 0.6, z + 0.05], 10).rotation.z = Math.PI / 2;
      cy(kit, g, 0.045, 0.9, P.black, [-0.2, 1.1, z + 0.05], 8);
    });
  } else if (idx === 1) {
    // Adaptor SSD NVMe: modul M.2 menempel di papan
    bx(kit, g, [1.7, 0.4, 0.05], P.pcb, [1.35, 0.55, 0.07]);
    [0.9, 1.5].forEach((x) => bx(kit, g, [0.45, 0.32, 0.06], P.black, [x, 0.55, 0.12]));
    bx(kit, g, [0.28, 0.28, 0.06], P.dark, [1.95, 0.55, 0.12]);
    bx(kit, g, [0.1, 0.1, 0.12], P.silver, [2.2, 0.55, 0.06], false);
  } else if (idx === 2) {
    // NIC 10 GbE: heatsink dan dua port RJ45 di braket
    bx(kit, g, [1.0, 0.6, 0.3], P.dark, [1.5, 0.75, 0.18]);
    for (let k = 0; k < 6; k += 1) bx(kit, g, [0.9, 0.04, 0.34], P.steel, [1.5, 0.52 + k * 0.1, 0.18], false);
    [0.35, 0.75].forEach((y) => bx(kit, g, [0.32, 0.3, 0.4], P.silver, [-0.2, y, 0.2]));
    bx(kit, g, [0.5, 0.3, 0.06], P.black, [2.5, 0.8, 0.06]);
    bx(kit, g, [0.18, 0.12, 0.06], C.green, [2.9, 0.4, 0.06], false);
  } else {
    // GPU: shroud tebal, dua kipas, konektor daya 8-pin di tepi atas
    bx(kit, g, [5.0, 1.35, 0.7], P.dark, [2.8, 0.95, 0.4]);
    [1.5, 3.6].forEach((x) => {
      const f = kit.group(g);
      f.position.set(x, 0.95, 0.77);
      f.rotation.x = Math.PI / 2;
      cy(kit, f, 0.52, 0.04, P.black, [0, 0, 0], 24);
      const r = kit.group(f);
      for (let b = 0; b < 9; b += 1) {
        const p = kit.group(r);
        p.rotation.y = (b / 9) * Math.PI * 2;
        const bl = bx(kit, p, [0.4, 0.03, 0.15], C.blue, [0.26, 0, 0], false);
        bl.rotation.y = 0.5;
      }
      cy(kit, r, 0.12, 0.08, P.silver, [0, 0, 0], 10);
      spin.push(r);
    });
    bx(kit, g, [0.9, 0.3, 0.4], P.black, [4.6, 1.75, 0.4]);
    [0.4, 0.8, 1.2].forEach((y) => bx(kit, g, [0.2, 0.18, 0.4], P.black, [-0.2, y + 0.3, 0.2]));
  }
  return { g, spin, drop: 4 };
}

export function create({ kit }) {
  const root = kit.group();
  bx(kit, root, [10, 0.12, 8], P.pcb, [0, -0.06, 0.2]);

  SLOTS.forEach((s) => {
    bx(kit, root, [s.len, 0.3, 0.26], P.black, [X0 + s.len / 2, 0.15, s.z]);
    bx(kit, root, [0.2, 0.34, 0.3], P.silver, [X0 + s.len + 0.1, 0.17, s.z]);
  });
  SLOTS.forEach((s) => {
    const l = kit.label(`x${s.lanes}\n${s.lanes} lane`, { height: 0.3, parent: root });
    l.sprite.position.set(X0 + s.len + 0.9, 0.8, s.z);
  });

  const cards = SLOTS.map((s, i) => slotCard(kit, root, i));
  cards.forEach((c) => { c.g.visible = false; });
  const tag = makeTags(kit, root, [
    { t: "Kartu Wi-Fi / suara", pos: [-0.5, 2.1, -2.4], steps: [1], h: 0.3 },
    { t: "Adaptor SSD NVMe", pos: [-0.1, 2.2, -0.8], steps: [2], h: 0.3 },
    { t: "NIC 10 GbE / RAID", pos: [0.3, 2.3, 0.8], steps: [3], h: 0.3 },
    { t: "Kartu grafis", pos: [0.8, 3.0, 2.4], steps: [4], h: 0.3 },
  ]);

  // Grafik kecepatan PCIe x16 (di depan papan)
  const bars = [
    ["PCIe 3.0\n~15,8 GB/s", 15.754, C.orange, -3],
    ["PCIe 4.0\n~31,5 GB/s", 31.508, C.blue, 0],
    ["PCIe 5.0\n~63 GB/s", 63.015, C.green, 3],
  ].map(([t, v, c, x]) => {
    const g = kit.group(root);
    g.position.set(x, 0, 5.6);
    const box = bx(kit, g, [1.5, 1, 1.5], c, [0, 0.5, 0]);
    const l = kit.label(t, { height: 0.3, parent: g });
    return { g, box, l, h: v / 12, cur: 0.001 };
  });

  // Daya: slot, PCIe 6-pin, PCIe 8-pin
  const power = kit.group(root);
  [
    ["Slot x16\nsampai 75 W", -3.4, P.silver, 2.0],
    ["PCIe 6-pin\nmaks 75 W", 0, P.black, 1.0],
    ["PCIe 8-pin\nmaks 150 W", 3.4, P.dark, 1.4],
  ].forEach(([t, x, c, w]) => {
    bx(kit, power, [w, 0.4, 0.6], c, [x, 0.2, 5.6]);
    const l = kit.label(t, { height: 0.3, parent: power });
    l.sprite.position.set(x, 1.1, 5.6);
  });

  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0.5, 5.6, 0);

  const S = { i: 0, b: 0, pw: 0 };
  return {
    setStep(i) {
      S.i = i;
      main.set(TEXT[i]);
      tag(i);
    },
    update(dt) {
      const i = S.i;
      cards.forEach((c, k) => {
        c.drop = approach(c.drop, i >= k + 1 ? 0 : 4, dt, 4);
        c.g.position.y = 0.3 + c.drop;
        c.g.visible = c.drop < 3.9;
        c.spin.forEach((r) => { r.rotation.y -= dt * (i === 4 ? 10 : 1.5); });
      });
      S.b = approach(S.b, i === 5 ? 1 : 0, dt, 5);
      bars.forEach((b) => {
        b.cur = Math.max(0.001, b.h * S.b);
        b.box.scale.y = b.cur;
        b.box.position.y = b.cur / 2;
        b.l.sprite.position.set(0, b.cur + 0.7, 0);
        b.g.visible = S.b > 0.02;
      });
      S.pw = approach(S.pw, i === 6 ? 1 : 0, dt, 5);
      power.visible = S.pw > 0.02;
      power.scale.setScalar(Math.max(S.pw, 0.001));
    },
  };
}
