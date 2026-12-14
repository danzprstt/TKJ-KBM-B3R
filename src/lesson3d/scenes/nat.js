import * as THREE from "three";
import { C, along } from "../kit.js";

export const view = { pos: [0, 5, 16], target: [0, 0.5, 0] };

const PC1 = [-8, 0, 1.6];
const PC2 = [-8, 0, -1.6];
const RT = [0, 0, 0];
const SRV = [8, 0, 0];

const PRIV1 = "192.168.1.10:51000";
const PRIV2 = "192.168.1.11:51000";
const PUB1 = "203.0.113.5:40001";
const PUB2 = "203.0.113.5:40002";
const DST = "93.184.216.34:443";

const TABLES = [
  "Tabel NAT: kosong",
  `Tabel NAT\n${PRIV1} <> ${PUB1}`,
  `Tabel NAT\n${PRIV1} <> ${PUB1}\n${PRIV2} <> ${PUB2}`,
  `Tabel NAT\n${PRIV1} <> ${PUB1}\n${PRIV2} <> ${PUB2}`,
];

export function create({ kit }) {
  const root = kit.group();
  const place = (kind, pos, s = 1) => {
    const d = kit.device(kind, root);
    d.position.set(...pos);
    d.scale.setScalar(s);
    return d;
  };
  place("pc", PC1, 1.2);
  place("pc", PC2, 1.2);
  place("router", RT, 1.6);
  place("server", SRV, 1.3);

  const link = (a, b) => kit.beam(C.grey, 0.06, root).set(new THREE.Vector3(a[0], 0.3, a[2]), new THREE.Vector3(b[0], 0.3, b[2]));
  link(PC1, RT);
  link(PC2, RT);
  link(RT, SRV);

  const text = (t, x, y, z, o = {}) => {
    const l = kit.label(t, { height: 0.3, parent: root, ...o });
    l.sprite.position.set(x, y, z);
    return l;
  };
  text("PC 1\nIP privat 192.168.1.10", -8, 2.2, PC1[2]);
  text("PC 2\nIP privat 192.168.1.11", -8, 2.2, PC2[2]);
  text("Router NAT\nIP publik 203.0.113.5", 0, 2.6, 0);
  text("Server web\n93.184.216.34", 8, 2.4, 0);
  const table = text(TABLES[0], 0, -1.3, 1.2, { bg: "rgba(25,169,116,0.95)" });

  const mk = (color) => {
    const g = kit.group(root);
    const body = kit.box(0.5, 0.36, 0.36, color, g);
    const lab = kit.label(" ", { height: 0.26, parent: g });
    lab.sprite.position.set(0, 0.95, 0);
    return { g, body, lab, side: null };
  };
  const pk = [mk(C.blue), mk(C.orange)];
  const tmp = new THREE.Vector3();
  let cur = 0;
  let pkts = [];

  const route = (pc) => [[pc[0] + 0.7, 0.9, pc[2]], [RT[0], 0.9, 0], [SRV[0] - 0.7, 0.9, 0]];

  return {
    setStep(i) {
      cur = i;
      table.set(TABLES[i]);
      pkts = i === 0 ? [] : i === 1 ? [{ k: 0, pc: PC1, back: false }] : i === 2 ? [{ k: 0, pc: PC1, back: false }, { k: 1, pc: PC2, back: false }] : [{ k: 0, pc: PC1, back: true }, { k: 1, pc: PC2, back: true }];
      pk.forEach((p) => {
        p.g.visible = false;
        p.side = null;
      });
    },
    update(dt, t) {
      pkts.forEach((q, n) => {
        const p = pk[q.k];
        const prog = dt > 10 ? (q.back ? 0.25 : 0.25) : ((t * 0.22 + n * 0.5) % 1);
        const path = route(q.pc);
        const pts = q.back ? [...path].reverse() : path;
        along(pts, prog, tmp);
        p.g.visible = true;
        p.g.position.copy(tmp);
        // Sisi privat (sebelum router) atau publik (setelah router) menentukan isi label
        const nearPriv = q.back ? prog > 0.5 : prog < 0.5;
        const side = nearPriv ? "priv" : "pub";
        if (p.side !== side) {
          p.side = side;
          const priv = q.k === 0 ? PRIV1 : PRIV2;
          const pub = q.k === 0 ? PUB1 : PUB2;
          const src = q.back ? DST : nearPriv ? priv : pub;
          const dst = q.back ? (nearPriv ? priv : pub) : DST;
          p.lab.set(`${q.back ? "Balasan" : "Keluar"}\nsrc ${src}\ndst ${dst}`);
          p.body.material.color.setHex(nearPriv ? C.blue : C.orange);
        }
      });
    },
  };
}
