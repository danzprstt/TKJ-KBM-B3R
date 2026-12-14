import { C, approach } from "../kit.js";
import { bx, cy, P } from "../parts.js";

export const view = { pos: [0, 7.5, 11.5], target: [0, 0.4, 0] };

const TEXT = [
  "Tiga jenis penyimpanan\nHDD, SSD SATA, SSD M.2 NVMe",
  "HDD: piringan magnetik berputar\n5.400 atau 7.200 RPM (umumnya)",
  "HDD: head digerakkan lengan aktuator\nBagian yang bergerak membuatnya lebih lambat",
  "SSD SATA 2,5 inci\nChip NAND dan controller, tanpa bagian bergerak",
  "SSD M.2 NVMe 2280\n22 x 80 mm, kunci M, lewat PCIe",
  "Perbandingan kecepatan\nSATA sekitar 600 MB/s, NVMe lebih dari 3.500 MB/s",
];

function sataPort(kit, g, z, w = 2.5) {
  bx(kit, g, [1.4, 0.2, 0.28], P.black, [-0.35, 0.0, z]);
  bx(kit, g, [0.7, 0.2, 0.28], P.black, [0.75, 0.0, z]);
  for (let i = 0; i < 7; i += 1) bx(kit, g, [0.05, 0.05, 0.05], P.gold, [-0.95 + i * 0.12, 0.0, z + 0.15], false);
  for (let i = 0; i < 15; i += 1) bx(kit, g, [0.03, 0.05, 0.05], P.gold, [-0.95 + 1.15 + i * 0.05, 0.0, z + 0.15], false);
}

export function create({ kit }) {
  const root = kit.group();

  // HDD 3,5 inci
  const hdd = kit.group(root);
  hdd.position.set(-5.4, 0, 0);
  bx(kit, hdd, [2.5, 0.65, 3.7], P.steel, [0, 0.33, 0]);
  const hddCover = kit.group(hdd);
  bx(kit, hddCover, [2.5, 0.06, 3.7], P.silver, [0, 0.68, 0]);
  const platters = kit.group(hdd);
  platters.position.set(0, 0.42, -0.5);
  [0, 0.12].forEach((y) => {
    cy(kit, platters, 1.0, 0.03, P.silver, [0, y, 0], 32);
    cy(kit, platters, 0.25, 0.04, P.dark, [0, y, 0], 16);
  });
  bx(kit, platters, [0.5, 0.01, 0.04], C.blue, [0.6, 0.15, 0], false);
  cy(kit, hdd, 0.12, 0.3, P.black, [0, 0.42, -0.5], 12);
  // Lengan aktuator dan magnet
  const arm = kit.group(hdd);
  arm.position.set(0.85, 0.44, 1.05);
  bx(kit, arm, [0.12, 0.05, 1.75], P.dark, [0, 0, -0.85]).rotation.y = 0;
  bx(kit, arm, [0.18, 0.03, 0.2], C.orange, [0, -0.01, -1.75], false);
  cy(kit, arm, 0.15, 0.12, P.black, [0, 0, 0], 12);
  bx(kit, hdd, [0.5, 0.1, 0.8], P.black, [0.95, 0.5, 1.3], false);
  bx(kit, hdd, [2.4, 0.04, 3.5], P.pcb, [0, -0.04, 0]);
  sataPort(kit, hdd, 1.9);

  // SSD 2,5 inci SATA
  const ssd = kit.group(root);
  ssd.position.set(0, 0, 0);
  bx(kit, ssd, [2.5, 0.2, 3.7], P.steel, [0, 0.1, 0]);
  bx(kit, ssd, [2.3, 0.04, 3.2], P.pcb, [0, 0.22, -0.2]);
  [-0.55, 0.55].forEach((x) => [-1.35, -0.35].forEach((z) => bx(kit, ssd, [0.75, 0.06, 0.8], P.black, [x, 0.27, z])));
  bx(kit, ssd, [0.65, 0.06, 0.65], P.dark, [0, 0.27, 0.75]);
  bx(kit, ssd, [0.4, 0.05, 0.3], C.blue, [0.9, 0.27, 0.8], false);
  const ssdCover = kit.group(ssd);
  bx(kit, ssdCover, [2.5, 0.05, 3.7], P.silver, [0, 0.31, 0]);
  sataPort(kit, ssd, 1.9);

  // M.2 2280 (diperbesar 1,6x agar terbaca)
  const m2 = kit.group(root);
  m2.position.set(5.2, 0.1, 0);
  m2.scale.setScalar(1.6);
  m2.rotation.y = Math.PI / 2;
  bx(kit, m2, [2.0, 0.04, 0.55], P.pcb, [0, 0, 0]);
  [[-0.5, 0.0], [0.15, 0.0]].forEach(([x]) => bx(kit, m2, [0.55, 0.05, 0.4], P.black, [x, 0.045, 0]));
  bx(kit, m2, [0.3, 0.05, 0.3], P.dark, [0.65, 0.045, 0]);
  bx(kit, m2, [0.3, 0.03, 0.4], C.blue, [-0.85, 0.04, 0], false);
  // Kontak emas dengan celah untuk kunci M
  for (let i = 0; i < 20; i += 1) {
    const z = -0.24 + i * 0.026;
    if (i >= 12 && i <= 15) continue;
    bx(kit, m2, [0.1, 0.01, 0.014], P.gold, [1.03, 0.025, z], false);
  }
  cy(kit, m2, 0.07, 0.05, P.silver, [-0.97, 0.04, 0], 10);

  const names = [
    ["HDD 3,5 inci", hdd, -5.4],
    ["SSD SATA 2,5 inci", ssd, 0],
    ["SSD M.2 NVMe", m2, 5.2],
  ];
  names.forEach(([n, , x]) => {
    const l = kit.label(n, { height: 0.34, parent: root });
    l.sprite.position.set(x, 2.1, 0);
  });
  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0, 4.3, 0);

  // Grafik batang kecepatan (langkah terakhir)
  const bars = [
    { x: -3, h: 0.35, c: C.grey, t: "HDD\npaling lambat" },
    { x: 0, h: 0.86, c: C.orange, t: "SATA\n~600 MB/s" },
    { x: 3, h: 5.0, c: C.green, t: "NVMe\n>3.500 MB/s" },
  ].map((b) => {
    const g = kit.group(root);
    g.position.set(b.x, 0, 4.6);
    const box = bx(kit, g, [1.2, 1, 1.2], b.c, [0, 0.5, 0]);
    const l = kit.label(b.t, { height: 0.3, parent: g });
    return { g, box, l, h: b.h, cur: 0.001 };
  });

  const S = { step: 0, cover1: 0, cover2: 0, armA: 0, spin: 0, lift: [0, 0, 0] };

  return {
    setStep(i) {
      S.step = i;
      main.set(TEXT[i]);
    },
    update(dt, t) {
      const i = S.step;
      S.cover1 = approach(S.cover1, i === 1 || i === 2 ? 1 : 0, dt, 4);
      S.cover2 = approach(S.cover2, i === 3 ? 1 : 0, dt, 4);
      hddCover.position.set(0, S.cover1 * 2.2, 0);
      hddCover.position.z = S.cover1 * 0.8;
      ssdCover.position.set(0, S.cover2 * 2.0, S.cover2 * 0.8);
      const spin = i === 1 || i === 2;
      S.spin = approach(S.spin, spin ? 6 : 0.4, dt, 2);
      platters.rotation.y -= dt * S.spin;
      const sweep = i === 2 ? Math.sin(t * 1.6) * 0.3 : 0;
      S.armA = approach(S.armA, sweep, dt, 6);
      arm.rotation.y = S.armA + 0.15;
      const want = [i === 1 || i === 2 ? 0.6 : 0, i === 3 ? 0.6 : 0, i === 4 ? 0.8 : 0];
      [hdd, ssd, m2].forEach((g, n) => {
        S.lift[n] = approach(S.lift[n], want[n], dt, 6);
      });
      hdd.position.y = S.lift[0];
      ssd.position.y = S.lift[1];
      m2.position.y = 0.1 + S.lift[2];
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
