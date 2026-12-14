import { C, approach } from "../kit.js";
import { buildBoard, buildDimm, P } from "../parts.js";

export const view = { pos: [0, 9.5, 9.5], target: [0, 0.3, 0.3] };

// Tiap langkah menyorot satu bagian: name, spec, dan posisi label.
const STEPS = [
  { key: null, name: "Motherboard ATX", spec: "305 x 244 mm", at: [0, 2.2, 0] },
  { key: "cpu", name: "Soket CPU", spec: "Tempat prosesor", at: [-1.5, 2.6, -1.2] },
  { key: "dimm", name: "Slot RAM (DIMM)", spec: "4 slot, 2 modul terpasang", at: [1.1, 2.6, -1.2] },
  { key: "pcie", name: "Slot PCIe", spec: "x16 untuk kartu grafis, x1 untuk kartu lain", at: [-0.3, 2.6, 2.0] },
  { key: "m2", name: "Slot M.2", spec: "Untuk SSD NVMe/SATA", at: [-1.3, 2.4, 0.6] },
  { key: "sata", name: "Port SATA", spec: "Untuk SSD/HDD SATA", at: [3.0, 2.4, 2.0] },
  { key: "chipset", name: "Chipset", spec: "Penghubung CPU dan perangkat", at: [2.3, 2.4, 1.5] },
  { key: "vrm", name: "VRM", spec: "Menurunkan 12 V untuk CPU", at: [-2.2, 2.6, -2.2] },
  { key: "power", name: "Konektor daya", spec: "24-pin ATX dan 8-pin CPU", at: [0.6, 2.6, -2.9] },
  { key: "io", name: "Panel I/O", spec: "USB, LAN, audio", at: [-3.2, 2.4, 0] },
  { key: "bios", name: "Baterai CMOS dan chip BIOS", spec: "Menjaga jam dan pengaturan", at: [1.9, 2.4, 2.6] },
];

export function create({ kit }) {
  const root = kit.group();
  const { parts } = buildBoard(kit, root);

  // Dua modul RAM terpasang di slot 2 dan 4 (warna sama = dual channel)
  [1, 3].forEach((i) => {
    const d = buildDimm(kit, parts.dimm, { notchX: -0.2 });
    d.rotation.y = Math.PI / 2;
    d.position.set(0.5 + i * 0.4, 0.26, -1.2);
  });

  const lab = kit.label(STEPS[0].name + "\n" + STEPS[0].spec, { height: 0.5, parent: root });
  let cur = 0;
  const lift = {};
  Object.keys(parts).forEach((k) => (lift[k] = 0));

  const place = (i) => {
    const s = STEPS[i];
    lab.set(`${s.name}\n${s.spec}`);
    lab.sprite.position.set(...s.at);
  };
  place(0);

  return {
    setStep(i) {
      cur = i;
      place(i);
    },
    update(dt) {
      const key = STEPS[cur].key;
      Object.entries(parts).forEach(([k, g]) => {
        lift[k] = approach(lift[k], k === key ? 0.9 : 0, dt, 8);
        g.position.y = lift[k];
      });
    },
  };
}
