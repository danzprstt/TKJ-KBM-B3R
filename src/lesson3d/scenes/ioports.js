import { C, approach } from "../kit.js";
import { bx, cy, P } from "../parts.js";
import { makeTags } from "../detail.js";

export const view = { pos: [0, 3.6, 12.5], target: [0, 2.2, 0] };

const TEXT = [
  "Panel I/O belakang\nSemua port di sisi belakang motherboard",
  "Port USB-A\nHitam = USB 2.0, biru = USB 3.x",
  "Port USB-C\nBisa dicolok dari sisi mana pun",
  "Port HDMI\nVideo dan audio digital, 19 pin",
  "Port DisplayPort\n20 pin, satu sudut terpotong",
  "Port LAN (RJ45)\nUntuk kabel jaringan UTP",
  "Jack audio 3,5 mm\nBiru, hijau, dan pink",
  "Port lain\nAntena Wi-Fi, PS/2, tombol BIOS flash",
  "Colok monitor ke mana?\nKartu grafis terpasang: pakai port kartu grafis",
];

const BLUE3 = 0x2f7bff;
const LIME = 0x8ee05a;
const PINK = 0xff6fb0;
const LBLUE = 0x4aa8ff;
const PURPLE = 0x8a4bd1;
const PLATE = 4.6;

const ACTIVE = [[], ["usb"], ["usbc"], ["hdmi"], ["dp"], ["lan"], ["audio"], ["sma", "ps2", "bios"], ["hdmi", "dp"]];
const PLUG = { 1: "usb", 2: "usbc", 3: "hdmi", 4: "dp", 5: "lan", 6: "audio" };

export function create({ kit }) {
  const root = kit.group();
  const frames = {};
  const addFrame = (key, x, y, w, h) => {
    const f = bx(kit, root, [w + 0.3, h + 0.3, 0.03], C.orange, [x, y, 0.02], false);
    f.visible = false;
    (frames[key] = frames[key] || []).push(f);
  };
  const dark = (g, w, h, x, y, z) => bx(kit, g, [w, h, 0.03], P.black, [x, y, z], false);

  // Pelat panel
  bx(kit, root, [9.2, PLATE, 0.12], P.steel, [0, PLATE / 2, -0.06]);
  bx(kit, root, [9.4, 0.12, 0.3], P.dark, [0, 0.0, -0.1]);
  bx(kit, root, [9.4, 0.12, 0.3], P.dark, [0, PLATE, -0.1]);

  // USB-A bertingkat (2 lubang)
  const usbStack = (x, y, col, key) => {
    const g = kit.group(root);
    g.position.set(x, y, 0);
    bx(kit, g, [0.9, 0.9, 0.62], P.silver, [0, 0, 0.31]);
    [0.22, -0.22].forEach((dy) => {
      dark(g, 0.72, 0.28, 0, dy, 0.63);
      bx(kit, g, [0.6, 0.07, 0.04], col, [0, dy - 0.03, 0.64], false);
    });
    addFrame(key, x, y, 0.9, 0.9);
  };
  usbStack(-3.6, 1.9, P.black, "usb");
  usbStack(-2.4, 1.9, BLUE3, "usb");

  // USB-C
  const usbc = kit.group(root);
  usbc.position.set(-1.05, 1.9, 0);
  bx(kit, usbc, [0.7, 0.3, 0.5], P.silver, [0, 0, 0.25]);
  dark(usbc, 0.56, 0.18, 0, 0, 0.51);
  bx(kit, usbc, [0.4, 0.04, 0.04], P.steel, [0, 0, 0.52], false);
  addFrame("usbc", -1.05, 1.9, 0.7, 0.3);

  // HDMI (trapesium: bagian bawah lebih sempit)
  const hdmi = kit.group(root);
  hdmi.position.set(-1.0, 3.55, 0);
  bx(kit, hdmi, [1.0, 0.4, 0.5], P.silver, [0, 0, 0.25]);
  dark(hdmi, 0.86, 0.2, 0, 0.04, 0.51);
  dark(hdmi, 0.6, 0.1, 0, -0.08, 0.51);
  for (let i = 0; i < 19; i += 1) bx(kit, hdmi, [0.025, 0.03, 0.02], P.gold, [-0.4 + i * 0.044, -0.04, 0.53], false);
  addFrame("hdmi", -1.0, 3.55, 1.0, 0.4);

  // DisplayPort (satu sudut terpotong)
  const dp = kit.group(root);
  dp.position.set(0.75, 3.55, 0);
  bx(kit, dp, [1.0, 0.4, 0.5], P.silver, [0, 0, 0.25]);
  dark(dp, 0.86, 0.22, -0.03, 0.0, 0.51);
  const cut = bx(kit, dp, [0.16, 0.16, 0.04], P.silver, [0.35, 0.1, 0.53], false);
  cut.rotation.z = Math.PI / 4;
  for (let i = 0; i < 10; i += 1) bx(kit, dp, [0.03, 0.03, 0.02], P.gold, [-0.37 + i * 0.065, -0.07, 0.54], false);
  addFrame("dp", 0.75, 3.55, 1.0, 0.4);

  // LAN RJ45
  const lan = kit.group(root);
  lan.position.set(1.2, 1.55, 0);
  bx(kit, lan, [1.2, 1.1, 0.9], P.silver, [0, 0, 0.45]);
  dark(lan, 1.0, 0.8, 0, -0.03, 0.91);
  bx(kit, lan, [0.35, 0.14, 0.04], P.black, [0, 0.4, 0.92], false); // takik kunci
  for (let i = 0; i < 8; i += 1) bx(kit, lan, [0.05, 0.28, 0.03], P.gold, [-0.4 + i * 0.115, -0.22, 0.93], false);
  const led1 = bx(kit, lan, [0.14, 0.1, 0.04], C.green, [-0.5, 0.62, 0.45], false);
  const led2 = bx(kit, lan, [0.14, 0.1, 0.04], C.orange, [0.5, 0.62, 0.45], false);
  addFrame("lan", 1.2, 1.55, 1.2, 1.1);

  // Jack audio 3,5 mm
  const jacks = [[LBLUE, 2.65], [LIME, 1.7], [PINK, 0.75]];
  jacks.forEach(([col, y]) => {
    const g = kit.group(root);
    g.position.set(3.2, y, 0);
    g.rotation.x = Math.PI / 2;
    cy(kit, g, 0.33, 0.5, col, [0, -0.25, 0], 20);
    cy(kit, g, 0.17, 0.52, P.black, [0, -0.26, 0], 14);
    addFrame("audio", 3.2, y, 0.66, 0.66);
  });

  // PS/2 ungu
  const ps2 = kit.group(root);
  ps2.position.set(-3.7, 3.55, 0);
  ps2.rotation.x = Math.PI / 2;
  cy(kit, ps2, 0.34, 0.5, PURPLE, [0, -0.25, 0], 20);
  cy(kit, ps2, 0.2, 0.52, P.black, [0, -0.26, 0], 14);
  addFrame("ps2", -3.7, 3.55, 0.68, 0.68);

  // Tombol BIOS flash
  bx(kit, root, [0.8, 0.5, 0.1], P.dark, [-2.5, 3.55, 0.05]);
  bx(kit, root, [0.5, 0.28, 0.14], C.red, [-2.5, 3.55, 0.17]);
  addFrame("bios", -2.5, 3.55, 0.8, 0.5);

  // Konektor antena Wi-Fi (SMA)
  [2.95, 3.9].forEach((x) => {
    const g = kit.group(root);
    g.position.set(x, 3.6, 0);
    g.rotation.x = Math.PI / 2;
    cy(kit, g, 0.2, 0.15, P.gold, [0, -0.075, 0], 6);
    cy(kit, g, 0.12, 0.55, P.gold, [0, -0.3, 0], 14);
    cy(kit, g, 0.04, 0.2, P.silver, [0, -0.6, 0], 8);
    addFrame("sma", x, 3.6, 0.4, 0.4);
  });

  // Kabel + colokan yang bergerak masuk
  const plugs = {};
  const makePlug = (key, x, y, tipW, tipH, bodyW, bodyH, col, front) => {
    const g = kit.group(root);
    g.position.set(x, y, front);
    bx(kit, g, [tipW, tipH, 0.45], P.steel, [0, 0, -0.05]);
    bx(kit, g, [bodyW, bodyH, 0.9], col, [0, 0, 0.55]);
    bx(kit, g, [0.16, 0.16, 3.5], P.dark, [0, 0, 2.7], false);
    g.visible = false;
    plugs[key] = { g, gap: 2.5, front };
    return g;
  };
  makePlug("usb", -2.4, 1.9, 0.66, 0.2, 0.8, 0.34, P.dark, 0.64);
  makePlug("usbc", -1.05, 1.9, 0.5, 0.14, 0.62, 0.26, P.dark, 0.52);
  makePlug("hdmi", -1.0, 3.55, 0.84, 0.2, 1.0, 0.38, P.dark, 0.52);
  makePlug("dp", 0.75, 3.55, 0.84, 0.2, 1.0, 0.38, P.dark, 0.52);
  makePlug("lan", 1.2, 1.55, 0.9, 0.7, 1.1, 0.95, 0xcfd6e2, 0.92);
  const lanClip = bx(kit, plugs.lan.g, [0.3, 0.14, 0.4], 0xcfd6e2, [0, 0.45, 0.4], false);
  lanClip.rotation.x = -0.25;
  const audioPlug = kit.group(root);
  audioPlug.position.set(3.2, 1.7, 0.52);
  const ap = kit.group(audioPlug);
  ap.rotation.x = Math.PI / 2;
  cy(kit, ap, 0.1, 0.6, P.silver, [0, -0.1, 0], 12);
  cy(kit, ap, 0.18, 0.7, P.dark, [0, 0.55, 0], 14);
  cy(kit, ap, 0.05, 3.0, P.dark, [0, 2.4, 0], 8);
  audioPlug.visible = false;
  plugs.audio = { g: audioPlug, gap: 2.5, front: 0.52 };

  const tag = makeTags(kit, root, [
    { t: "USB 2.0", pos: [-3.6, 0.9, 1.0], steps: [0, 1], h: 0.28 },
    { t: "USB 3.x (biru)", pos: [-2.4, 0.9, 1.0], steps: [0, 1], h: 0.28 },
    { t: "Hingga 480 Mbit/s", pos: [-3.6, 0.45, 1.0], steps: [1], h: 0.24 },
    { t: "5 Gbit/s ke atas", pos: [-2.4, 0.45, 1.0], steps: [1], h: 0.24 },
    { t: "USB-C", pos: [-1.05, 1.1, 1.0], steps: [0, 2], h: 0.3 },
    { t: "Reversible,\nbisa juga video\ndan daya", pos: [-1.05, 0.3, 1.0], steps: [2], h: 0.24 },
    { t: "HDMI", pos: [-1.0, 4.4, 0.9], steps: [0, 3, 8], h: 0.3 },
    { t: "Video + audio,\n19 pin", pos: [-1.0, 5.0, 0.9], steps: [3], h: 0.24 },
    { t: "DisplayPort", pos: [0.75, 4.4, 0.9], steps: [0, 4, 8], h: 0.3 },
    { t: "20 pin, kunci\nsudut terpotong", pos: [0.75, 5.0, 0.9], steps: [4], h: 0.24 },
    { t: "LAN (RJ45)", pos: [1.2, 0.5, 1.0], steps: [0, 5], h: 0.3 },
    { t: "8 kontak, tab kunci,\nLED link/aktivitas", pos: [1.2, 0.0, 1.0], steps: [5], h: 0.24 },
    { t: "Audio 3,5 mm", pos: [4.6, 1.7, 0.8], steps: [0], h: 0.28 },
    { t: "Biru: line in\nHijau: line out\nPink: mikrofon", pos: [4.9, 1.7, 0.8], steps: [6], h: 0.24 },
    { t: "Antena Wi-Fi\n(SMA)", pos: [3.4, 4.7, 0.9], steps: [0, 7], h: 0.26 },
    { t: "PS/2\n(keyboard lama)", pos: [-3.7, 4.55, 0.9], steps: [7], h: 0.24 },
    { t: "BIOS flash", pos: [-2.5, 4.4, 0.9], steps: [7], h: 0.26 },
    { t: "Layar ke port kartu grafis,\nbukan port motherboard", pos: [0, -1.2, 1.0], steps: [8], h: 0.3 },
  ]);
  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0, 6.6, 0);

  const S = { i: 0 };
  return {
    setStep(i) {
      S.i = i;
      main.set(TEXT[i]);
      tag(i);
      const act = ACTIVE[i] || [];
      Object.entries(frames).forEach(([k, list]) => list.forEach((f) => { f.visible = act.includes(k); }));
    },
    update(dt, t) {
      const i = S.i;
      Object.entries(plugs).forEach(([key, p]) => {
        const on = PLUG[i] === key;
        p.gap = approach(p.gap, on ? 0 : 2.5, dt, 3.5);
        p.g.visible = on || p.gap < 2.45;
        p.g.position.z = p.front + p.gap;
      });
      led1.visible = Math.sin(t * 2) > -0.6;
      led2.visible = i === 5 ? Math.sin(t * 9) > 0 : true;
    },
  };
}
