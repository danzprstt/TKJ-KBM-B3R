import { C, approach } from "../kit.js";
import { bx, cy, P } from "../parts.js";
import { makeTags, makeHighlight, pulse } from "../detail.js";

export const view = { pos: [0, 9, 12.5], target: [0, 0.4, 0.8] };

const TEXT = [
  "SSD SATA 2,5 inci\nTanpa bagian bergerak",
  "Casing dibuka\nPapan kecil berisi chip",
  "Chip NAND flash\nCell ditumpuk ke atas (3D NAND)",
  "Bit per cell\nSLC 1, MLC 2, TLC 3, QLC 4",
  "Controller\nOtak SSD: ECC, wear leveling, bad block",
  "Cache DRAM\nMenyimpan tabel alamat logis ke fisik",
  "Wear leveling\nPenulisan disebar merata",
  "Antarmuka\nSATA vs NVMe lewat PCIe",
];

const NAND_POS = [[-0.9, -1.3], [0.9, -1.3], [-0.9, 0.2], [0.9, 0.2]];

export function create({ kit }) {
  const root = kit.group();

  // Casing bawah + papan
  bx(kit, root, [3.6, 0.15, 5.2], P.steel, [0, 0.08, 0]);
  [-1.75, 1.75].forEach((x) => bx(kit, root, [0.1, 0.4, 5.2], P.steel, [x, 0.25, 0]));
  [-2.55, 2.55].forEach((z) => bx(kit, root, [3.6, 0.4, 0.1], P.steel, [0, 0.25, z]));
  bx(kit, root, [3.2, 0.06, 4.4], P.pcb, [0, 0.2, -0.2]);

  const cover = kit.group(root);
  bx(kit, cover, [3.6, 0.08, 5.2], P.silver, [0, 0.48, 0]);
  bx(kit, cover, [2.0, 0.02, 1.4], C.blue, [0, 0.53, -0.8], false);

  // NAND
  const nand = NAND_POS.map(([x, z]) => bx(kit, root, [1.4, 0.1, 1.2], P.black, [x, 0.28, z]));
  const stack = kit.group(root);
  stack.position.set(NAND_POS[0][0], 0.33, NAND_POS[0][1]);
  const layers = [];
  for (let k = 0; k < 8; k += 1) {
    layers.push(bx(kit, stack, [1.4, 0.04, 1.2], k % 2 ? P.dark : P.steel, [0, 0, 0]));
  }
  stack.visible = false;

  // Controller dan DRAM
  const ctrl = bx(kit, root, [1.1, 0.12, 1.1], P.dark, [-0.9, 0.29, 1.5]);
  const dram = bx(kit, root, [1.0, 0.1, 0.7], P.black, [0.9, 0.28, 1.6]);
  [-0.8, -0.3, 0.2, 0.7].forEach((x) => bx(kit, root, [0.18, 0.1, 0.12], P.gold, [x, 0.27, -2.2], false));
  // Konektor SATA di tepi depan
  bx(kit, root, [1.3, 0.25, 0.4], P.black, [-0.9, 0.2, 2.6]);
  bx(kit, root, [2.0, 0.25, 0.4], P.black, [0.65, 0.2, 2.6]);
  const hlCtrl = makeHighlight(kit, root, [1.1, 1.1], [-0.9, 0.225, 1.5]);
  const hlDram = makeHighlight(kit, root, [1.0, 0.7], [0.9, 0.225, 1.6]);
  const hlNand = NAND_POS.map(([x, z]) => makeHighlight(kit, root, [1.4, 1.2], [x, 0.225, z]));

  // Aliran data controller <-> NAND
  const pk = [];
  NAND_POS.forEach(([x, z], n) => {
    for (let k = 0; k < 3; k += 1) {
      const m = bx(kit, root, [0.1, 0.06, 0.1], C.orange, [0, 0.4, 0], false);
      m.visible = false;
      pk.push({ m, from: [-0.9, 1.5], to: [x, z], off: k / 3 + n * 0.07 });
    }
  });

  // Tipe cell (langkah 3)
  const cells = kit.group(root);
  cells.position.set(0, 0, 4.4);
  const types = [
    ["SLC", 1, C.green, "paling awet,\nmahal"],
    ["MLC", 2, C.blue, ""],
    ["TLC", 3, C.orange, "paling umum"],
    ["QLC", 4, C.red, "murah, kurang awet"],
  ];
  types.forEach(([n, bits, col, note], i) => {
    const g = kit.group(cells);
    g.position.set(-3.4 + i * 2.3, 0, 0);
    for (let b = 0; b < bits; b += 1) bx(kit, g, [1.0, 0.4, 1.0], col, [0, 0.2 + b * 0.45, 0]);
    const l = kit.label(`${n}\n${bits} bit`, { height: 0.34, parent: g });
    l.sprite.position.set(0, 2.4, 0);
    if (note) {
      const l2 = kit.label(note, { height: 0.26, parent: g });
      l2.sprite.position.set(0, 3.0, 0);
    }
  });
  cells.visible = false;

  // Grid wear leveling (langkah 6)
  const grid = kit.group(root);
  grid.position.set(-2.4, 0, 4.8);
  const cellList = [];
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const m = bx(kit, grid, [0.5, 1, 0.5], C.blue, [c * 0.68, 0.1, r * 0.68]);
      m.scale.y = 0.2;
      cellList.push({ m, n: 0 });
    }
  }
  grid.visible = false;

  // Perbandingan antarmuka (langkah 7)
  const cmp = kit.group(root);
  cmp.position.set(0, 0, 4.4);
  const bSata = bx(kit, cmp, [1.2, 1, 1.2], C.orange, [-2, 0.5, 0]);
  const bNvme = bx(kit, cmp, [1.2, 1, 1.2], C.green, [2, 0.5, 0]);
  const l1 = kit.label("SATA\n~600 MB/s", { height: 0.34, parent: cmp });
  const l2 = kit.label("NVMe (PCIe)\n>3.500 MB/s", { height: 0.34, parent: cmp });
  cmp.visible = false;

  const tag = makeTags(kit, root, [
    { t: "Casing aluminium", pos: [-3.4, 0.9, -2], steps: [1] },
    { t: "Papan PCB", pos: [3.4, 0.9, -2], steps: [1] },
    { t: "Chip NAND", pos: [0, 1.5, -2.5], steps: [2] },
    { t: "Lapisan cell\nditumpuk", pos: [-3.0, 3.2, -1.3], steps: [2] },
    { t: "Controller", pos: [-0.9, 1.4, 2.0], steps: [4] },
    { t: "ECC\nBad block\nTRIM", pos: [-3.3, 1.0, 1.5], steps: [4] },
    { t: "Cache DRAM", pos: [0.9, 1.3, 2.1], steps: [5] },
    { t: "LBA 100 -> blok 7\nLBA 101 -> blok 2", pos: [3.2, 2.1, 1.0], steps: [5], h: 0.26 },
    { t: "Beban tulis disebar ke\nsemua blok", pos: [0, 3.3, 4.8], steps: [6] },
    { t: "Konektor SATA", pos: [0, 0.9, 3.2], steps: [7] },
  ]);
  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0, 5.6, 0);

  const S = { i: 0, cov: 0, spread: 0, h: [0, 0], acc: 0 };
  return {
    setStep(i) {
      S.i = i;
      main.set(TEXT[i]);
      tag(i);
      stack.visible = i === 2;
      cells.visible = i === 3;
      grid.visible = i === 6;
      cmp.visible = i === 7;
      if (i === 6) cellList.forEach((c) => { c.n = 0; });
      l1.sprite.position.set(-2, 1.6, 4.4);
      l2.sprite.position.set(2, 3.2, 4.4);
    },
    update(dt, t) {
      const i = S.i;
      S.cov = approach(S.cov, i >= 1 ? 1 : 0, dt, 4);
      cover.position.set(0, S.cov * 3.2, S.cov * 0.6);
      S.spread = approach(S.spread, i === 2 ? 1 : 0, dt, 3);
      layers.forEach((m, k) => { m.position.y = k * 0.1 * (0.3 + S.spread * 1.6); });
      pulse(hlCtrl, i === 4, t);
      pulse(hlDram, i === 5, t);
      hlNand.forEach((h) => pulse(h, i === 2, t));
      // paket data
      pk.forEach((p) => {
        const on = i === 4;
        p.m.visible = on;
        if (!on) return;
        const f = (t * 0.7 + p.off) % 1;
        p.m.position.set(p.from[0] + (p.to[0] - p.from[0]) * f, 0.4, p.from[1] + (p.to[1] - p.from[1]) * f);
      });
      if (i === 6) {
        S.acc += dt;
        while (S.acc > 0.22) {
          S.acc -= 0.22;
          let lo = cellList[0];
          cellList.forEach((c) => { if (c.n < lo.n) lo = c; });
          lo.n += 1;
          if (cellList.every((c) => c.n >= 3)) cellList.forEach((c) => { c.n = 0; });
        }
        cellList.forEach((c) => {
          const h = 0.2 + c.n * 0.35;
          c.m.scale.y = approach(c.m.scale.y, h, dt, 8);
          c.m.position.y = c.m.scale.y / 2;
        });
      }
      if (i === 7) {
        S.h[0] = approach(S.h[0], 0.9, dt, 4);
        S.h[1] = approach(S.h[1], 4.6, dt, 4);
        bSata.scale.y = S.h[0]; bSata.position.y = S.h[0] / 2;
        bNvme.scale.y = S.h[1]; bNvme.position.y = S.h[1] / 2;
        l1.sprite.position.y = S.h[0] + 0.7;
        l2.sprite.position.y = S.h[1] + 0.7;
      } else {
        S.h = [0.02, 0.02];
      }
    },
  };
}
