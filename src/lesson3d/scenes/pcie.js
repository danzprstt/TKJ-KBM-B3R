import * as THREE from "three";
import { C, approach } from "../kit.js";
import { bx, cy, P } from "../parts.js";

export const view = { pos: [0, 8, 13], target: [0, 0.8, 0.4] };

// Panjang slot sebanding dengan jumlah lane
const SLOTS = [
  { lanes: 1, len: 1.0, z: -2.4 },
  { lanes: 4, len: 1.8, z: -0.8 },
  { lanes: 8, len: 2.7, z: 0.8 },
  { lanes: 16, len: 4.6, z: 2.4 },
];

const TEXT = [
  "Slot PCIe\nx1, x4, x8, x16: makin panjang, makin banyak lane",
  "Kartu grafis\nMasuk ke slot x16",
  "Kecepatan\nPer arah, slot x16",
  "Daya\nSlot dan kabel PSU",
];

export function create({ kit }) {
  const root = kit.group();
  bx(kit, root, [10, 0.12, 8], P.pcb, [0, -0.06, 0.2]);

  const slotG = kit.group(root);
  SLOTS.forEach((s) => {
    bx(kit, slotG, [s.len, 0.3, 0.26], P.black, [-1.2 + s.len / 2 - 1.2, 0.15, s.z]);
    bx(kit, slotG, [0.2, 0.34, 0.3], P.silver, [-1.2 - 1.2 + s.len + 0.1, 0.17, s.z]);
    const l = kit.label(`x${s.lanes}\n${s.lanes} lane`, { height: 0.3, parent: slotG });
    l.sprite.position.set(-3.1 + s.len + 0.9, 0.7, s.z);
  });

  // Kartu grafis sederhana
  const card = kit.group(root);
  card.rotation.x = Math.PI / 2;
  bx(kit, card, [4.6, 0.08, 1.2], P.pcb, [0, 0, 0]);
  bx(kit, card, [4.2, 0.55, 1.1], P.dark, [0, 0.35, 0]);
  [-1.1, 1.1].forEach((x) => cy(kit, card, 0.45, 0.06, P.black, [x, 0.66, 0], 20));
  bx(kit, card, [4.0, 0.03, 0.15], P.gold, [-0.2, -0.05, 0.55], false);
  bx(kit, card, [0.5, 0.3, 0.4], P.black, [1.9, 0.5, -0.45]);
  const cardLab = kit.label("Kartu grafis (x16)", { height: 0.3, parent: root });

  // Grafik kecepatan PCIe x16
  const bars = [
    ["PCIe 3.0\n~15,8 GB/s", 15.754, C.orange, -3],
    ["PCIe 4.0\n~31,5 GB/s", 31.508, C.blue, 0],
    ["PCIe 5.0\n~63 GB/s", 63.015, C.green, 3],
  ].map(([t, v, c, x]) => {
    const g = kit.group(root);
    g.position.set(x, 0, 1.2);
    const box = bx(kit, g, [1.5, 1, 1.5], c, [0, 0.5, 0]);
    const l = kit.label(t, { height: 0.3, parent: g });
    return { g, box, l, h: v / 12, cur: 0.001 };
  });

  // Daya: slot, PCIe 6-pin, PCIe 8-pin
  const power = kit.group(root);
  const pw = [
    ["Slot x16\nsampai 75 W", -3.4, P.silver],
    ["PCIe 6-pin\nmaks 75 W", 0, P.black],
    ["PCIe 8-pin\nmaks 150 W", 3.4, P.dark],
  ];
  pw.forEach(([t, x, c], i) => {
    bx(kit, power, [i === 0 ? 2.0 : i === 1 ? 1.0 : 1.4, 0.4, 0.6], c, [x, 0.2, 1.6]);
    const l = kit.label(t, { height: 0.3, parent: power });
    l.sprite.position.set(x, 1.1, 1.6);
  });

  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0, 5.4, 0);

  const S = { step: 0, drop: 0, show: [1, 0, 0, 0], g: 0, b: 0, pw: 0 };
  const pose = new THREE.Vector3();
  const inSlot = [-2.4 + 4.6 / 2, 0.9, 2.4];

  return {
    setStep(i) {
      S.step = i;
      main.set(TEXT[i]);
    },
    update(dt) {
      const i = S.step;
      S.drop = approach(S.drop, i === 1 ? 1 : 0, dt, 4);
      S.g = approach(S.g, i === 1 ? 1 : 0, dt, 5);
      pose.set(inSlot[0] - 0.0, inSlot[1] + (1 - S.drop) * 3.5, inSlot[2]);
      card.position.copy(pose);
      card.visible = S.g > 0.02;
      cardLab.sprite.visible = card.visible;
      cardLab.sprite.position.set(pose.x, pose.y + 1.9, pose.z + 0.4);
      S.b = approach(S.b, i === 2 ? 1 : 0, dt, 5);
      bars.forEach((b) => {
        b.cur = Math.max(0.001, b.h * S.b);
        b.box.scale.y = b.cur;
        b.box.position.y = b.cur / 2;
        b.l.sprite.position.set(0, b.cur + 0.7, 0);
        b.g.visible = S.b > 0.02;
      });
      slotG.visible = i < 2;
      S.pw = approach(S.pw, i === 3 ? 1 : 0, dt, 5);
      power.visible = S.pw > 0.02;
      power.scale.setScalar(Math.max(S.pw, 0.001));
    },
  };
}
