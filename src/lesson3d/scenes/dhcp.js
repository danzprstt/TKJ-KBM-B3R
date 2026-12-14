import * as THREE from "three";
import { C } from "../kit.js";

export const view = { pos: [0, 4, 15], target: [0, 0.8, 0] };

const X = { pc: -6.5, sw: 0, srv: 6.5 };

// dir +1: klien ke server, dir -1: server ke klien
const PLAN = [
  null,
  { dir: 1, color: C.blue, text: "DISCOVER\nUDP 68 ke 67\nbroadcast 255.255.255.255" },
  { dir: -1, color: C.orange, text: "OFFER\nUDP 67 ke 68\ntawaran IP 192.168.1.50" },
  { dir: 1, color: C.blue, text: "REQUEST\nUDP 68 ke 67\nminta 192.168.1.50" },
  { dir: -1, color: C.green, text: "ACK\nUDP 67 ke 68\nsewa disetujui" },
  null,
];

const CLIENT_WAIT = "Klien (PC baru)\nIP: 0.0.0.0";
const CLIENT_DONE = "Klien\nIP 192.168.1.50\nGateway 192.168.1.1\nDNS 192.168.1.1\nSewa 24 jam (contoh)";

const ease = (p) => p * p * (3 - 2 * p);

export function create({ kit }) {
  const root = kit.group();

  kit.device("pc", root).position.set(X.pc, 0, 0);
  kit.device("switch", root).position.set(X.sw, 0, 0);
  kit.device("server", root).position.set(X.srv, 0, 0);
  kit.beam(C.grey, 0.06, root).set(new THREE.Vector3(X.pc + 0.7, 0.3, 0), new THREE.Vector3(X.sw - 0.9, 0.3, 0));
  kit.beam(C.grey, 0.06, root).set(new THREE.Vector3(X.sw + 0.9, 0.3, 0), new THREE.Vector3(X.srv - 0.7, 0.3, 0));

  const clientLabel = kit.label(CLIENT_WAIT, { height: 0.28, parent: root });
  clientLabel.sprite.position.set(X.pc, -0.75, 0.9);
  kit.label("Switch", { height: 0.28, parent: root }).sprite.position.set(X.sw, -0.5, 0.9);
  kit.label("Server DHCP\n192.168.1.1", { height: 0.28, parent: root }).sprite.position.set(X.srv, -0.75, 0.9);

  const packet = kit.group(root);
  const body = kit.box(0.5, 0.34, 0.34, C.blue, packet);
  const header = kit.label(" ", { height: 0.26, parent: packet });
  header.sprite.position.set(0, 1.1, 0);
  packet.visible = false;

  let cur = 0;
  let startT = null;

  return {
    setStep(i) {
      cur = i;
      startT = null;
      const P = PLAN[i];
      packet.visible = P !== null;
      if (P) {
        body.material.color.setHex(P.color);
        header.set(P.text);
      }
      clientLabel.set(i === 5 ? CLIENT_DONE : CLIENT_WAIT);
    },
    update(dt, t) {
      const P = PLAN[cur];
      if (!P) return;
      if (startT === null) startT = t;
      const prog = dt > 10 ? 0.5 : Math.min(1, ((t - startT) % 3.4) / 2.4);
      const from = P.dir > 0 ? X.pc : X.srv;
      const to = P.dir > 0 ? X.srv : X.pc;
      packet.position.set(from + (to - from) * ease(prog), 0.95, 0);
    },
  };
}
