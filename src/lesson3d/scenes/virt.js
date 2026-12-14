import { C, approach } from "../kit.js";

export const view = { pos: [0, 5.5, 18], target: [0, 2.4, 0] };

const COLX = [-6.4, 0, 6.4];
const W = 4.6;
const H = 0.95;

// Tiap kolom: daftar lapisan dari bawah. Tiap lapisan: teks, warna, bagian kiri/kanan (opsional)
const STACKS = [
  {
    name: "Tanpa virtualisasi",
    layers: [
      [["Perangkat keras", C.grey]],
      [["Sistem operasi", C.paper]],
      [["Aplikasi A", C.blue], ["Aplikasi B", C.blue]],
    ],
  },
  {
    name: "Mesin virtual (VM)",
    layers: [
      [["Perangkat keras", C.grey]],
      [["Hypervisor", C.orange]],
      [["OS tamu 1", C.paper], ["OS tamu 2", C.paper]],
      [["Aplikasi A", C.blue], ["Aplikasi B", C.blue]],
    ],
  },
  {
    name: "Container (Docker)",
    layers: [
      [["Perangkat keras", C.grey]],
      [["OS host (kernel bersama)", C.paper]],
      [["Container engine", C.orange]],
      [["App A + library", C.blue], ["App B + library", C.blue]],
    ],
  },
];

const SHOW = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 1]];

export function create({ kit }) {
  const root = kit.group();
  const cols = STACKS.map((s, c) => {
    const g = kit.group(root);
    g.position.set(COLX[c], 0, 0);
    s.layers.forEach((layer, li) => {
      const n = layer.length;
      const w = (W - (n - 1) * 0.1) / n;
      layer.forEach(([name, color], k) => {
        const x = -W / 2 + w / 2 + k * (w + 0.1);
        const b = kit.box(w, H - 0.1, 1.4, color, g);
        b.position.set(x, li * H + H / 2, 0);
        const l = kit.label(name, { height: 0.26, parent: g, color: color === C.paper ? "#0f1b2d" : "#ffffff", bg: null });
        l.sprite.position.set(x, li * H + H / 2, 0.75);
      });
    });
    const title = kit.label(s.name, { height: 0.34, parent: g });
    title.sprite.position.set(0, -0.7, 0.8);
    return { g, k: 0 };
  });

  let cur = 0;
  const apply = () => {
    cols.forEach((c, i) => {
      const k = c.k;
      c.g.scale.set(1, Math.max(k, 0.001), 1);
      c.g.visible = k > 0.01;
    });
  };

  return {
    setStep(i) {
      cur = i;
    },
    update(dt) {
      cols.forEach((c, i) => {
        c.k = approach(c.k, SHOW[cur][i], dt, 7);
      });
      apply();
    },
  };
}
