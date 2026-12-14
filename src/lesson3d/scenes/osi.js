import * as THREE from "three";
import { C, approach } from "../kit.js";

export const view = { pos: [6, 6, 13], target: [1.5, 3, 0] };

const LAYERS = [
  { n: 7, name: "Application", color: C.blue, pdu: "Data" },
  { n: 6, name: "Presentation", color: C.blue, pdu: "Data" },
  { n: 5, name: "Session", color: C.blue, pdu: "Data" },
  { n: 4, name: "Transport", color: C.orange, pdu: "Segmen (TCP)\natau Datagram (UDP)" },
  { n: 3, name: "Network", color: C.green, pdu: "Paket" },
  { n: 2, name: "Data Link", color: C.paper, pdu: "Frame" },
  { n: 1, name: "Physical", color: C.grey, pdu: "Bit" },
];

const layerY = (n) => (n - 1) * 0.8 + 0.4;
const DIM = new THREE.Color(C.ink);
const WIDTH = { dlh: 0.4, neth: 0.4, trh: 0.4, data: 1.1, dlt: 0.28 };

export function create({ kit }) {
  const root = kit.group();

  const slabs = LAYERS.map((L) => {
    const g = kit.group(root);
    g.position.set(0, layerY(L.n), 0);
    const mesh = kit.box(4.4, 0.62, 2.4, L.color, g);
    const label = kit.label(`${L.n}  ${L.name}`, { height: 0.3, parent: g });
    label.sprite.position.set(0, 0, 1.7);
    return { n: L.n, g, mesh, base: new THREE.Color(L.color), z: 0 };
  });

  // Unit data yang dibungkus: header ditambahkan di depan data, trailer di belakang.
  const marker = kit.group(root);
  marker.position.set(5.6, layerY(7), 0);
  marker.visible = false;
  const parts = {
    dlh: kit.box(WIDTH.dlh, 0.6, 0.6, C.paper, marker),
    neth: kit.box(WIDTH.neth, 0.6, 0.6, C.green, marker),
    trh: kit.box(WIDTH.trh, 0.6, 0.6, C.orange, marker),
    data: kit.box(WIDTH.data, 0.6, 0.6, C.blue, marker),
    dlt: kit.box(WIDTH.dlt, 0.6, 0.6, C.paper, marker),
  };
  const bits = Array.from({ length: 14 }, (_, i) => {
    const b = kit.box(0.2, 0.2, 0.2, i % 3 === 0 ? C.paper : C.blue, marker);
    b.position.set(-1.4 + i * 0.215, 0, 0);
    return b;
  });
  const pduLabel = kit.label("Data", { height: 0.3, parent: marker });
  pduLabel.sprite.position.set(0, 1.0, 0);

  let active = null;

  function layout(n) {
    Object.values(parts).forEach((p) => {
      p.visible = false;
    });
    bits.forEach((b) => {
      b.visible = n === 1;
    });
    if (n === 1) return;
    const order = [];
    if (n <= 2) order.push("dlh");
    if (n <= 3) order.push("neth");
    if (n <= 4) order.push("trh");
    order.push("data");
    if (n <= 2) order.push("dlt");
    const gap = 0.04;
    const total = order.reduce((s, k) => s + WIDTH[k], 0) + gap * (order.length - 1);
    let x = -total / 2;
    order.forEach((k) => {
      parts[k].visible = true;
      parts[k].position.x = x + WIDTH[k] / 2;
      x += WIDTH[k] + gap;
    });
  }

  return {
    setStep(i) {
      active = i === 0 ? null : 8 - i;
      marker.visible = active !== null;
      if (active !== null) {
        layout(active);
        pduLabel.set(LAYERS.find((L) => L.n === active).pdu);
      }
      slabs.forEach((s) => {
        const on = active === null || s.n === active;
        s.mesh.material.color.copy(on ? s.base : s.base.clone().lerp(DIM, 0.7));
      });
    },
    update(dt) {
      slabs.forEach((s) => {
        s.z = approach(s.z, s.n === active ? 0.8 : 0, dt, 8);
        s.g.position.z = s.z;
      });
      marker.position.y = approach(marker.position.y, layerY(active ?? 7), dt, 6);
    },
  };
}
