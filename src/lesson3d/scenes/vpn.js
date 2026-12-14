import * as THREE from "three";
import { C, along } from "../kit.js";

export const view = { pos: [0, 5, 16], target: [0, 0.8, 0] };

const A = [-8, 0, 0];
const GA = [-4.5, 0, 0];
const GB = [4.5, 0, 0];
const B = [8, 0, 0];
const SPY = [0, 0, 3.2];

export function create({ kit }) {
  const root = kit.group();
  const put = (kind, pos, s = 1) => {
    const d = kit.device(kind, root);
    d.position.set(...pos);
    d.scale.setScalar(s);
    return d;
  };
  put("pc", A, 1.2);
  const gA = put("router", GA, 1.1);
  const gB = put("router", GB, 1.1);
  put("server", B, 1.2);
  const cloud = put("cloud", [0, 0.1, -0.8], 1.6);
  cloud.visible = true;
  const spy = kit.box(0.7, 0.7, 0.7, C.red, root);
  spy.position.set(SPY[0], 0.35, SPY[2]);

  const pts = [A, GA, GB, B].map((p) => new THREE.Vector3(p[0], 0.3, 0));
  for (let i = 0; i < 3; i += 1) kit.beam(C.grey, 0.06, root).set(pts[i], pts[i + 1]);

  // Rangka terowongan di antara dua gateway
  const tunnel = kit.group(root);
  [[1, 0.55], [-1, 0.55], [1, -0.55], [-1, -0.55]].forEach(([sy, sz]) => {
    kit.beam(C.green, 0.1, tunnel).set(
      new THREE.Vector3(GA[0], 0.3 + sy * 0.55, sz),
      new THREE.Vector3(GB[0], 0.3 + sy * 0.55, sz)
    );
  });

  const text = (t, x, y, z, o = {}) => {
    const l = kit.label(t, { height: 0.3, parent: root, ...o });
    l.sprite.position.set(x, y, z);
    return l;
  };
  text("Laptop karyawan", A[0], 2, 0);
  text("Server kantor", B[0], 2.3, 0);
  text("Internet", 0, 2.6, -0.8);
  const gaL = text("Gateway VPN", GA[0], 1.9, 0);
  const gbL = text("Gateway VPN", GB[0], 1.9, 0);
  const spyL = text("Penyadap", SPY[0], 1.3, SPY[2], { bg: "rgba(229,72,77,0.95)" });
  const view_ = text(" ", 0, 4, 0, { bg: "rgba(229,72,77,0.95)" });

  const pk = kit.group(root);
  const body = kit.box(0.5, 0.36, 0.36, C.orange, pk);
  const tmp = new THREE.Vector3();
  let cur = 0;
  const path = [[A[0] + 0.7, 0.9, 0], [GA[0], 0.9, 0], [GB[0], 0.9, 0], [B[0] - 0.7, 0.9, 0]];

  const MSG = [
    "Tanpa VPN: isi paket terbaca penyadap",
    "Penyadap hanya melihat data acak",
    "Gateway mengenkripsi, lalu membuka di ujung lain",
  ];

  return {
    setStep(i) {
      cur = i;
      tunnel.visible = i > 0;
      gA.visible = gB.visible = gaL.sprite.visible = gbL.sprite.visible = i > 0;
      view_.set(MSG[i]);
      view_.sprite.material.color.setHex(i === 0 ? 0xffffff : 0xffffff);
    },
    update(dt, t) {
      const p = dt > 10 ? 0.5 : (t * 0.2) % 1;
      along(path, p, tmp);
      pk.position.copy(tmp);
      // Warna: oranye = terbaca, hijau = terenkripsi
      const inTunnel = cur > 0 && tmp.x > GA[0] && tmp.x < GB[0];
      body.material.color.setHex(inTunnel ? C.green : C.orange);
      spyL.sprite.visible = true;
    },
  };
}
