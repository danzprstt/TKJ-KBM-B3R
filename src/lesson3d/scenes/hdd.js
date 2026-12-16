import { C, approach } from "../kit.js";
import { bx, cy, P } from "../parts.js";
import { makeTags } from "../detail.js";

export const view = { pos: [4, 12, 15.5], target: [4, 0.3, 0.3] };

const TEXT = [
  "Hard disk (HDD) 3,5 inci\nTertutup rapat, jangan dibuka",
  "Penutup dilepas\nBase aluminium, mekanik di dalam",
  "Piringan berputar\n5.400 atau 7.200 RPM (umumnya)",
  "Track dan sektor\nData tersusun dalam cincin",
  "Head dan aktuator\nVoice coil menggerakkan lengan",
  "Head diparkir\nSaat berhenti, head di ramp",
  "Papan controller\nProsesor, cache DRAM, driver motor",
  "Konektor SATA\nSatu data, satu daya",
];

const PX = 0;
const PZ = -1.0; // pusat piringan
const PIV = [1.9, 2.3]; // poros lengan (x, z)
const ARM_L = 2.5;

export function create({ kit }) {
  const root = kit.group();
  const drive = kit.group(root);

  // Base dan dinding
  bx(kit, drive, [5, 0.2, 7.4], P.steel, [0, 0.1, 0]);
  bx(kit, drive, [5, 1.1, 0.2], P.steel, [0, 0.65, -3.6]);
  bx(kit, drive, [5, 1.1, 0.2], P.steel, [0, 0.65, 3.6]);
  bx(kit, drive, [0.2, 1.1, 7.4], P.steel, [-2.4, 0.65, 0]);
  bx(kit, drive, [0.2, 1.1, 7.4], P.steel, [2.4, 0.65, 0]);

  // Penutup
  const cover = kit.group(drive);
  bx(kit, cover, [5, 0.1, 7.4], P.silver, [0, 1.25, 0]);
  [[-2.1, -3.2], [2.1, -3.2], [-2.1, 3.2], [2.1, 3.2], [0, 0]].forEach(([x, z]) => cy(kit, cover, 0.14, 0.08, P.dark, [x, 1.33, z], 8));
  bx(kit, cover, [2.2, 0.02, 1.6], C.blue, [-0.9, 1.31, 2.3], false); // stiker

  // Spindle dan piringan
  cy(kit, drive, 0.4, 0.5, P.black, [PX, 0.45, PZ], 16);
  const plat = kit.group(drive);
  plat.position.set(PX, 0, PZ);
  const ys = [0.55, 0.95];
  ys.forEach((y) => {
    cy(kit, plat, 2.2, 0.05, P.silver, [0, y, 0], 40);
    cy(kit, plat, 0.5, 0.07, P.dark, [0, y + 0.01, 0], 16);
  });
  cy(kit, plat, 0.22, 0.18, P.steel, [0, 1.06, 0], 10); // clamp
  bx(kit, plat, [0.5, 0.012, 0.06], C.blue, [1.2, 0.982, 0], false); // penanda putaran

  // Track dan sektor (di atas piringan teratas, ikut berputar pelan)
  const tracks = kit.group(plat);
  tracks.visible = false;
  const rings = [2.1, 1.95, 1.8, 1.65, 1.5, 1.35, 1.2, 1.05, 0.9, 0.75];
  rings.forEach((r, i) => {
    cy(kit, tracks, r, 0.012, i % 2 ? P.dark : P.steel, [0, 0.985 + i * 0.002, 0], 40);
  });
  cy(kit, tracks, 1.65, 0.012, C.orange, [0, 1.01, 0], 40);
  cy(kit, tracks, 1.5, 0.014, P.steel, [0, 1.012, 0], 40);
  // satu sektor pada track yang disorot
  bx(kit, tracks, [0.15, 0.02, 0.9], C.green, [1.57, 1.02, 0.3], false);
  bx(kit, tracks, [0.04, 0.02, 0.15], C.red, [1.57, 1.03, -0.3], false);

  // Magnet voice coil (tetap)
  bx(kit, drive, [1.3, 0.14, 0.9], P.black, [2.0, 1.1, 2.95]);
  bx(kit, drive, [1.3, 0.1, 0.9], P.steel, [2.0, 0.28, 2.95]);

  // Lengan aktuator
  const arm = kit.group(drive);
  arm.position.set(PIV[0], 0.75, PIV[1]);
  cy(kit, arm, 0.2, 0.7, P.dark, [0, 0, 0], 12);
  bx(kit, arm, [0.28, 0.06, ARM_L], P.dark, [0, 0, ARM_L / 2]);
  bx(kit, arm, [0.12, 0.03, 0.9], P.silver, [0, -0.03, ARM_L - 0.3], false); // suspensi
  bx(kit, arm, [0.22, 0.05, 0.22], C.orange, [0, -0.07, ARM_L], false); // head
  bx(kit, arm, [0.9, 0.08, 0.7], P.copper, [0, 0, -0.55]); // voice coil
  const a0 = Math.atan2(PX - PIV[0], PZ - PIV[1]);
  const tip = (a) => [PIV[0] + Math.sin(a) * ARM_L, PIV[1] + Math.cos(a) * ARM_L];
  const radial = (a) => {
    const p = tip(a);
    return Math.hypot(p[0] - PX, p[1] - PZ);
  };
  let aPark = a0;
  const sgn = radial(a0 + 0.3) > radial(a0 - 0.3) ? 1 : -1;
  for (let k = 1; k <= 12 && radial(aPark) < 2.45; k += 1) aPark = a0 + sgn * 0.1 * k;
  const pk = tip(aPark);
  const ramp = bx(kit, drive, [0.5, 0.12, 0.5], C.green, [pk[0] + 0.15 * Math.sign(pk[0] - PX), 0.8, pk[1] - 0.1]);

  // Papan controller (menempel di bawah, bisa dikeluarkan)
  const pcbWrap = kit.group(root);
  const pcb = kit.group(pcbWrap);
  bx(kit, pcb, [4.6, 0.07, 6.8], P.pcb, [0, 0, 0]);
  bx(kit, pcb, [1.2, 0.12, 1.2], P.black, [-0.8, 0.09, -0.6]); // DSP
  bx(kit, pcb, [1.1, 0.1, 0.7], P.dark, [1.0, 0.08, -1.6]); // cache DRAM
  bx(kit, pcb, [0.8, 0.1, 0.8], P.dark, [1.1, 0.08, 0.4]); // driver motor
  [-1.8, -0.2, 1.4].forEach((x) => bx(kit, pcb, [0.3, 0.06, 0.3], P.black, [x, 0.07, 1.8]));
  for (let i = 0; i < 6; i += 1) bx(kit, pcb, [0.8, 0.015, 0.03], P.trace, [-0.9, 0.04, 0.1 + i * 0.12], false);
  // Konektor SATA (di tepi belakang)
  const con = kit.group(pcb);
  bx(kit, con, [1.3, 0.28, 0.5], P.black, [-1.2, 0.15, 3.55]); // data
  bx(kit, con, [2.3, 0.28, 0.5], P.black, [1.0, 0.15, 3.55]); // daya
  for (let i = 0; i < 7; i += 1) bx(kit, con, [0.08, 0.05, 0.3], P.gold, [-1.7 + i * 0.16, 0.31, 3.55], false);
  for (let i = 0; i < 15; i += 1) bx(kit, con, [0.08, 0.05, 0.3], P.gold, [-0.0 + i * 0.145, 0.31, 3.55], false);
  const pcbRest = { x: 0, y: -0.12 };
  pcb.position.set(0, 0, 0);

  const tag = makeTags(kit, root, [
    { t: "Base aluminium", pos: [-3.6, 1.2, 0], steps: [1] },
    { t: "Penutup + sekrup", pos: [0, 5.3, 0.8], steps: [1] },
    { t: "Piringan (platter)", pos: [-3.4, 1.9, PZ], steps: [2] },
    { t: "Spindle motor", pos: [0, 2.1, PZ], steps: [2] },
    { t: "Track = cincin\nSektor = potongan track", pos: [-3.6, 1.9, PZ], steps: [3] },
    { t: "Track yang dibaca", pos: [2.9, 1.7, PZ], steps: [3] },
    { t: "Head baca/tulis", pos: [-1.2, 1.7, 1.2], steps: [4] },
    { t: "Voice coil + magnet", pos: [3.5, 2.1, 3.0], steps: [4] },
    { t: "Lengan aktuator", pos: [4.2, 1.5, 1.1], steps: [4] },
    { t: "Ramp parkir", pos: [4.2, 1.5, pk[1]], steps: [5] },
    { t: "DSP (prosesor)", pos: [7.5, 1.2, -1.9], steps: [6] },
    { t: "Cache DRAM", pos: [9.3, 1.2, -2.9], steps: [6] },
    { t: "Driver motor", pos: [9.4, 1.2, 1.6], steps: [6] },
    { t: "Data SATA (7 pin)", pos: [7.1, 1.1, 5.0], steps: [7] },
    { t: "Daya SATA (15 pin)", pos: [9.6, 1.1, 5.0], steps: [7] },
  ]);
  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(4, 6.6, 0);

  const S = { i: 0, cov: 0, ang: a0, spin: 0, px: 0, flip: 0, sw: 0 };
  return {
    setStep(i) {
      S.i = i;
      main.set(TEXT[i]);
      tag(i);
      tracks.visible = i === 3;
    },
    update(dt, t) {
      const i = S.i;
      S.cov = approach(S.cov, i >= 1 ? 1 : 0, dt, 4);
      cover.position.set(0, S.cov * 3.4, S.cov * 0.8);
      const spinning = i >= 2 && i <= 4;
      S.spin = approach(S.spin, spinning ? (i === 3 ? 1.2 : 5) : 0, dt, 2);
      plat.rotation.y -= dt * S.spin;
      let want = a0;
      if (i === 4) want = a0 + Math.sin(t * 1.4) * 0.22 * sgn;
      if (i === 5) want = aPark;
      S.ang = approach(S.ang, want, dt, 5);
      arm.rotation.y = S.ang;
      // papan controller: di bawah base, dibalik; keluar & terbalik pada langkah 6
      const out = i >= 6 ? 1 : 0;
      S.px = approach(S.px, out, dt, 4);
      pcbWrap.position.set(S.px * 8.3, S.px * 0.55 + (1 - S.px) * pcbRest.y, 0);
      pcb.rotation.z = Math.PI * (1 - S.px);
    },
  };
}
