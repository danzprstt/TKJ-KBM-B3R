import * as THREE from "three";
import { C } from "../kit.js";

export const view = { pos: [-0.5, 3.2, 16], target: [-0.5, 2.0, 0] };

const P = {
  client: new THREE.Vector3(-8.5, 0.55, 0),
  resolver: new THREE.Vector3(-3, 0.55, 0),
  root: new THREE.Vector3(4.5, 3.9, 0),
  tld: new THREE.Vector3(4.5, 2.2, 0),
  auth: new THREE.Vector3(4.5, 0.5, 0),
};

const Q = "www.example.com ?";
const PLAN = [
  [],
  [{ a: "client", b: "resolver", color: C.blue, text: Q }],
  [
    { a: "resolver", b: "root", color: C.blue, text: Q },
    { a: "root", b: "resolver", color: C.orange, text: "Rujukan:\ntanya server .com" },
  ],
  [
    { a: "resolver", b: "tld", color: C.blue, text: Q },
    { a: "tld", b: "resolver", color: C.orange, text: "Rujukan:\ntanya server example.com" },
  ],
  [
    { a: "resolver", b: "auth", color: C.blue, text: Q },
    { a: "auth", b: "resolver", color: C.green, text: "Record A: 203.0.113.10\nTTL 300 detik (contoh)" },
  ],
  [{ a: "resolver", b: "client", color: C.green, text: "203.0.113.10" }],
  [
    { a: "client", b: "resolver", color: C.blue, text: Q },
    { a: "resolver", b: "client", color: C.green, text: "203.0.113.10\n(dari cache)" },
  ],
];

const LEG = 1.8;
const ease = (p) => p * p * (3 - 2 * p);

export function create({ kit }) {
  const root = kit.group();

  kit.device("pc", root).position.set(P.client.x, 0, 0);
  kit.device("server", root).position.set(P.resolver.x, 0, 0);
  [
    [P.root, 3.4],
    [P.tld, 1.7],
    [P.auth, 0],
  ].forEach(([pos, y]) => {
    const d = kit.device("server", root);
    d.position.set(pos.x, y, 0);
    d.scale.setScalar(0.9);
  });

  const text = (value, x, y, extra = {}) => {
    const l = kit.label(value, { height: 0.28, parent: root, ...extra });
    l.sprite.position.set(x, y, 0.9);
    return l;
  };
  text("Komputer", P.client.x, -0.45);
  text("Resolver DNS", P.resolver.x, -0.45);
  text("Root (.)", 7.3, 3.9);
  text("TLD (.com)", 7.3, 2.2);
  text("Otoritatif\nexample.com", 7.4, 0.5);

  const typed = text("Peramban:\nwww.example.com", P.client.x, 1.9, { bg: "rgba(47,91,255,0.95)" });
  const cache = text("cache:\nwww.example.com = 203.0.113.10", P.resolver.x, 1.95, { bg: "rgba(25,169,116,0.95)" });
  cache.sprite.visible = false;

  const packet = kit.group(root);
  const body = kit.box(0.5, 0.34, 0.34, C.blue, packet);
  const header = kit.label(Q, { height: 0.26, parent: packet });
  header.sprite.position.set(0, 0.85, 0.5);
  packet.visible = false;

  let cur = 0;
  let startT = null;
  let leg = -1;

  return {
    setStep(i) {
      cur = i;
      startT = null;
      leg = -1;
      typed.sprite.visible = i === 0;
      cache.sprite.visible = i >= 5;
      packet.visible = PLAN[i].length > 0;
    },
    update(dt, t) {
      const legs = PLAN[cur];
      if (legs.length === 0) return;
      if (startT === null) startT = t;
      const snap = dt > 10;
      const cycle = legs.length * LEG + 0.6;
      const k = snap ? 0.5 * LEG : (t - startT) % cycle;
      const idx = Math.min(legs.length - 1, Math.floor(k / LEG));
      const f = Math.min(1, (k - idx * LEG) / LEG / 0.75);
      const L = legs[idx];
      if (idx !== leg) {
        leg = idx;
        body.material.color.setHex(L.color);
        header.set(L.text);
      }
      packet.position.lerpVectors(P[L.a], P[L.b], ease(f));
    },
  };
}
