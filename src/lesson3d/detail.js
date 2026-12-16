// Pembantu untuk ilustrasi komponen yang mendetail.
import { bx } from "./parts.js";

// Label bagian: defs = [{ t, pos:[x,y,z], steps:[indeks langkah], h? }]
export function makeTags(kit, parent, defs) {
  const items = defs.map((d) => {
    const l = kit.label(d.t, { height: d.h || 0.3, parent });
    l.sprite.position.set(d.pos[0], d.pos[1], d.pos[2]);
    return { l, steps: d.steps };
  });
  return (i) => {
    items.forEach((it) => {
      it.l.sprite.visible = it.steps.includes(i);
    });
  };
}

// Pelat oranye tipis sebagai sorotan di bawah/atas sebuah komponen. Berdenyut saat terlihat.
export function makeHighlight(kit, parent, size, pos) {
  const m = bx(kit, parent, [size[0] + 0.12, 0.03, size[1] + 0.12], 0xff7a1a, pos, false);
  m.visible = false;
  return m;
}
export function pulse(m, on, t) {
  m.visible = on;
  if (on) m.scale.y = 0.03 + 0.02 * Math.sin(t * 6);
}
