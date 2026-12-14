import * as THREE from "three";
import { C, approach } from "../kit.js";

export const view = { pos: [0, 10.5, 8.5], target: [0, 0, 0.3] };

// Koordinat (x, z) di bidang datar. Node 0-5 adalah komputer (atau switch pada tree), node 6 perangkat tengah.
const circle = (r, n = 6) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });

const allPairs = (n) => {
  const out = [];
  for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) out.push([i, j]);
  return out;
};

const PC6 = ["pc", "pc", "pc", "pc", "pc", "pc"];

const TOPOS = [
  // star
  {
    kinds: [...PC6, "sw"],
    pos: [...circle(3.4), [0, 0]],
    edges: [[6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [6, 5]],
    path: [0, 6, 3],
    color: C.grey,
  },
  // bus
  {
    kinds: [...PC6, "none"],
    pos: [[-5, 0], [-3, 0], [-1, 0], [1, 0], [3, 0], [5, 0], [0, 0]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
    path: [0, 1, 2, 3, 4, 5],
    color: C.orange,
  },
  // ring
  {
    kinds: [...PC6, "none"],
    pos: [...circle(3.4), [0, 0]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
    path: [0, 1, 2, 3],
    color: C.grey,
  },
  // mesh (full mesh: 15 kabel untuk 6 perangkat)
  {
    kinds: [...PC6, "none"],
    pos: [...circle(3.4), [0, 0]],
    edges: allPairs(6),
    path: [0, 3],
    color: C.grey,
  },
  // tree
  {
    kinds: ["sw", "sw", "pc", "pc", "pc", "pc", "sw"],
    pos: [[-3.5, 0], [3.5, 0], [-5, 3.6], [-2, 3.6], [2, 3.6], [5, 3.6], [0, -3.6]],
    edges: [[6, 0], [6, 1], [0, 2], [0, 3], [1, 4], [1, 5]],
    path: [2, 0, 6, 1, 5],
    color: C.grey,
  },
];

export function create({ kit }) {
  const root = kit.group();

  const nodes = Array.from({ length: 7 }, () => {
    const g = kit.group(root);
    g.position.set(0, 0.4, 0);
    const pc = kit.sphere(0.45, C.blue, g);
    const sw = kit.box(1.1, 0.4, 0.7, C.orange, g);
    return { g, pc, sw, vis: 1 };
  });

  const beams = Array.from({ length: 15 }, () => {
    const b = kit.beam(C.grey, 0.07, root);
    b.mesh.visible = false;
    return b;
  });

  const pulse = kit.sphere(0.2, C.green, root);

  // Legenda
  const legend = kit.group(root);
  legend.position.set(-5.5, 0, 5.6);
  kit.sphere(0.25, C.blue, legend).position.set(0, 0.2, 0);
  kit.label("Komputer", { height: 0.28, parent: legend }).sprite.position.set(1.2, 0.2, 0);
  kit.box(0.5, 0.25, 0.4, C.orange, legend).position.set(3.4, 0.2, 0);
  kit.label("Switch", { height: 0.28, parent: legend }).sprite.position.set(4.4, 0.2, 0);
  kit.sphere(0.14, C.green, legend).position.set(6.3, 0.2, 0);
  kit.label("Paket data", { height: 0.28, parent: legend }).sprite.position.set(7.6, 0.2, 0);

  let cur = 0;

  return {
    setStep(i) {
      cur = i;
      const T = TOPOS[i];
      nodes.forEach((n, k) => {
        n.pc.visible = T.kinds[k] === "pc";
        n.sw.visible = T.kinds[k] === "sw";
      });
      beams.forEach((b) => b.mesh.material.color.setHex(T.color));
    },
    update(dt, t) {
      const T = TOPOS[cur];
      nodes.forEach((n, k) => {
        const [tx, tz] = T.pos[k];
        n.g.position.x = approach(n.g.position.x, tx, dt, 5);
        n.g.position.z = approach(n.g.position.z, tz, dt, 5);
        n.vis = approach(n.vis, T.kinds[k] === "none" ? 0.001 : 1, dt, 8);
        n.g.scale.setScalar(Math.max(n.vis, 0.001));
      });

      beams.forEach((b, k) => {
        if (k < T.edges.length) {
          const [a, c] = T.edges[k];
          b.set(nodes[a].g.position, nodes[c].g.position);
        } else {
          b.mesh.visible = false;
        }
      });

      // Satu paket data berjalan mengikuti jalur contoh.
      const hops = T.path.length - 1;
      const u = t % (hops + 1.5);
      if (u > hops) {
        pulse.visible = false;
      } else {
        const s = Math.min(Math.floor(u), hops - 1);
        pulse.position.lerpVectors(nodes[T.path[s]].g.position, nodes[T.path[s + 1]].g.position, u - s);
        pulse.position.y += 0.4;
        pulse.visible = true;
      }
    },
  };
}
