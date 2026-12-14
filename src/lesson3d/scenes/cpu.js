import { C, approach } from "../kit.js";
import { bx, cy, buildFan, P } from "../parts.js";

export const view = { pos: [0, 5.2, 8], target: [0, 0.5, 0] };

const TEXT = [
  "CPU (prosesor)\nTampak atas: penutup logam (IHS)",
  "Sisi bawah\nBantalan emas: soket LGA memegang pinnya",
  "Penutup dibuka\nDi dalam ada die silikon",
  "Core dan cache\nL1, L2 per core, L3 bersama",
  "Pasta termal dan pendingin\nMenyalurkan panas keluar",
];

export function create({ kit }) {
  const root = kit.group();
  const pkg = kit.group(root);
  pkg.scale.setScalar(2.6);

  // Substrat hijau
  bx(kit, pkg, [1.0, 0.06, 1.0], P.pcb, [0, 0, 0]);
  // Bantalan emas di sisi bawah (LGA) dan penanda segitiga di sudut
  for (let r = 0; r < 12; r += 1) {
    for (let c = 0; c < 12; c += 1) {
      if (r > 3 && r < 8 && c > 3 && c < 8) continue;
      bx(kit, pkg, [0.04, 0.012, 0.04], P.gold, [-0.4 + c * 0.0727, -0.034, -0.4 + r * 0.0727], false);
    }
  }
  bx(kit, pkg, [0.08, 0.012, 0.08], C.red, [-0.46, -0.036, -0.46], false);
  // Takik di tepi
  bx(kit, pkg, [0.06, 0.07, 0.04], P.black, [-0.16, 0, -0.5], false);
  bx(kit, pkg, [0.04, 0.07, 0.06], P.black, [0.5, 0, 0.1], false);
  // Kapasitor kecil di sisi atas substrat
  for (let i = 0; i < 8; i += 1) bx(kit, pkg, [0.04, 0.025, 0.06], P.gold, [-0.43 + i * 0.123, 0.043, 0.44], false);

  // Die: dua baris core, cache L3, dan pengendali memori
  const inner = kit.group(pkg);
  bx(kit, inner, [0.56, 0.03, 0.5], P.dark, [0, 0.045, 0]);
  const cores = [];
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      const core = bx(kit, inner, [0.11, 0.03, 0.12], C.blue, [-0.18 + c * 0.12, 0.075, -0.15 + r * 0.32], false);
      bx(kit, inner, [0.11, 0.025, 0.05], C.orange, [-0.18 + c * 0.12, 0.075, -0.06 + r * 0.14], false);
      cores.push(core);
    }
  }
  bx(kit, inner, [0.5, 0.03, 0.08], C.green, [0, 0.075, 0.09], false);
  bx(kit, inner, [0.5, 0.03, 0.06], P.steel, [0, 0.075, 0.21], false);

  // IHS (penutup logam)
  const ihs = kit.group(pkg);
  bx(kit, ihs, [0.78, 0.07, 0.78], P.silver, [0, 0.1, 0]);
  bx(kit, ihs, [0.5, 0.012, 0.1], P.steel, [0, 0.139, 0.2], false);

  // Pasta termal dan pendingin
  const cooler = kit.group(root);
  const paste = kit.sphere(0.12, C.white, root);
  paste.scale.set(0.5, 0.07, 0.5);
  bx(kit, cooler, [2.4, 0.18, 2.4], P.copper, [0, 0.09, 0]);
  for (let i = 0; i < 14; i += 1) {
    bx(kit, cooler, [2.4, 1.3, 0.05], P.silver, [0, 0.85, -1.1 + i * 0.17], false);
  }
  const fan = buildFan(kit, cooler, 2.3, C.blue);
  fan.g.position.y = 1.62;

  const lab = kit.label(TEXT[0], { height: 0.5, parent: root });
  lab.sprite.position.set(0, 3.4, 0);

  const st = { flip: 0, lift: 0, cool: 1, step: 0 };
  let t0 = 0;
  const T = { flip: [0, 1, 0, 0, 0], lift: [0, 0, 1, 1, 0], cool: [1, 1, 1, 1, 0] };

  return {
    setStep(i) {
      st.step = i;
      lab.set(TEXT[i]);
    },
    update(dt, t) {
      t0 = t;
      const i = st.step;
      st.flip = approach(st.flip, T.flip[i], dt, 3.5);
      st.lift = approach(st.lift, T.lift[i], dt, 4);
      st.cool = approach(st.cool, T.cool[i], dt, 3);
      pkg.rotation.x = st.flip * Math.PI;
      pkg.position.y = Math.sin(st.flip * Math.PI) * 1.4 + 0.1;
      ihs.position.y = st.lift * 1.0;
      ihs.position.z = st.lift * -0.0;
      cooler.position.y = 0.45 + st.cool * 3.5;
      cooler.visible = st.cool < 0.995;
      paste.position.set(0, 0.4 + st.cool * 3.5, 0);
      paste.visible = i === 4 && st.cool > 0.02;
      fan.rotor.rotation.y = t0 * 8;
      // Core bergantian aktif
      cores.forEach((c, n) => c.material.color.setHex(i === 3 && Math.sin(t0 * 3 + n) > 0.2 ? C.orange : C.blue));
    },
  };
}
