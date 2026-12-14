import { C, approach } from "../kit.js";
import { bx, buildDimm, P } from "../parts.js";

export const view = { pos: [0, 4.6, 11], target: [0, 0.6, 0] };

const TEXT = [
  "Modul RAM (DIMM)\nChip memori, kontak emas, takik",
  "DDR4 dan DDR5\nSama 288 pin, takik berbeda",
  "DIMM dan SO-DIMM\nDesktop vs laptop (lebih pendek)",
  "Memasang RAM\nTakik cocok, tekan sampai pengunci menutup",
  "Dual channel\nPakai slot berwarna sama",
];

function slot(kit, parent, x, z, color) {
  const g = kit.group(parent);
  g.position.set(x, 0, z);
  bx(kit, g, [3.5, 0.3, 0.22], color, [0, 0.15, 0]);
  bx(kit, g, [0.16, 0.38, 0.3], P.silver, [-1.82, 0.19, 0]);
  bx(kit, g, [0.16, 0.38, 0.3], P.silver, [1.82, 0.19, 0]);
  return g;
}

export function create({ kit }) {
  const root = kit.group();

  const ddr4 = buildDimm(kit, root, { notchX: -0.2 });
  const ddr5 = buildDimm(kit, root, { notchX: 0.45, pcbColor: P.dark });
  const so = buildDimm(kit, root, { length: 2.63, notchX: -0.1, chips: 4 });

  const text = (t, x, y, z) => {
    const l = kit.label(t, { height: 0.34, parent: root });
    l.sprite.position.set(x, y, z);
    return l;
  };
  const l4 = text("DDR4 DIMM\n288 pin", 0, 1.7, 0);
  const l5 = text("DDR5 DIMM\n288 pin", 0, 1.7, 0);
  const lso = text("SO-DIMM (laptop)\nDDR4 260 pin, DDR5 262 pin", 0, 1.7, 0);
  const lnotch = text("takik", 0, -0.45, 0.2);

  // Slot motherboard untuk langkah pemasangan dan dual channel
  const slots = [0, 1, 2, 3].map((i) => slot(kit, root, 0, 0, i % 2 === 0 ? P.black : C.grey));
  const extra = [0, 1, 2, 3].map(() => buildDimm(kit, root, { notchX: -0.2 }));
  const main = kit.label(TEXT[0], { height: 0.5, parent: root });
  main.sprite.position.set(0, 3.9, 0);

  const S = { step: 0, ins: 0 };
  const pose = {
    // [x, y, z] untuk tiap langkah
    ddr4: [[0, 0.2, 0], [-2.2, 0.2, 0], [-2.2, 0.2, 0], [0, 3, 0], [0, 6, 0]],
    ddr5: [[0, 6, 0], [2.2, 0.2, 0], [0, 6, 0], [0, 6, 0], [0, 6, 0]],
    so: [[0, 6, 0], [0, 6, 0], [2.4, 0.2, 0], [0, 6, 0], [0, 6, 0]],
  };
  const items = { ddr4, ddr5, so };
  const cur = { ddr4: [...pose.ddr4[0]], ddr5: [...pose.ddr5[0]], so: [...pose.so[0]] };

  // Slot untuk langkah 3 dan 4
  const SLOT_Z = [-1.8, -0.9, 0, 0.9];
  slots.forEach((s, i) => {
    s.position.set(0, 0, SLOT_Z[i] - 0.3);
    s.visible = false;
  });
  extra.forEach((d) => (d.visible = false));
  lnotch.sprite.visible = true;

  return {
    setStep(i) {
      S.step = i;
      main.set(TEXT[i]);
      l4.sprite.visible = i === 1 || i === 0;
      l5.sprite.visible = i === 1;
      lso.sprite.visible = i === 2;
      lnotch.sprite.visible = i === 0;
      slots.forEach((s) => (s.visible = i >= 3));
      extra.forEach((d, n) => {
        d.visible = i >= 3 && (i === 4 ? n === 1 || n === 3 : n === 1);
      });
    },
    update(dt) {
      const i = S.step;
      Object.keys(items).forEach((k) => {
        const target = pose[k][i];
        const c = cur[k];
        for (let a = 0; a < 3; a += 1) c[a] = approach(c[a], target[a], dt, 6);
        items[k].position.set(c[0], c[1], c[2]);
        items[k].visible = Math.abs(c[1] - 6) > 0.4 && i < 3;
      });
      l4.sprite.position.set(cur.ddr4[0], 1.7, 0);
      l5.sprite.position.set(cur.ddr5[0], 1.7, 0);
      lso.sprite.position.set(cur.so[0], 1.5, 0);
      lnotch.sprite.position.set(cur.ddr4[0] - 0.2, 0.0, 0.3);

      // Pemasangan: modul turun ke slot sambil dirotasi tegak ke arah slot
      S.ins = approach(S.ins, i >= 3 ? 1 : 0, dt, 4);
      extra.forEach((d, n) => {
        d.position.set(0, 0.3 + (1 - S.ins) * 3.0, SLOT_Z[n] - 0.3);
      });
    },
  };
}
