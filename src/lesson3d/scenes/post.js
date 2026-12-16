import { C, approach, along } from "../kit.js";
import { bx, cy, buildBoard, buildDimm, buildGpu, P } from "../parts.js";
import { makeTags, makeHighlight, pulse } from "../detail.js";

export const view = { pos: [-0.5, 13.5, 16], target: [-0.5, 0.8, 0.3] };

const TEXT = [
  "1. Tombol power ditekan\nSinyal menuju header panel depan",
  "2. PSU menyalakan papan\nTegangan keluar, lalu sinyal Power Good",
  "3. CPU di-reset\nCPU mulai dari alamat reset vector",
  "4. CPU membaca firmware\nKode UEFI/BIOS dari chip flash",
  "5. POST memeriksa komponen\nCPU, RAM, bus, kartu grafis, penyimpanan",
  "6. Layar dan bip\nPOST sukses: satu bip pendek, layar muncul",
  "7. Jika POST gagal\nContoh: RAM tidak terpasang, bip berulang",
  "8. Mencari perangkat boot\nUrutan: SSD, USB, jaringan",
  "9. Bootloader dimuat\nDari SSD ke RAM",
  "10. Sistem operasi berjalan\nKernel dimuat, desktop tampil",
];

const Y = 0.28;
const C_RAM2 = 1.3;
// Jalur sinyal. steps: { langkah: arah } (1 maju, 0 dua arah).
const PATHS = [
  { pts: [[6.2, 0.7, 4.3], [4.5, 0.3, 3.6], [3.0, Y, 2.85]], col: C.white, steps: { 0: 1 } },
  { pts: [[5.7, Y, -1.4], [3.5, Y, -1.4]], col: C.orange, steps: { 1: 1 } },
  { pts: [[5.7, Y, -3.6], [-2.9, Y, -3.6], [-2.9, Y, -2.85], [-2.55, Y, -1.9], [-1.5, Y, -1.2]], col: C.orange, steps: { 1: 1 } },
  { pts: [[2.3, Y, 1.0], [2.3, Y, -0.6], [-0.8, Y, -0.6]], col: C.red, steps: { 2: 1 } },
  { pts: [[2.6, Y, 2.5], [2.3, Y, 1.6], [2.3, Y, -0.6], [-0.8, Y, -0.6]], col: C.blue, steps: { 3: 1 } },
  { pts: [[-0.8, Y, -1.2], [C_RAM2, Y, -1.2]], col: C.green, steps: { 4: 0, 8: 0, 9: 0 } },
  { pts: [[-1.2, Y, -0.4], [-1.2, Y, 1.2], [-0.5, Y, 1.5]], col: C.green, steps: { 4: 1 } },
  { pts: [[-1.5, Y, -0.4], [-1.3, Y, 0.62]], col: C.green, steps: { 4: 1, 7: 1 } },
  { pts: [[-0.8, Y, -1.2], [C_RAM2, Y, -1.2]], col: C.red, steps: { 6: 1 } },
  { pts: [[-1.3, Y, 0.62], [-1.5, Y, -0.4], [-1.5, Y, -1.2]], col: C.orange, steps: { 8: 1, 9: 1 } },
];
const PER = 4;

// Item POST: [nama, langkah yang aktif sejak waktu lokal ke-n]
const ITEMS = ["Register CPU", "Isi firmware", "Memori (RAM)", "Kartu grafis", "Penyimpanan"];

export function create({ kit }) {
  const root = kit.group();
  const { root: board } = buildBoard(kit, root);

  // RAM: dua modul. Modul kedua bisa dicabut (langkah gagal).
  const d1 = buildDimm(kit, root, { notchX: -0.2 });
  d1.position.set(0.5, 0.22, -1.2);
  d1.rotation.y = Math.PI / 2;
  const d2 = buildDimm(kit, root, { notchX: -0.2 });
  d2.position.set(C_RAM2, 0.22, -1.2);
  d2.rotation.y = Math.PI / 2;
  // SSD M.2
  bx(kit, root, [2.0, 0.04, 0.55], P.pcb, [-1.05, 0.3, 0.62]);
  [-1.5, -0.95].forEach((x) => bx(kit, root, [0.5, 0.05, 0.4], P.black, [x, 0.34, 0.62]));
  bx(kit, root, [0.32, 0.05, 0.32], P.dark, [-0.38, 0.34, 0.62]);
  // Kartu grafis
  const gpuG = kit.group(root);
  gpuG.position.set(0, 1.46, 1.55);
  gpuG.rotation.x = -Math.PI / 2;
  gpuG.scale.setScalar(0.9);
  const gpu = buildGpu(kit, gpuG, false);
  // Speaker (buzzer)
  cy(kit, root, 0.28, 0.22, P.black, [-3.0, 0.2, 2.2], 16);
  cy(kit, root, 0.06, 0.24, P.dark, [-3.0, 0.2, 2.2], 8);

  // Tombol power di casing
  const btn = kit.group(root);
  btn.position.set(6.2, 0, 4.3);
  bx(kit, btn, [1.4, 0.5, 1.4], P.dark, [0, 0.25, 0]);
  const cap = cy(kit, btn, 0.4, 0.2, C.red, [0, 0.6, 0], 18);
  // PSU
  const psu = kit.group(root);
  psu.position.set(7.4, 0, -2.4);
  bx(kit, psu, [3.4, 2.6, 3.8], P.dark, [0, 1.3, 0]);
  cy(kit, psu, 0.9, 0.06, P.black, [-1.72, 1.3, 0], 20).rotation.z = Math.PI / 2;
  const pgLamp = bx(kit, psu, [0.05, 0.3, 0.5], C.green, [-1.72, 0.45, 0], false);
  pgLamp.visible = false;
  const psuFan = bx(kit, psu, [0.03, 0.05, 1.6], P.steel, [-1.76, 1.3, 0], false);

  // Monitor dengan beberapa isi layar
  const mon = kit.group(root);
  mon.position.set(-9.6, 0, 1.0);
  bx(kit, mon, [1.4, 0.12, 1.8], P.dark, [0, 0.06, 0]);
  bx(kit, mon, [0.2, 1.4, 0.3], P.dark, [0, 0.8, 0]);
  bx(kit, mon, [0.2, 2.6, 4.4], P.black, [0, 2.6, 0]);
  bx(kit, mon, [0.05, 2.3, 4.0], P.dark, [0.13, 2.6, 0], false);
  const mkScreen = (rows, col) => {
    const g = kit.group(mon);
    rows.forEach(([y, z, len]) => bx(kit, g, [0.04, 0.12, len], col, [0.18, y, z], false));
    g.visible = false;
    return g;
  };
  const scrPost = mkScreen([[3.5, -1.2, 1.2], [3.2, -1.0, 1.6], [2.9, -1.2, 1.2], [2.6, -0.9, 1.8], [2.3, -1.2, 1.2]], C.white);
  const scrErr = mkScreen([[2.9, 0, 3.0], [2.6, -0.4, 2.2]], C.red);
  const scrMenu = mkScreen([[3.5, -1.3, 1.0], [3.1, -1.1, 1.4], [2.8, -1.1, 1.2], [2.5, -1.1, 1.0]], C.orange);
  const scrBoot = mkScreen([[3.4, -1.0, 1.6], [3.1, -1.2, 1.2], [2.8, -1.1, 1.4]], C.green);
  const scrOs = kit.group(mon);
  bx(kit, scrOs, [0.04, 2.1, 3.7], C.blue, [0.18, 2.6, 0], false);
  bx(kit, scrOs, [0.05, 0.25, 3.7], P.dark, [0.19, 1.6, 0], false);
  [-1.2, -0.6, 0].forEach((z) => bx(kit, scrOs, [0.05, 0.3, 0.3], C.white, [0.19, 3.4, z - 0.6], false));
  scrOs.visible = false;
  const screens = { 5: scrPost, 6: scrErr, 7: scrMenu, 8: scrBoot, 9: scrOs };

  // Peta penyimpanan (langkah 8-9): ESP + partisi OS
  const disk = kit.group(root);
  disk.position.set(-1.5, 0, 5.4);
  const esp = bx(kit, disk, [1.2, 0.3, 0.9], C.orange, [-1.4, 0.15, 0]);
  const osp = bx(kit, disk, [3.4, 0.3, 0.9], C.blue, [1.0, 0.15, 0]);
  const dl = kit.label("ESP / boot sector", { height: 0.3, parent: disk });
  dl.sprite.position.set(-1.4, 0.9, 0);
  const dl2 = kit.label("Partisi sistem operasi", { height: 0.3, parent: disk });
  dl2.sprite.position.set(1.0, 0.9, 0);
  disk.visible = false;
  // Blok kode yang masuk ke RAM
  const ramBlocks = [];
  for (let k = 0; k < 4; k += 1) {
    const m = bx(kit, root, [0.22, 0.22, 0.22], k < 2 ? C.orange : C.blue, [0.5, 1.2, -2.2 + k * 0.5], false);
    m.visible = false;
    ramBlocks.push(m);
  }

  // Bip: kubus yang memancar dari speaker
  const wave = [];
  for (let k = 0; k < 8; k += 1) {
    const m = bx(kit, root, [0.18, 0.18, 0.18], C.orange, [0, 0, 0], false);
    m.visible = false;
    wave.push({ m, a: (k / 8) * Math.PI * 2 });
  }

  // Jalur sinyal dan paket
  const tmp = { x: 0, y: 0, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } };
  const flows = PATHS.map((p) => {
    const pk = [];
    for (let n = 0; n < PER; n += 1) {
      const m = bx(kit, root, [0.2, 0.14, 0.2], p.col, [0, 0, 0], false);
      m.visible = false;
      pk.push({ m, off: n / PER, rev: n % 2 === 1 });
    }
    return { ...p, pk };
  });

  // Sorotan
  const hlCpu = makeHighlight(kit, root, [1.3, 1.3], [-1.5, 0.13, -1.2]);
  const hlBios = makeHighlight(kit, root, [0.55, 0.45], [2.5, 0.13, 2.65]);
  const hlChip = makeHighlight(kit, root, [1.0, 1.0], [2.3, 0.13, 1.5]);
  const hlRam = makeHighlight(kit, root, [1.2, 3.4], [0.9, 0.13, -1.2]);
  const hlSsd = makeHighlight(kit, root, [2.0, 0.55], [-1.05, 0.33, 0.62]);
  const hlHead = makeHighlight(kit, root, [0.8, 0.4], [3.0, 0.13, 2.85]);

  // Daftar periksa POST (melayang di atas papan)
  const list = kit.group(root);
  list.position.set(-0.5, 0, -4.2);
  const items = ITEMS.map((n, k) => {
    const l = kit.label(`${n} ...`, { height: 0.34, parent: list });
    l.sprite.position.set(0, 4.4 - k * 0.5, 0);
    return { l, name: n, state: "" };
  });
  const bad = kit.label("Memori (RAM) GAGAL", { height: 0.34, bg: "rgba(200,40,50,0.95)", parent: list });
  bad.sprite.position.set(0, 4.4 - 2 * 0.5, 0);
  bad.sprite.visible = false;
  list.visible = false;

  const tag = makeTags(kit, root, [
    { t: "Tombol power", pos: [6.2, 1.8, 4.3], steps: [0] },
    { t: "Header panel depan\n(PWR SW)", pos: [3.0, 1.1, 3.6], steps: [0] },
    { t: "PSU", pos: [7.4, 3.3, -2.4], steps: [1] },
    { t: "Power Good", pos: [7.4, 4.0, -2.4], steps: [1] },
    { t: "24-pin: papan", pos: [4.3, 1.6, -0.4], steps: [1] },
    { t: "8-pin: CPU", pos: [-2.9, 1.2, -4.2], steps: [1] },
    { t: "Chipset melepas reset", pos: [2.3, 1.1, 2.2], steps: [2] },
    { t: "CPU mulai dari\nreset vector", pos: [-1.5, 2.2, -1.2], steps: [2] },
    { t: "Chip flash firmware\n(UEFI/BIOS)", pos: [2.8, 1.5, 3.6], steps: [3] },
    { t: "CPU", pos: [-1.5, 1.6, -1.2], steps: [4] },
    { t: "RAM", pos: [1.0, 1.7, -2.2], steps: [4] },
    { t: "GPU", pos: [0, 3.9, 1.5], steps: [4] },
    { t: "SSD", pos: [-1.0, 1.0, 1.4], steps: [4, 7] },
    { t: "Speaker (buzzer)", pos: [-3.0, 1.2, 2.2], steps: [5, 6] },
    { t: "1 bip pendek =\nPOST normal", pos: [-3.0, 2.2, 2.2], steps: [5], h: 0.28 },
    { t: "Bip berulang atau layar\nkosong = cek RAM, kabel,\nkartu grafis", pos: [-3.0, 2.4, 3.2], steps: [6], h: 0.28 },
    { t: "RAM dicabut", pos: [1.3, 3.8, -1.2], steps: [6] },
    { t: "Urutan boot:\n1 SSD  2 USB  3 Jaringan", pos: [-1.0, 1.8, 1.4], steps: [7], h: 0.3 },
    { t: "Bootloader:\nUEFI = aplikasi EFI di ESP\nBIOS = MBR (55 AA)", pos: [-1.4, 1.9, 4.2], steps: [8], h: 0.28 },
    { t: "Kernel dimuat ke RAM,\ndriver diinisialisasi", pos: [1.0, 2.4, -0.2], steps: [9], h: 0.28 },
  ]);
  const main = kit.label(TEXT[0], { height: 0.55, parent: root });
  main.sprite.position.set(-0.5, 7.6, -2.5);

  const S = { i: 0, tl: 0, press: 0, ram: 0, shown: 0 };
  return {
    setStep(i) {
      S.i = i;
      S.tl = 0;
      main.set(TEXT[i]);
      tag(i);
      Object.entries(screens).forEach(([k, g]) => { g.visible = Number(k) === i; });
      list.visible = i === 4 || i === 6;
      disk.visible = i === 8 || i === 9;
      items.forEach((it) => {
        it.state = "";
        it.l.set(`${it.name} ...`);
        it.l.sprite.visible = true;
      });
      if (i !== 6) bad.sprite.visible = false;
    },
    update(dt, t) {
      const i = S.i;
      S.tl += dt;
      // tombol ditekan
      S.press = approach(S.press, i === 0 && S.tl % 2 < 0.8 ? 1 : 0, dt, 10);
      cap.position.y = 0.6 - S.press * 0.15;
      // RAM kedua dicabut pada langkah gagal
      S.ram = approach(S.ram, i === 6 ? 1 : 0, dt, 3);
      d2.position.y = 0.22 + S.ram * 3.3;
      d2.rotation.z = S.ram * 0.25;
      // paket sinyal
      flows.forEach((p) => {
        const dir = p.steps[i];
        const on = dir !== undefined;
        p.pk.forEach((k) => {
          k.m.visible = on;
          if (!on) return;
          let f = (t * 0.4 + k.off) % 1;
          if (dir === 0 && k.rev) f = 1 - f;
          along(p.pts, f, tmp);
          k.m.position.set(tmp.x, tmp.y + 0.08, tmp.z);
        });
      });
      pulse(hlHead, i === 0, t);
      pulse(hlCpu, i === 2 || i === 4, t);
      pulse(hlBios, i === 3, t);
      pulse(hlChip, i === 2 || i === 3, t);
      pulse(hlRam, i === 4 && S.tl > 1.6, t);
      gpu.fans.forEach((f) => { f.rotation.y -= dt * (i >= 4 ? 8 : 0); });
      psuFan.rotation.x += dt * (i >= 1 ? 8 : 0);
      pgLamp.visible = i >= 1 && S.tl > 1.0 || i > 1;
      // daftar periksa POST
      if (i === 4 || i === 6) {
        const done = i === 6 ? 5 : Math.min(5, Math.floor(S.tl / 0.8));
        items.forEach((it, k) => {
          const failRam = i === 6 && k === 2;
          const st = failRam ? "bad" : k < done ? "ok" : "";
          if (st !== it.state) {
            it.state = st;
            it.l.set(`${it.name} ${k < done ? "OK" : "..."}`);
          }
          it.l.sprite.visible = !failRam;
        });
        bad.sprite.visible = i === 6;
      }
      // bip dari speaker
      const patt = i === 5 ? [0] : i === 6 ? [0, 0.5, 1.0] : [];
      const ph = t % 3;
      const on = patt.some((s) => ph >= s && ph < s + 0.4);
      const prog = patt.reduce((a, s) => (ph >= s && ph < s + 0.4 ? (ph - s) / 0.4 : a), 0);
      wave.forEach((w) => {
        w.m.visible = on;
        if (on) w.m.position.set(-3.0 + Math.cos(w.a) * (0.5 + prog * 1.4), 0.9, 2.2 + Math.sin(w.a) * (0.5 + prog * 1.4));
      });
      // blok kode di RAM: bootloader (oranye) langkah 9, kernel (biru) langkah 10
      ramBlocks.forEach((m, k) => {
        if (k < 2) m.visible = (i === 8 && S.tl > k * 0.6) || i === 9;
        else m.visible = i === 9 && S.tl > (k - 2) * 0.6;
      });
      pulse(hlSsd, i === 7 || i === 8 || (i === 4 && S.tl > 3.2), t);
      esp.scale.y = i === 8 ? 0.3 + 0.08 * Math.sin(t * 6) : 0.3;
      osp.scale.y = i === 9 ? 0.3 + 0.08 * Math.sin(t * 6) : 0.3;
    },
  };
}
