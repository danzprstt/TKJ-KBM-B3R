import { C, approach } from "../kit.js";

export const view = { pos: [-1.5, 7.5, 15], target: [-1.5, 0.5, 0] };

const PORTS = [
  { p: 22, n: "SSH" },
  { p: 80, n: "HTTP" },
  { p: 443, n: "HTTPS" },
  { p: 23, n: "Telnet" },
  { p: 3389, n: "RDP" },
];
const Z = [-4, -2, 0, 2, 4];

// Port yang diizinkan pada tiap langkah
const ALLOW = [[], [22], [22, 80, 443]];
const RULES = [
  "ufw default deny incoming",
  "ufw default deny incoming\nufw allow 22/tcp",
  "ufw default deny incoming\nufw allow 22/tcp\nufw allow 80/tcp\nufw allow 443/tcp",
];

const START = -8;
const END = 6.4;
const STOP = -0.9;
const PERIOD = 5.5;
const P_STOP = (STOP - START) / (END - START);

export function create({ kit }) {
  const root = kit.group();

  // Dinding firewall: alas, tiang, dan satu gerbang per jalur
  kit.box(0.7, 0.3, 11.4, C.grey, root).position.set(0, 0.15, 0);
  [-5, -3, -1, 1, 3, 5].forEach((z) => {
    kit.box(0.7, 1.7, 0.3, C.grey, root).position.set(0, 0.85, z);
  });
  const gates = Z.map((z) => {
    const mesh = kit.box(0.55, 1.5, 1.6, C.red, root);
    mesh.position.set(0, 0.75, z);
    return { mesh, h: 1.5 };
  });

  const server = kit.device("server", root);
  server.position.set(7.6, 0, 0);
  server.scale.setScalar(1.3);

  const text = (value, x, y, z = 0, extra = {}) => {
    const l = kit.label(value, { height: 0.3, parent: root, ...extra });
    l.sprite.position.set(x, y, z);
    return l;
  };
  PORTS.forEach((it, i) => text(`${it.p} ${it.n}`, -9.4, 0.5, Z[i]));
  text("Internet", -9.4, 1.7, 0);
  text("Firewall", 0, 2.4, 0);
  text("Server", 7.6, 2.3, 0);
  const rule = text(RULES[0], 0, 3.6, 0, { bg: "rgba(25,169,116,0.95)" });

  const packets = [];
  PORTS.forEach((_, lane) => {
    [0, 0.5].forEach((phase) => {
      const g = kit.group(root);
      const mesh = kit.box(0.4, 0.4, 0.4, C.orange, g);
      packets.push({ g, mesh, lane, phase: phase + lane * 0.13 });
    });
  });

  let cur = 0;

  return {
    setStep(i) {
      cur = i;
      rule.set(RULES[i]);
    },
    update(dt, t) {
      const allowed = ALLOW[cur];
      gates.forEach((gate, lane) => {
        const open = allowed.includes(PORTS[lane].p);
        gate.h = approach(gate.h, open ? 0.1 : 1.5, dt, 8);
        gate.mesh.scale.y = gate.h;
        gate.mesh.position.y = gate.h / 2;
        gate.mesh.material.color.setHex(open ? C.green : C.red);
      });

      packets.forEach((pk) => {
        const open = allowed.includes(PORTS[pk.lane].p);
        const p = (t / PERIOD + pk.phase) % 1;
        let x = START + p * (END - START);
        let s = 1;
        let color = C.orange;
        if (open) {
          if (x > 0) color = C.green;
          if (p > 0.93) s = Math.max(0, (1 - p) / 0.07);
        } else {
          if (p > P_STOP - 0.12) color = C.red;
          if (p > P_STOP) {
            x = STOP;
            s = Math.max(0, 1 - (p - P_STOP) / 0.08);
          }
        }
        pk.mesh.material.color.setHex(color);
        pk.g.position.set(x, 0.5, Z[pk.lane]);
        pk.g.scale.setScalar(Math.max(s, 0.001));
      });
    },
  };
}
