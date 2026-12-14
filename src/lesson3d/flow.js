import * as THREE from "three";
import { C, approach, along } from "./kit.js";

const DEVICE = new Set(["pc", "server", "switch", "router", "cloud"]);

/*
  Pembuat ilustrasi "alur": simpul (perangkat atau kotak), garis penghubung, dan paket yang
  bergerak mengikuti jalur. Setiap langkah menentukan simpul yang tampil, catatan di simpul,
  warna kotak, dan paket yang bergerak.

  cfg = {
    view: { pos, target },
    nodes: { id: { kind, pos: [x, z, y?], label, scale?, size?, color? } },
    links: [[a, b], ...],
    steps: [{ show?: [id], notes?: { id: "teks" }, colors?: { id: hex },
              packets?: [{ path: [id, ...], color?, label?, speed?, phase? }] }],
  }
*/
export function makeFlow(cfg) {
  return {
    view: cfg.view,
    create({ kit }) {
      const root = kit.group();
      const ids = Object.keys(cfg.nodes);
      const N = {};

      ids.forEach((id) => {
        const d = cfg.nodes[id];
        const [x, z, y = 0] = d.pos;
        const g = kit.group(root);
        g.position.set(x, y, z);
        let top;
        let mid;
        let body = null;
        if (DEVICE.has(d.kind)) {
          const s = d.scale ?? 1.25;
          const dev = kit.device(d.kind, g);
          dev.scale.setScalar(s);
          top = 1.3 * s + 0.35;
          mid = 0.8 * s;
        } else {
          const [w, h, dp] = d.size ?? [1.8, 0.8, 1.2];
          body = kit.box(w, h, dp, d.color ?? C.blue, g);
          body.position.y = h / 2;
          top = h + 0.35;
          mid = h / 2;
        }
        const lab = kit.label(d.label ?? id, { height: 0.3, parent: g });
        lab.sprite.position.y = top;
        const note = kit.label(" ", { height: 0.26, parent: g, bg: "rgba(25,169,116,0.95)" });
        note.sprite.visible = false;
        N[id] = { id, d, g, body, mid, top, lab, note, vis: 1, x, y, z };
      });

      const tmpA = new THREE.Vector3();
      const tmpB = new THREE.Vector3();
      const links = (cfg.links ?? []).map(([a, b]) => {
        const beam = kit.beam(C.grey, 0.08, root);
        beam.set(
          tmpA.set(N[a].x, N[a].y + 0.35, N[a].z),
          tmpB.set(N[b].x, N[b].y + 0.35, N[b].z)
        );
        return { a, b, beam };
      });

      // Paket untuk semua langkah dibuat di awal; hanya paket langkah aktif yang tampil.
      const packets = cfg.steps.map((st) =>
        (st.packets ?? []).map((p, n) => {
          const g = kit.group(root);
          const body = kit.box(0.4, 0.32, 0.32, p.color ?? C.orange, g);
          let lab = null;
          if (p.label) {
            lab = kit.label(p.label, { height: 0.26, parent: g });
            lab.sprite.position.y = 0.75;
          }
          const pts = p.path.map((id) => [N[id].x, N[id].y + N[id].mid + 0.15, N[id].z]);
          g.visible = false;
          return { g, body, lab, pts, speed: p.speed ?? 0.2, phase: p.phase ?? n * 0.33 };
        })
      );

      const tmp = new THREE.Vector3();
      let cur = 0;

      const shown = (id) => {
        const st = cfg.steps[cur];
        return !st.show || st.show.includes(id);
      };

      return {
        setStep(i) {
          cur = i;
          const st = cfg.steps[i];
          ids.forEach((id) => {
            const n = N[id];
            const text = st.notes?.[id];
            if (text) {
              const lines = text.split("\n").length;
              n.note.set(text);
              n.note.sprite.position.y = n.top + 0.5 + lines * 0.17;
              n.note.sprite.visible = true;
            } else {
              n.note.sprite.visible = false;
            }
            if (n.body) n.body.material.color.setHex(st.colors?.[id] ?? n.d.color ?? C.blue);
          });
          packets.forEach((list, s) => list.forEach((p) => (p.g.visible = s === i)));
        },
        update(dt, t) {
          ids.forEach((id) => {
            const n = N[id];
            n.vis = approach(n.vis, shown(id) ? 1 : 0, dt, 6);
            n.g.scale.setScalar(Math.max(n.vis, 0.001));
            n.g.visible = n.vis > 0.02;
          });
          links.forEach((l) => {
            l.beam.mesh.visible = N[l.a].vis > 0.5 && N[l.b].vis > 0.5;
          });
          packets[cur].forEach((p) => {
            const u = dt > 10 ? 0.5 : (t * p.speed + p.phase) % 1;
            // Diam sebentar di ujung jalur supaya mudah dibaca
            const prog = Math.min(1, Math.max(0, (u - 0.06) / 0.88));
            along(p.pts, prog, tmp);
            p.g.position.copy(tmp);
          });
        },
      };
    },
  };
}
