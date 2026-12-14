import * as THREE from "three";
import { C, approach } from "../kit.js";

export const view = { pos: [0, 0.4, 13.5], target: [0, 0, 0] };

const GREEN = 0x19a974;
const ORANGE = 0xff8c1a;
const BROWN = 0x8b5a2b;

// Putih-X digambar belang: segmen putih dan berwarna bergantian.
const WIRES = {
  wo: { color: ORANGE, striped: true },
  o: { color: ORANGE, striped: false },
  wg: { color: GREEN, striped: true },
  g: { color: GREEN, striped: false },
  b: { color: C.blue, striped: false },
  wb: { color: C.blue, striped: true },
  wbr: { color: BROWN, striped: true },
  br: { color: BROWN, striped: false },
};
const IDS = Object.keys(WIRES);

// Urutan kabel per pin (pin 1 sampai 8).
const ORDER = {
  A: ["wg", "g", "wo", "b", "wb", "o", "wbr", "br"],
  B: ["wo", "o", "wg", "b", "wb", "g", "wbr", "br"],
};

// lit: nomor pin (mulai 0) yang dipakai untuk data; null berarti semuanya.
const STEPS = [
  { left: "B", right: "B", lit: null },
  { left: "A", right: "A", lit: null },
  { left: "A", right: "B", lit: null },
  { left: "B", right: "B", lit: [0, 1, 2, 5] },
  { left: "B", right: "B", lit: null },
];

const XL = -4.3;
const XR = 4.3;
const SEG = 14;
const pinY = (p) => 1.4 - p * 0.4;
const DIM = new THREE.Color(C.ink2);

export function create({ kit }) {
  const root = kit.group();

  // Dua konektor RJ45 dengan nomor pin
  [XL - 1.0, XR + 1.0].forEach((x) => {
    kit.box(2.0, 3.6, 1.0, C.paper, root).position.set(x, 0, 0);
    for (let p = 0; p < 8; p += 1) {
      kit.glyph(String(p + 1), { size: 0.42, parent: root }).position.set(x, pinY(p), 0.6);
    }
  });
  const leftLabel = kit.label("T568B", { height: 0.34, parent: root });
  leftLabel.sprite.position.set(XL - 1.0, 2.5, 0);
  const rightLabel = kit.label("T568B", { height: 0.34, parent: root });
  rightLabel.sprite.position.set(XR + 1.0, 2.5, 0);

  const wires = IDS.map((id, idx) => {
    const def = WIRES[id];
    const main = kit.mat(def.color);
    const white = def.striped ? kit.mat(C.white) : null;
    const baseMain = new THREE.Color(def.color);
    const baseWhite = new THREE.Color(C.white);
    const beams = Array.from({ length: SEG }, (_, s) =>
      kit.beam(def.striped && s % 2 === 1 ? white : main, 0.11, root)
    );
    return { id, idx, main, white, baseMain, baseWhite, beams, yl: 0, yr: 0, tl: 0, tr: 0 };
  });

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();

  return {
    setStep(i) {
      const S = STEPS[i];
      leftLabel.set(`T568${S.left}`);
      rightLabel.set(`T568${S.right}`);
      wires.forEach((w) => {
        const pinL = ORDER[S.left].indexOf(w.id);
        const pinR = ORDER[S.right].indexOf(w.id);
        w.tl = pinY(pinL);
        w.tr = pinY(pinR);
        const dim = S.lit !== null && !(S.lit.includes(pinL) && S.lit.includes(pinR));
        w.main.color.copy(dim ? w.baseMain.clone().lerp(DIM, 0.8) : w.baseMain);
        if (w.white) w.white.color.copy(dim ? w.baseWhite.clone().lerp(DIM, 0.8) : w.baseWhite);
      });
    },
    update(dt) {
      wires.forEach((w) => {
        w.yl = approach(w.yl, w.tl, dt, 6);
        w.yr = approach(w.yr, w.tr, dt, 6);
        const z = (w.idx - 3.5) * 0.03;
        for (let s = 0; s < SEG; s += 1) {
          const u0 = s / SEG;
          const u1 = (s + 1) / SEG;
          a.set(XL + (XR - XL) * u0, w.yl + (w.yr - w.yl) * u0, z);
          b.set(XL + (XR - XL) * u1, w.yl + (w.yr - w.yl) * u1, z);
          w.beams[s].set(a, b);
        }
      });
    },
  };
}
