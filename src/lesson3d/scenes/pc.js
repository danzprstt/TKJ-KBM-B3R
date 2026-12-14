import * as THREE from "three";
import { C, approach } from "../kit.js";
import { bx, cy, buildBoard, buildDimm, buildGpu, buildFan, P } from "../parts.js";

export const view = { pos: [0, 9.5, 22.5], target: [0.3, 5.9, 0] };

const TEXT = [
  "Casing\nRangka dan tempat semua komponen",
  "Motherboard\nDipasang di atas standoff, I/O menghadap belakang",
  "CPU dan pendingin\nPasta termal, lalu pendingin dipasang",
  "RAM\nTakik dicocokkan, tekan sampai pengunci menutup",
  "SSD M.2\nDipasang rebah di slot M.2, diikat satu sekrup",
  "Kartu grafis\nMasuk slot PCIe x16 dan butuh kabel daya",
  "PSU dan kabel\n24-pin, CPU 4+4, PCIe, dan SATA",
  "PC siap menyala\nKipas berputar, lalu POST berjalan",
];

const BOARD_POS = [0, 6.3, 0.0];
// Titik pada motherboard (koordinat papan) menjadi titik dunia
const W = (x, y, z) => new THREE.Vector3(x, BOARD_POS[1] - z, BOARD_POS[2] + y);

export function create({ kit }) {
  const root = kit.group();

  // Casing: alas, pelat belakang, dan rangka depan
  bx(kit, root, [9.6, 0.15, 9.2], P.dark, [0.2, 0.0, 4.3]);
  bx(kit, root, [9.6, 11.4, 0.15], P.dark, [0.2, 5.7, -0.3]);
  [[-4.6], [5.0]].forEach(([x]) => {
    bx(kit, root, [0.15, 11.4, 0.15], P.steel, [x, 5.7, 8.8], false);
    bx(kit, root, [0.15, 0.15, 9.2], P.steel, [x, 11.4, 4.3], false);
  });
  bx(kit, root, [9.6, 0.15, 0.15], P.steel, [0.2, 11.4, 8.8], false);
  [-1.5, 3.5].forEach((x) => [2.5, 5.5, 8.5].forEach((y) => cy(kit, root, 0.1, 0.1, P.gold, [x, y, 0.0], 8).rotation.x = Math.PI / 2));

  // Bagian yang "terbang masuk": group, jarak awal, dan langkah muncul
  const fly = [];
  const add = (g, step, off) => {
    fly.push({ g, step, off, p: 0, base: g.position.clone() });
    return g;
  };

  const bg = kit.group(root);
  bg.position.set(...BOARD_POS);
  bg.rotation.x = Math.PI / 2;
  const { root: boardRoot } = buildBoard(kit, bg);
  add(boardRoot, 1, [0, 6, 0]); // dalam koordinat papan: +y = menuju penonton

  // Pendingin CPU di atas soket
  const cooler = kit.group(bg);
  cooler.position.set(-1.5, 0.3, -1.2);
  bx(kit, cooler, [1.5, 0.14, 1.5], P.copper, [0, 0.07, 0]);
  for (let i = 0; i < 14; i += 1) bx(kit, cooler, [1.5, 2.3, 0.04], P.silver, [0, 1.3, -0.65 + i * 0.1], false);
  [-0.4, 0, 0.4].forEach((z) => kit.beam(P.copper, 0.06, cooler).set(new THREE.Vector3(0, 0.1, z), new THREE.Vector3(0, 2.4, z)));
  const cfan = buildFan(kit, cooler, 1.5, C.blue);
  cfan.g.position.set(0, 2.55, 0);
  add(cooler, 2, [0, 5, 0]);

  // RAM: dua modul di slot 2 dan 4
  const ram = kit.group(bg);
  [1, 3].forEach((i) => {
    const d = buildDimm(kit, ram, { notchX: -0.2 });
    d.rotation.y = Math.PI / 2;
    d.position.set(0.5 + i * 0.4, 0.26, -1.2);
  });
  add(ram, 3, [0, 5, 0]);

  // SSD M.2 rebah di slot
  const ssd = kit.group(bg);
  bx(kit, ssd, [2.0, 0.04, 0.55], P.pcb, [-1.3, 0.2, 0.62]);
  [-1.65, -1.05].forEach((x) => bx(kit, ssd, [0.5, 0.05, 0.4], P.black, [x, 0.25, 0.62]));
  bx(kit, ssd, [0.3, 0.05, 0.3], P.dark, [-0.6, 0.25, 0.62]);
  add(ssd, 4, [0, 4, 0]);

  // Kartu grafis: tegak lurus motherboard (PCB di bidang x-y papan)
  const gpuMount = kit.group(bg);
  gpuMount.position.set(0, 1.4, 1.65);
  gpuMount.rotation.x = -Math.PI / 2;
  const gpu = buildGpu(kit, gpuMount, true);
  add(gpuMount, 5, [0, 6, 0]);

  // PSU di bawah dan kabelnya
  const psu = kit.group(root);
  psu.position.set(2.2, 1.2, 3.4);
  bx(kit, psu, [3.75, 2.15, 3.5], P.black, [0, 0, 0]);
  const pfan = buildFan(kit, psu, 2.0, C.grey);
  pfan.g.position.set(0, 1.12, 0);
  bx(kit, psu, [1.5, 0.7, 0.02], C.green, [0, 0, 1.76], false);
  add(psu, 6, [0, 0, 6]);

  const cables = [
    { from: new THREE.Vector3(1.4, 1.9, 3.0), to: W(3.5, 0.6, -1.4), via: new THREE.Vector3(4.4, 4, 2.0) },
    { from: new THREE.Vector3(1.4, 2.2, 3.0), to: W(-2.9, 0.4, -2.85), via: new THREE.Vector3(-4.2, 9.0, 3.0) },
    { from: new THREE.Vector3(1.0, 2.2, 3.4), to: W(3.2, 2.3, 2.85), via: new THREE.Vector3(3.6, 3.0, 4.0) },
  ].map((c) => {
    const a = kit.beam(P.black, 0.1, root);
    const b = kit.beam(P.black, 0.1, root);
    a.set(c.from, c.via);
    b.set(c.via, c.to);
    return { a, b };
  });

  const main = kit.label(TEXT[0], { height: 0.7, parent: root });
  main.sprite.position.set(0.2, 12.3, 0);

  const S = { step: 0, run: 0 };

  return {
    setStep(i) {
      S.step = i;
      main.set(TEXT[i]);
    },
    update(dt, t) {
      const i = S.step;
      fly.forEach((f) => {
        f.p = approach(f.p, i >= f.step ? 1 : 0, dt, 4);
        const k = 1 - f.p;
        f.g.position.set(f.base.x + f.off[0] * k, f.base.y + f.off[1] * k, f.base.z + f.off[2] * k);
        f.g.visible = f.p > 0.02;
      });
      cables.forEach((c) => {
        c.a.mesh.visible = c.b.mesh.visible = i >= 6 && fly[fly.length - 1].p > 0.95;
      });
      S.run = approach(S.run, i === 7 ? 1 : 0.0, dt, 3);
      const speed = i === 7 ? 12 : 0;
      cfan.rotor.rotation.y = t * speed;
      pfan.rotor.rotation.y = t * speed * 0.7;
      gpu.fans.forEach((f) => (f.rotation.y = t * speed));
    },
  };
}
