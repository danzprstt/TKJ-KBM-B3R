import { C } from "./kit.js";

// Warna komponen (flat). Satuan: 1 unit = 4 cm.
export const P = {
  pcb: 0x14604a,
  trace: 0x1d7d5f,
  black: 0x151a24,
  dark: 0x2a3344,
  silver: 0xc5ced9,
  steel: 0x8e9bb0,
  gold: 0xd9a441,
  copper: 0xc9772f,
  white: 0xf2f5f9,
};

// Kotak dengan posisi langsung: b(kit, parent, [w,h,d], color, [x,y,z], outline)
export function bx(kit, parent, size, color, pos = [0, 0, 0], outline = true) {
  const m = kit.box(size[0], size[1], size[2], color, parent, outline);
  m.position.set(pos[0], pos[1], pos[2]);
  return m;
}
export function cy(kit, parent, r, h, color, pos = [0, 0, 0], segments = 20) {
  const m = kit.cyl(r, h, color, parent, segments);
  m.position.set(pos[0], pos[1], pos[2]);
  return m;
}

// Papan motherboard ATX (7,6 x 6,1 unit = 30,5 x 24,4 cm), permukaan atas di y = 0.1.
// Sisi kiri adalah panel I/O. Mengembalikan grup per bagian supaya bisa disorot satu per satu.
export function buildBoard(kit, parent) {
  const root = kit.group(parent);
  const part = (name) => {
    const g = kit.group(root);
    g.name = name;
    return g;
  };
  const Y = 0.1;

  bx(kit, root, [7.6, 0.1, 6.1], P.pcb, [0, 0.05, 0]);
  // Jalur tembaga halus dari soket CPU ke slot RAM
  for (let i = 0; i < 10; i += 1) {
    bx(kit, root, [1.9, 0.012, 0.03], P.trace, [-0.1, Y + 0.006, -1.7 + i * 0.15], false);
  }
  // Lubang sekrup
  [[-3.5, -2.8], [3.5, -2.8], [-3.5, 2.8], [3.5, 2.8], [0.3, 0.9], [2.8, -0.1]].forEach(([x, z]) => {
    cy(kit, root, 0.12, 0.03, P.silver, [x, Y + 0.015, z], 12);
  });

  // Panel I/O belakang: wajah panel di x = -3.85, konektor menonjol ke -x
  const io = part("io");
  bx(kit, io, [0.9, 0.9, 3.4], P.steel, [-3.4, 0.55, -1.3]);
  const FX = -3.95;
  const hole = (w, h, x, y, z) => bx(kit, io, [0.03, h, w], P.black, [x, y, z], false);
  const stack = (z, col) => {
    bx(kit, io, [0.22, 0.52, 0.45], P.silver, [FX, 0.38, z]);
    [0.11, -0.11].forEach((dy) => {
      hole(0.36, 0.14, FX - 0.115, 0.38 + dy, z);
      bx(kit, io, [0.02, 0.04, 0.3], col, [FX - 0.125, 0.38 + dy - 0.02, z], false);
    });
  };
  stack(-2.55, P.black);
  stack(-1.95, C.blue);
  // RJ45 (LAN) dengan dua LED
  bx(kit, io, [0.3, 0.5, 0.6], P.silver, [FX, 0.37, -1.15]);
  hole(0.5, 0.36, FX - 0.155, 0.35, -1.15);
  bx(kit, io, [0.02, 0.04, 0.3], P.gold, [FX - 0.17, 0.27, -1.15], false);
  bx(kit, io, [0.03, 0.04, 0.06], C.green, [FX - 0.155, 0.58, -1.35], false);
  bx(kit, io, [0.03, 0.04, 0.06], C.orange, [FX - 0.155, 0.58, -0.95], false);
  // Baris atas: HDMI, DisplayPort, USB-C, tiga jack audio
  bx(kit, io, [0.2, 0.16, 0.5], P.silver, [FX, 0.82, -2.6]);
  hole(0.42, 0.09, FX - 0.105, 0.82, -2.6);
  bx(kit, io, [0.2, 0.16, 0.5], P.silver, [FX, 0.82, -2.0]);
  hole(0.42, 0.09, FX - 0.105, 0.82, -2.0);
  bx(kit, io, [0.2, 0.14, 0.34], P.silver, [FX, 0.82, -1.4]);
  hole(0.26, 0.07, FX - 0.105, 0.82, -1.4);
  [[0x4aa8ff, -0.75], [0x8ee05a, -0.4], [0xff6fb0, -0.05]].forEach(([col, z]) => {
    cy(kit, io, 0.13, 0.22, col, [FX, 0.82, z], 14).rotation.z = Math.PI / 2;
    cy(kit, io, 0.06, 0.24, P.black, [FX, 0.82, z], 10).rotation.z = Math.PI / 2;
  });

  // Soket CPU
  const cpu = part("cpu");
  bx(kit, cpu, [1.55, 0.08, 1.55], P.steel, [-1.5, Y + 0.04, -1.2]);
  bx(kit, cpu, [1.25, 0.1, 1.25], P.silver, [-1.5, Y + 0.13, -1.2]);
  bx(kit, cpu, [1.2, 0.02, 1.2], P.steel, [-1.5, Y + 0.19, -1.2], false);

  // VRM: heatsink dan kapasitor
  const vrm = part("vrm");
  bx(kit, vrm, [0.5, 0.7, 1.8], P.dark, [-2.55, Y + 0.35, -1.2]);
  bx(kit, vrm, [1.8, 0.7, 0.5], P.dark, [-1.4, Y + 0.35, -2.55]);
  for (let i = 0; i < 6; i += 1) {
    bx(kit, vrm, [0.5, 0.05, 0.03], P.steel, [-2.55, Y + 0.72, -2.0 + i * 0.28], false);
  }
  for (let i = 0; i < 5; i += 1) cy(kit, vrm, 0.09, 0.28, P.black, [-0.5, Y + 0.14, -2.7 + i * 0.16], 10);
  const chip = part("chipset");
  bx(kit, chip, [1.0, 0.25, 1.0], P.dark, [2.3, Y + 0.12, 1.5]);
  for (let i = 0; i < 4; i += 1) bx(kit, chip, [0.9, 0.03, 0.04], P.steel, [2.3, Y + 0.26, 1.2 + i * 0.2], false);

  // Slot DIMM (4 slot, warna selang-seling untuk dual channel)
  const dimm = part("dimm");
  [0, 1, 2, 3].forEach((i) => {
    const x = 0.5 + i * 0.4;
    const c = i % 2 === 0 ? P.black : C.grey;
    bx(kit, dimm, [0.22, 0.3, 3.4], c, [x, Y + 0.15, -1.2]);
    bx(kit, dimm, [0.25, 0.34, 0.16], P.silver, [x, Y + 0.17, -2.98]);
    bx(kit, dimm, [0.25, 0.34, 0.16], P.silver, [x, Y + 0.17, 0.58]);
  });

  // Slot PCIe: x16 (panjang) dan x1 (pendek)
  const pcie = part("pcie");
  bx(kit, pcie, [4.1, 0.28, 0.2], P.black, [-0.3, Y + 0.14, 1.55]);
  bx(kit, pcie, [0.25, 0.3, 0.26], P.silver, [1.85, Y + 0.15, 1.55]);
  bx(kit, pcie, [1.0, 0.24, 0.2], P.black, [-2.3, Y + 0.12, 2.4]);
  bx(kit, pcie, [2.0, 0.24, 0.2], P.black, [-1.2, Y + 0.12, 2.85]);

  // Slot M.2 dengan sekrup
  const m2 = part("m2");
  bx(kit, m2, [0.35, 0.18, 0.7], P.black, [-2.05, Y + 0.09, 0.62]).rotation.y = Math.PI / 2;
  cy(kit, m2, 0.1, 0.06, P.gold, [-0.1, Y + 0.03, 0.62], 12);

  // Port SATA
  const sata = part("sata");
  for (let i = 0; i < 4; i += 1) {
    bx(kit, sata, [0.55, 0.28, 0.26], P.black, [3.1, Y + 0.14, 1.45 + i * 0.35]);
    bx(kit, sata, [0.3, 0.06, 0.12], P.steel, [3.2, Y + 0.3, 1.45 + i * 0.35], false);
  }

  // Konektor daya: 24-pin ATX (kanan) dan 8-pin CPU (kiri atas)
  const power = part("power");
  bx(kit, power, [0.35, 0.5, 1.6], P.white, [3.5, Y + 0.25, -1.4]);
  for (let i = 0; i < 12; i += 1) bx(kit, power, [0.12, 0.04, 0.04], P.gold, [3.5, Y + 0.52, -2.1 + i * 0.13], false);
  bx(kit, power, [0.5, 0.45, 0.8], P.white, [-2.9, Y + 0.22, -2.85]);
  bx(kit, power, [0.5, 0.45, 0.01], P.white, [-2.9, Y, -2.85], false);

  // Baterai CMOS dan chip BIOS
  const bios = part("bios");
  cy(kit, bios, 0.3, 0.1, P.silver, [1.2, Y + 0.05, 2.5], 20);
  bx(kit, bios, [0.55, 0.12, 0.45], P.black, [2.5, Y + 0.06, 2.65]);
  bx(kit, bios, [0.2, 0.12, 0.2], C.orange, [2.9, Y + 0.06, 2.3]);

  // Header kipas dan panel depan
  const hdr = part("header");
  [[-0.3, -2.8], [-3.0, 0.3], [0.4, 2.9]].forEach(([x, z]) => bx(kit, hdr, [0.45, 0.2, 0.15], P.white, [x, Y + 0.1, z]));
  for (let r = 0; r < 2; r += 1) for (let c = 0; c < 5; c += 1) {
    bx(kit, hdr, [0.07, 0.16, 0.07], P.gold, [2.9 + c * 0.14 - 0.3, Y + 0.08, 2.9 - r * 0.14], false);
  }
  return { root, parts: { io, cpu, vrm, chipset: chip, dimm, pcie, m2, sata, power, bios, header: hdr } };
}

// Modul RAM DIMM (3,33 x 0,78 unit untuk DIMM desktop). notch: posisi takik di sumbu x.
export function buildDimm(kit, parent, { length = 3.33, notchX = -0.2, chips = 8, color = P.pcb, pcbColor } = {}) {
  const g = kit.group(parent);
  const h = 0.78;
  const left = length / 2 + notchX - 0.05; // lebar bagian kiri takik
  const right = length - left - 0.1;
  bx(kit, g, [left, h, 0.06], pcbColor ?? color, [-length / 2 + left / 2, h / 2, 0]);
  bx(kit, g, [right, h, 0.06], pcbColor ?? color, [length / 2 - right / 2, h / 2, 0]);
  bx(kit, g, [0.1, h - 0.1, 0.06], pcbColor ?? color, [-length / 2 + left + 0.05, h / 2 + 0.05, 0], false);
  const n = Math.floor(length * 12);
  for (let i = 0; i < n; i += 1) {
    const x = -length / 2 + 0.06 + (i * (length - 0.12)) / (n - 1);
    if (Math.abs(x - (-length / 2 + left + 0.05)) < 0.07) continue;
    bx(kit, g, [0.045, 0.14, 0.075], P.gold, [x, 0.07, 0], false);
  }
  const span = length - 0.5;
  for (let i = 0; i < chips; i += 1) {
    const x = -span / 2 + (i * span) / (chips - 1) + (length > 2.5 ? 0 : 0);
    bx(kit, g, [Math.min(0.32, span / chips - 0.06), 0.3, 0.05], P.black, [x, 0.48, 0.055]);
  }
  bx(kit, g, [0.8, 0.14, 0.01], P.white, [0.6, 0.12 + 0.09, 0.085], false);
  return g;
}

// Kartu grafis: PCB, pendingin dengan dua kipas, braket I/O, dan konektor daya.
// flip = true menaruh pendingin di sisi y negatif (dipakai saat kartu dipasang pada motherboard tegak).
export function buildGpu(kit, parent, flip = false) {
  const g = kit.group(parent);
  const sy = (y) => (flip ? -y : y);
  bx(kit, g, [7.0, 0.1, 2.4], P.pcb, [0, sy(0.35), 0]);
  bx(kit, g, [7.0, 0.95, 1.9], P.dark, [0, sy(0.9), 0.0]);
  bx(kit, g, [7.0, 0.04, 1.9], P.steel, [0, sy(1.4), 0], false);
  const fans = [];
  [-1.8, 1.8].forEach((x) => {
    cy(kit, g, 0.85, 0.06, P.black, [x, sy(1.42), 0], 28);
    const f = kit.group(g);
    f.position.set(x, sy(1.47), 0);
    for (let i = 0; i < 9; i += 1) {
      const pivot = kit.group(f);
      pivot.rotation.y = (i / 9) * Math.PI * 2;
      const blade = bx(kit, pivot, [0.55, 0.03, 0.18], C.blue, [0.38, 0, 0], false);
      blade.rotation.y = 0.5;
    }
    cy(kit, g, 0.18, 0.1, P.silver, [x, sy(1.5), 0], 14);
    fans.push(f);
  });
  // Braket belakang dan konektor tampilan
  bx(kit, g, [0.08, 0.1, 2.4], P.steel, [-3.55, sy(0.35), 0], false);
  [-0.6, -0.1, 0.4, 0.9].forEach((z, i) => bx(kit, g, [0.18, 0.25, 0.3], i === 0 ? P.silver : P.black, [-3.5, sy(0.55), z], false));
  // Konektor daya PCIe 8-pin dan jari emas (sisi yang masuk slot ada di z negatif)
  bx(kit, g, [0.5, 0.35, 0.5], P.black, [3.2, sy(1.2), 0.9]);
  bx(kit, g, [3.4, 0.03, 0.15], P.gold, [-0.3, sy(0.35), -1.2], false);
  return { g, fans };
}

// Kipas casing / pendingin: bingkai persegi dan bilah.
export function buildFan(kit, parent, size = 1.0, color = C.blue) {
  const g = kit.group(parent);
  bx(kit, g, [size, 0.22, size], P.black, [0, 0, 0]);
  const rotor = kit.group(g);
  rotor.position.y = 0.13;
  for (let i = 0; i < 7; i += 1) {
    const pivot = kit.group(rotor);
    pivot.rotation.y = (i / 7) * Math.PI * 2;
    const blade = bx(kit, pivot, [size * 0.34, 0.03, size * 0.14], color, [size * 0.25, 0, 0], false);
    blade.rotation.y = 0.5;
  }
  cy(kit, rotor, size * 0.12, 0.08, P.silver, [0, 0, 0], 14);
  return { g, rotor };
}
