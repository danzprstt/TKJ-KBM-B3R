import * as THREE from "three";
import { C, approach } from "../kit.js";
import { bx, cy, buildDimm, buildFan, P } from "../parts.js";

export const view = { pos: [0, 11, 15], target: [0, 3, 0] };

const TEXT = [
  "Laptop\nSemua komponen dalam satu bodi tipis",
  "Keyboard dan touchpad\nLapisan atas yang dipegang pengguna",
  "Motherboard laptop\nCPU disolder, ada SO-DIMM, SSD M.2, kartu Wi-Fi",
  "Pendingin\nKipas dan heat pipe membuang panas CPU",
  "Baterai\nLithium-ion atau lithium-polymer",
  "Layar\nLCD atau OLED, umumnya 11 sampai 17 inci",
];

// Tinggi target tiap lapisan pada tiap langkah
const KB = [0, 4.4, 4.4, 4.4, 4.4, 4.4];
const BOARD = [0, 0, 2.2, 2.2, 2.2, 2.2];
const BATT = [0, 0, 0, 0, 1.1, 1.1];

export function create({ kit }) {
  const root = kit.group();

  // Casing bawah
  bx(kit, root, [8, 0.2, 5.5], P.dark, [0, 0.1, 0]);
  [[-3.4, -2.2], [3.4, -2.2], [-3.4, 2.2], [3.4, 2.2]].forEach(([x, z]) => cy(kit, root, 0.18, 0.06, P.black, [x, -0.02, z], 12));

  // Baterai
  const battery = kit.group(root);
  bx(kit, battery, [5.4, 0.22, 1.7], P.black, [0, 0.31, 1.8]);
  bx(kit, battery, [2.2, 0.03, 0.9], C.green, [0, 0.43, 1.8], false);
  bx(kit, battery, [0.3, 0.16, 0.5], P.gold, [-2.8, 0.31, 1.8], false);

  // Motherboard dan komponennya
  const board = kit.group(root);
  bx(kit, board, [6.4, 0.08, 2.9], P.pcb, [0, 0.35, -1.2]);
  bx(kit, board, [0.9, 0.12, 0.9], P.black, [-1.2, 0.45, -1.0]); // CPU disolder
  bx(kit, board, [0.55, 0.02, 0.55], P.silver, [-1.2, 0.52, -1.0], false);
  bx(kit, board, [0.6, 0.1, 0.6], P.dark, [0.3, 0.44, -1.8]); // chip lain
  // Port di sisi
  [[-3.3, C.blue], [-3.3, P.black]].forEach(([x, c], i) => bx(kit, board, [0.35, 0.2, 0.55], c, [x, 0.5, -2.1 + i * 0.8]));
  bx(kit, board, [0.35, 0.2, 0.7], P.black, [3.2, 0.5, -1.2]);

  const ram = kit.group(board);
  bx(kit, ram, [2.2, 0.1, 0.3], P.black, [1.5, 0.45, -2.45]);
  const so = buildDimm(kit, ram, { length: 2.63, notchX: -0.1, chips: 4 });
  so.scale.setScalar(0.8);
  so.rotation.x = -Math.PI / 2 + 0.1;
  so.position.set(1.5, 0.52, -1.95);

  const ssd = kit.group(board);
  bx(kit, ssd, [2.0, 0.04, 0.55], P.pcb, [1.7, 0.45, -0.55]);
  bx(kit, ssd, [0.5, 0.05, 0.4], P.black, [1.3, 0.5, -0.55]);
  bx(kit, ssd, [0.5, 0.05, 0.4], P.black, [2.0, 0.5, -0.55]);

  const wifi = kit.group(board);
  bx(kit, wifi, [0.8, 0.04, 0.5], P.pcb, [-2.4, 0.45, -0.4]);
  bx(kit, wifi, [0.3, 0.05, 0.3], P.dark, [-2.4, 0.5, -0.4]);
  [-0.15, 0.15].forEach((dz) =>
    kit.beam(P.black, 0.04, wifi).set(new THREE.Vector3(-2.8, 0.5, -0.4 + dz), new THREE.Vector3(-3.3, 0.5, -2.6 + dz))
  );

  // Pendingin: kipas, heat pipe, dan heatsink
  const cool = kit.group(board);
  const fan = buildFan(kit, cool, 1.5, C.blue);
  fan.g.position.set(-0.1, 0.5, -2.1);
  bx(kit, cool, [1.5, 0.1, 0.5], P.copper, [-0.2, 0.55, -1.05]);
  bx(kit, cool, [0.15, 0.12, 1.6], P.copper, [-0.7, 0.6, -1.1]).rotation.y = 0.0;
  for (let i = 0; i < 10; i += 1) bx(kit, cool, [0.03, 0.3, 1.2], P.silver, [0.7 + i * 0.1, 0.5, -2.1], false);

  // Dek keyboard dan touchpad
  const deck = kit.group(root);
  bx(kit, deck, [8, 0.12, 5.5], P.black, [0, 0.8, 0]);
  for (let r = 0; r < 5; r += 1) {
    for (let c = 0; c < 13; c += 1) {
      bx(kit, deck, [0.46, 0.1, 0.4], P.dark, [-3.1 + c * 0.52, 0.9, -1.9 + r * 0.5], false);
    }
  }
  bx(kit, deck, [3.3, 0.04, 0.5], P.dark, [0, 0.88, 0.7]);
  bx(kit, deck, [2.4, 0.03, 1.4], P.steel, [0, 0.87, 1.9]);

  // Layar pada engsel
  const lid = kit.group(root);
  lid.position.set(0, 0.2, -2.75);
  bx(kit, lid, [8, 5.2, 0.12], P.dark, [0, 2.6, 0]);
  bx(kit, lid, [7.4, 4.6, 0.04], C.blue, [0, 2.6, 0.08], false);
  cy(kit, lid, 0.05, 0.04, P.black, [0, 5.0, 0.09], 8).rotation.x = Math.PI / 2;

  const text = (t, h = 0.4) => {
    const l = kit.label(t, { height: h, parent: root });
    return l;
  };
  const main = text(TEXT[0], 0.5);
  main.sprite.position.set(0, 7.8, 0);
  const small = [
    ["Keyboard + touchpad", 0, 6.2, 1.2],
    ["SO-DIMM", 1.5, 4.2, -2.0],
    ["SSD M.2", 1.9, 4.0, -0.3],
    ["Kartu Wi-Fi", -2.4, 4.0, -0.3],
    ["CPU (disolder)", -1.2, 3.9, -1.0],
    ["Kipas + heat pipe", -0.3, 4.4, -2.1],
    ["Baterai", 0, 2.7, 2.0],
  ].map(([t, x, y, z]) => {
    const l = text(t, 0.3);
    l.sprite.position.set(x, y, z);
    return l;
  });
  // Indeks label per langkah
  const SHOW = [[], [0], [1, 2, 3, 4], [5], [6], []];

  const S = { step: 0, kb: 0, bd: 0, bt: 0, hl: [0, 0, 0, 0], lid: -0.26 };

  return {
    setStep(i) {
      S.step = i;
      main.set(TEXT[i]);
      small.forEach((l, n) => (l.sprite.visible = SHOW[i].includes(n)));
    },
    update(dt, t) {
      const i = S.step;
      S.kb = approach(S.kb, KB[i], dt, 5);
      S.bd = approach(S.bd, BOARD[i], dt, 5);
      S.bt = approach(S.bt, BATT[i], dt, 5);
      deck.position.y = S.kb;
      board.position.y = S.bd;
      battery.position.y = S.bt;
      const want = [i === 2 ? 0.7 : 0, i === 2 ? 0.7 : 0, i === 2 ? 0.7 : 0, i === 3 ? 0.9 : 0];
      [ram, ssd, wifi, cool].forEach((g, n) => {
        S.hl[n] = approach(S.hl[n], want[n], dt, 6);
        g.position.y = S.hl[n];
      });
      S.lid = approach(S.lid, i === 5 ? -0.5 : -0.26, dt, 4);
      lid.rotation.x = S.lid;
      lid.position.y = 0.2 + (i === 5 ? 0.6 : 0);
      fan.rotor.rotation.y = t * (i === 3 ? 10 : 3);
      // Label mengikuti tinggi lapisan
    },
  };
}
