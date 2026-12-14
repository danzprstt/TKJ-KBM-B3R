import * as THREE from "three";
import { C, along } from "../kit.js";

export const view = { pos: [0, 6, 15], target: [0, 0, 0] };

const N = { A: [-7, 0, 0], B: [-1.5, 0, -3.2], C: [-1.5, 0, 3.2], D: [4, 0, 0], E: [8, 0, 0] };
const LINKS = [
  ["A", "B", 10], ["B", "D", 10], ["A", "C", 10], ["C", "D", 30], ["D", "E", 10],
];
const BEST = ["A", "B", "D", "E"];
const ALT = ["A", "C", "D", "E"];
const pt = (k) => [N[k][0], 0.8, N[k][2]];

export function create({ kit }) {
  const root = kit.group();
  Object.entries(N).forEach(([k, p]) => {
    const d = kit.device("router", root);
    d.position.set(...p);
    const l = kit.label(`R${k}`, { height: 0.34, parent: root });
    l.sprite.position.set(p[0], 1.9, p[2]);
  });

  const beams = LINKS.map(([a, b, cost]) => {
    const bm = kit.beam(C.grey, 0.09, root);
    bm.set(new THREE.Vector3(N[a][0], 0.3, N[a][2]), new THREE.Vector3(N[b][0], 0.3, N[b][2]));
    const l = kit.label(`biaya ${cost}`, { height: 0.26, parent: root });
    l.sprite.position.set((N[a][0] + N[b][0]) / 2, 1.1, (N[a][2] + N[b][2]) / 2);
    return { bm, a, b };
  });
  const failMark = kit.glyph("X", { color: "#e5484d", size: 1.4, parent: root });
  failMark.position.set((N.B[0] + N.D[0]) / 2, 1.2, (N.B[2] + N.D[2]) / 2);

  const note = kit.label(" ", { height: 0.32, parent: root, bg: "rgba(25,169,116,0.95)" });
  note.sprite.position.set(0, 3.6, 0);
  const table = kit.label(" ", { height: 0.28, parent: root });
  table.sprite.position.set(-7, 3, 0);

  const pk = kit.box(0.4, 0.4, 0.4, C.orange, root);
  const dots = [0, 1, 2, 3].map(() => kit.sphere(0.14, C.blue, root));
  const tmp = new THREE.Vector3();
  let cur = 0;

  const colorLinks = (path) => {
    beams.forEach(({ bm, a, b }) => {
      const on = path && path.some((k, i) => i < path.length - 1 && ((path[i] === a && path[i + 1] === b) || (path[i] === b && path[i + 1] === a)));
      bm.mesh.material.color.setHex(path ? (on ? C.green : C.line) : C.grey);
    });
  };

  const TEXT = [
    "Router saling bertukar informasi rute",
    "Tiap router membangun peta jaringan",
    "Jalur dengan total biaya terkecil dipilih",
    "Link putus: rute dihitung ulang",
  ];
  const TABLES = [
    " ",
    "Tabel RA\nke RE: via RB (biaya 30)\natau via RC (biaya 50)",
    "Tabel RA\nke RE: via RB (biaya 30)",
    "Tabel RA\nke RE: via RC (biaya 50)",
  ];

  return {
    setStep(i) {
      cur = i;
      note.set(TEXT[i]);
      table.set(TABLES[i]);
      table.sprite.visible = i > 0;
      failMark.visible = i === 3;
      colorLinks(i === 2 ? BEST : i === 3 ? ALT : null);
      beams[1].bm.mesh.visible = i !== 3;
      pk.visible = i >= 2;
      dots.forEach((d) => (d.visible = i < 2));
    },
    update(dt, t) {
      if (cur >= 2) {
        along((cur === 2 ? BEST : ALT).map(pt), dt > 10 ? 0.4 : (t * 0.2) % 1, tmp);
        pk.position.copy(tmp);
        return;
      }
      dots.forEach((d, n) => {
        const l = beams[n % beams.length];
        const forward = n < 2;
        const p = dt > 10 ? 0.5 : (t * 0.35 + n * 0.25) % 1;
        const a = forward ? l.a : l.b;
        const b = forward ? l.b : l.a;
        along([pt(a), pt(b)], p, tmp);
        d.position.copy(tmp);
        d.position.y = 0.5;
      });
    },
  };
}
