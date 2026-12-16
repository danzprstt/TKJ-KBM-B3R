import { C, approach } from "../kit.js";
import { bx, cy, P } from "../parts.js";
import { makeTags } from "../detail.js";

export const view = { pos: [0, 10.5, 14.5], target: [0, 0.4, 0.5] };

const TEXT = [
  "Tiga jenis penyimpanan\nHDD, SSD SATA, SSD M.2 NVMe",
  "HDD: piringan magnetik berputar\n5.400 atau 7.200 RPM (umumnya)",
  "HDD: head digerakkan lengan aktuator\nBagian yang bergerak membuatnya lebih lambat",
  "SSD SATA 2,5 inci\nChip NAND dan controller, tanpa bagian bergerak",
  "SSD M.2 NVMe 2280\n22 x 80 mm, kunci M, lewat PCIe",
  "Perbandingan kecepatan\nSATA sekitar 600 MB/s, NVMe lebih dari 3.500 MB/s",
];

function sata(kit, g, z, y) {
  bx(kit, g, [1.3, 0.28, 0.5], P.black, [-0.95, y, z]);
  bx(kit, g, [2.3, 0.28, 0.5], P.black, [0.9, y, z]);
  for (let i = 0; i < 7; i += 1) bx(kit, g, [0.08, 0.05, 0.3], P.gold, [-1.4 + i * 0.15, y + 0.15, z], false);
  for (let i = 0; i < 15; i += 1) bx(kit, g, [0.08, 0.05, 0.3], P.gold, [0.0 + i * 0.125, y + 0.15, z], false);
}

export function create({ kit }) {
  const root = kit.group();

  // ---------- HDD 3,5 inci ----------
  const hdd = kit.group(root);
  hdd.position.set(-6.2, 0, 0);
  hdd.scale.setScalar(0.85);
  bx(kit, hdd, [4.4, 0.2, 6.4], P.steel, [0, 0.1, 0]);
  [[0, 1], [0, -1]].forEach(([, s]) => bx(kit, hdd, [4.4, 0.9, 0.16], P.steel, [0, 0.55, s * 3.12]));
  [-1, 1].forEach((s) => bx(kit, hdd, [0.16, 0.9, 6.4], P.steel, [s * 2.12, 0.55, 0]));
  cy(kit, hdd, 0.35, 0.4, P.black, [0, 0.4, -0.7], 14);
  const plat = kit.group(hdd);
  plat.position.set(0, 0, -0.7);
  [0.5, 0.82].forEach((y) => {
    cy(kit, plat, 1.85, 0.04, P.silver, [0, y, 0], 36);
    cy(kit, plat, 0.45, 0.06, P.dark, [0, y + 0.01, 0], 14);
  });
  cy(kit, plat, 0.2, 0.14, P.steel, [0, 0.9, 0], 10);
  [1.5, 1.2, 0.95].forEach((r, i) => cy(kit, plat, r, 0.01, i % 2 ? P.silver : P.dark, [0, 0.845 + i * 0.002, 0], 36));
  bx(kit, plat, [0.5, 0.012, 0.05], C.blue, [1.1, 0.86, 0], false);
  // magnet + lengan aktuator
  bx(kit, hdd, [1.1, 0.12, 0.8], P.black, [1.4, 0.95, 2.3]);
  bx(kit, hdd, [1.1, 0.08, 0.8], P.steel, [1.4, 0.26, 2.3]);
  const arm = kit.group(hdd);
  arm.position.set(1.4, 0.6, 2.3);
  cy(kit, arm, 0.17, 0.55, P.dark, [0, 0, 0], 12);
  bx(kit, arm, [0.24, 0.05, 2.2], P.dark, [0, 0, 1.1]);
  bx(kit, arm, [0.1, 0.03, 0.8], P.silver, [0, -0.03, 2.0], false);
  bx(kit, arm, [0.2, 0.05, 0.2], C.orange, [0, -0.06, 2.2], false);
  bx(kit, arm, [0.8, 0.07, 0.6], P.copper, [0, 0, -0.45]);
  const a0 = Math.atan2(0 - 1.4, -0.7 - 2.3);
  // penutup dengan stiker dan sekrup
  const hddCover = kit.group(hdd);
  bx(kit, hddCover, [4.4, 0.1, 6.4], P.silver, [0, 1.05, 0]);
  [[-1.9, -2.9], [1.9, -2.9], [-1.9, 2.9], [1.9, 2.9], [0, 0]].forEach(([x, z]) => cy(kit, hddCover, 0.12, 0.07, P.dark, [x, 1.12, z], 8));
  bx(kit, hddCover, [2.6, 0.02, 1.8], C.blue, [-0.4, 1.11, 2.0], false);
  [0, 1, 2].forEach((k) => bx(kit, hddCover, [2.0 - k * 0.4, 0.02, 0.1], P.white, [-0.7 - k * 0.2, 1.12, 1.6 + k * 0.35], false));
  cy(kit, hddCover, 0.1, 0.03, P.black, [1.6, 1.11, -2.2], 8); // lubang udara
  // PCB controller di bawah (terlihat dari konektor di belakang)
  bx(kit, hdd, [4.0, 0.06, 5.8], P.pcb, [0, -0.06, 0]);
  bx(kit, hdd, [0.9, 0.08, 0.9], P.black, [-0.8, -0.13, -0.5]);
  sata(kit, hdd, 3.1, -0.04);

  // ---------- SSD SATA 2,5 inci ----------
  const ssd = kit.group(root);
  ssd.position.set(0, 0, 0);
  ssd.scale.setScalar(0.95);
  bx(kit, ssd, [3.2, 0.14, 4.6], P.steel, [0, 0.07, 0]);
  [-1, 1].forEach((s) => bx(kit, ssd, [0.1, 0.34, 4.6], P.steel, [s * 1.55, 0.22, 0]));
  [-1, 1].forEach((s) => bx(kit, ssd, [3.2, 0.34, 0.1], P.steel, [0, 0.22, s * 2.25]));
  bx(kit, ssd, [2.9, 0.06, 3.8], P.pcb, [0, 0.18, -0.2]);
  const nand = [[-0.8, -1.2], [0.8, -1.2], [-0.8, 0.0], [0.8, 0.0]];
  nand.forEach(([x, z]) => {
    bx(kit, ssd, [1.2, 0.09, 1.0], P.black, [x, 0.25, z]);
    bx(kit, ssd, [0.2, 0.02, 0.2], P.silver, [x - 0.4, 0.3, z - 0.3], false);
  });
  bx(kit, ssd, [0.95, 0.1, 0.95], P.dark, [-0.8, 0.26, 1.2]); // controller
  bx(kit, ssd, [0.9, 0.08, 0.6], P.black, [0.6, 0.25, 1.3]); // DRAM
  [0.0, 0.2, 0.4].forEach((o) => cy(kit, ssd, 0.08, 0.14, P.steel, [1.2, 0.27, 0.6 + o * 0.5], 8));
  bx(kit, ssd, [0.2, 0.02, 0.2], C.green, [1.2, 0.3, 1.9], false);
  sata(kit, ssd, 2.05, 0.2);
  const ssdCover = kit.group(ssd);
  bx(kit, ssdCover, [3.2, 0.06, 4.6], P.silver, [0, 0.44, 0]);
  bx(kit, ssdCover, [2.0, 0.02, 1.2], C.blue, [0, 0.48, -0.7], false);
  bx(kit, ssdCover, [1.4, 0.02, 0.1], P.white, [0, 0.49, -0.35], false);

  // ---------- M.2 2280 NVMe ----------
  const m2 = kit.group(root);
  m2.position.set(6.2, 0.2, 0);
  m2.scale.setScalar(1.9);
  m2.rotation.y = Math.PI / 2;
  bx(kit, m2, [2.0, 0.04, 0.55], P.pcb, [0, 0, 0]);
  [[-0.55, 0.0], [0.1, 0.0]].forEach(([x]) => bx(kit, m2, [0.5, 0.045, 0.4], P.black, [x, 0.04, 0])); // NAND
  bx(kit, m2, [0.3, 0.045, 0.3], P.dark, [0.6, 0.04, 0]); // controller
  bx(kit, m2, [0.14, 0.03, 0.2], P.black, [0.78, 0.035, 0]); // DRAM kecil
  [-0.3, 0.3, 0.45].forEach((x) => bx(kit, m2, [0.04, 0.02, 0.06], P.gold, [x, 0.03, 0.2], false));
  bx(kit, m2, [0.95, 0.012, 0.25], C.blue, [-0.1, 0.07, 0], false); // stiker
  cy(kit, m2, 0.07, 0.05, P.silver, [-0.97, 0.03, 0], 10); // takik sekrup
  for (let i = 0; i < 20; i += 1) {
    const z = -0.24 + i * 0.026;
    if (i >= 12 && i <= 15) continue; // celah kunci M
    bx(kit, m2, [0.12, 0.01, 0.014], P.gold, [1.03, 0.025, z], false);
  }

  // Label nama perangkat
  [["HDD 3,5 inci", -6.2], ["SSD SATA 2,5 inci", 0], ["SSD M.2 NVMe", 6.2]].forEach(([n, x]) => {
    const l = kit.label(n, { height: 0.36, parent: root });
    l.sprite.position.set(x, 2.5, 0);
  });
  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0, 5.2, 0);
  const tag = makeTags(kit, root, [
    { t: "Piringan", pos: [-6.2, 3.9, -0.7], steps: [1, 2] },
    { t: "Head", pos: [-8.6, 3.9, 1.0], steps: [2] },
    { t: "Voice coil + magnet", pos: [-4.0, 3.2, 2.4], steps: [2] },
    { t: "Chip NAND", pos: [0, 4.0, -1.2], steps: [3] },
    { t: "Controller", pos: [-1.9, 3.2, 1.2], steps: [3] },
    { t: "Cache DRAM", pos: [1.9, 3.2, 1.6], steps: [3] },
    { t: "Konektor SATA", pos: [0, 1.4, 3.4], steps: [3] },
    { t: "NAND", pos: [6.2, 2.8, -1.3], steps: [4] },
    { t: "Controller", pos: [6.2, 2.8, 1.4], steps: [4] },
    { t: "Kunci M\n(kontak emas)", pos: [6.2, 1.6, 3.6], steps: [4] },
    { t: "Takik sekrup", pos: [6.2, 1.6, -3.6], steps: [4] },
  ]);

  const bars = [
    { x: -4.4, h: 0.35, c: C.grey, t: "HDD\npaling lambat" },
    { x: 0, h: 0.86, c: C.orange, t: "SATA\n~600 MB/s" },
    { x: 4.4, h: 5.0, c: C.green, t: "NVMe\n>3.500 MB/s" },
  ].map((b) => {
    const g = kit.group(root);
    g.position.set(b.x, 0, 5.2);
    const box = bx(kit, g, [1.4, 1, 1.4], b.c, [0, 0.5, 0]);
    const l = kit.label(b.t, { height: 0.32, parent: g });
    return { g, box, l, h: b.h, cur: 0.001 };
  });

  const S = { i: 0, c1: 0, c2: 0, spin: 0, ang: a0, lift: [0, 0, 0] };
  return {
    setStep(i) {
      S.i = i;
      main.set(TEXT[i]);
      tag(i);
    },
    update(dt, t) {
      const i = S.i;
      S.c1 = approach(S.c1, i === 1 || i === 2 ? 1 : 0, dt, 4);
      S.c2 = approach(S.c2, i === 3 ? 1 : 0, dt, 4);
      hddCover.position.set(0, S.c1 * 3.2, S.c1 * 0.8);
      ssdCover.position.set(0, S.c2 * 2.6, S.c2 * 0.8);
      S.spin = approach(S.spin, i === 1 || i === 2 ? 6 : 0.3, dt, 2);
      plat.rotation.y -= dt * S.spin;
      S.ang = approach(S.ang, a0 + (i === 2 ? Math.sin(t * 1.6) * 0.25 : 0), dt, 6);
      arm.rotation.y = S.ang;
      const want = [i === 1 || i === 2 ? 0.5 : 0, i === 3 ? 0.5 : 0, i === 4 ? 0.8 : 0];
      want.forEach((w, n) => { S.lift[n] = approach(S.lift[n], w, dt, 6); });
      hdd.position.y = S.lift[0];
      ssd.position.y = S.lift[1];
      m2.position.y = 0.2 + S.lift[2];
      bars.forEach((b) => {
        b.cur = approach(b.cur, i === 5 ? b.h : 0.001, dt, 5);
        b.box.scale.y = b.cur;
        b.box.position.y = b.cur / 2;
        b.l.sprite.position.set(0, b.cur + 0.7, 0);
        b.g.visible = b.cur > 0.01;
      });
    },
  };
}
