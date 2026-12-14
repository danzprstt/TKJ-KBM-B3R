import * as THREE from "three";
import { C } from "../kit.js";

export const view = { pos: [0, 4.5, 16], target: [0, 1, 0] };

const X = { pc: -8, sw: -4.5, rt: -1, net: 3.5, srv: 8 };

// Satu langkah = satu perjalanan paket dari `from` ke `to` (dua-duanya koordinat x).
const PLAN = [
  { from: X.pc, to: X.pc, color: C.orange, text: "Data untuk 203.0.113.10\n(tujuan di luar subnet)" },
  { from: X.pc, to: X.rt, color: C.blue, text: "ARP request (broadcast)\nSiapa pemilik 192.168.1.1?" },
  { from: X.rt, to: X.pc, color: C.green, text: "ARP reply\n192.168.1.1 ada di MAC router" },
  {
    from: X.pc,
    to: X.rt,
    color: C.orange,
    text: "MAC tujuan: router\nMAC asal: PC\nIP asal: 192.168.1.10\nIP tujuan: 203.0.113.10\nTTL: 64",
  },
  {
    from: X.rt,
    to: X.net,
    color: C.orange,
    text: "MAC tujuan: router ISP\nMAC asal: router (sisi WAN)\nIP asal: 198.51.100.7 (hasil NAT)\nIP tujuan: 203.0.113.10\nTTL: 63",
  },
  {
    from: X.net,
    to: X.srv,
    color: C.orange,
    text: "IP asal: 198.51.100.7\nIP tujuan: 203.0.113.10 (tetap)\nTTL berkurang 1\ndi setiap router",
  },
];

const ease = (p) => p * p * (3 - 2 * p);

export function create({ kit }) {
  const root = kit.group();

  const place = (kind, x, text) => {
    kit.device(kind, root).position.set(x, 0, 0);
    kit.label(text, { height: 0.28, parent: root }).sprite.position.set(x, -0.5, 0.9);
  };
  place("pc", X.pc, "PC\n192.168.1.10");
  place("switch", X.sw, "Switch");
  place("router", X.rt, "Router (gateway)\n192.168.1.1");
  place("cloud", X.net, "Internet");
  place("server", X.srv, "Server\n203.0.113.10");

  const chain = [X.pc, X.sw, X.rt, X.net, X.srv];
  for (let i = 0; i < chain.length - 1; i += 1) {
    kit.beam(C.grey, 0.06, root).set(new THREE.Vector3(chain[i] + 0.7, 0.3, 0), new THREE.Vector3(chain[i + 1] - 0.7, 0.3, 0));
  }

  const packet = kit.group(root);
  const body = kit.box(0.5, 0.34, 0.34, C.orange, packet);
  const header = kit.label(PLAN[0].text, { height: 0.26, parent: packet });
  header.sprite.position.set(0, 1.15, 0);
  packet.position.set(X.pc, 0.95, 0);

  let cur = 0;
  let startT = null;

  return {
    setStep(i) {
      cur = i;
      startT = null;
      body.material.color.setHex(PLAN[i].color);
      header.set(PLAN[i].text);
    },
    update(dt, t) {
      const P = PLAN[cur];
      if (startT === null) startT = t;
      const snap = dt > 10;
      const prog = snap ? 0.85 : Math.min(1, ((t - startT) % 3.4) / 2.2);
      packet.position.x = P.from + (P.to - P.from) * ease(prog);
    },
  };
}
