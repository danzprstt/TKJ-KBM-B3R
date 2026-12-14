import { C, approach } from "../kit.js";

export const view = { pos: [0, 4, 17.5], target: [0, -0.5, 0] };

// 192.168.1.130 dalam biner
const ADDR = "11000000101010000000000110000010";
const OCTETS = ["192", "168", "1", "130"];
const SIZE = 0.46;
const PITCH = 0.56;
const OCT_GAP = 0.45;
const xOf = (i) => i * PITCH + Math.floor(i / 8) * OCT_GAP;
const X0 = -xOf(31) / 2;
const cx = (i) => X0 + xOf(i);

const STEPS = [
  { prefix: null, info: "192.168.1.130\n32 bit = 4 oktet x 8 bit" },
  { prefix: 16, info: "/16  mask 255.255.0.0\nJaringan 192.168.0.0   Broadcast 192.168.255.255\n65.534 host" },
  { prefix: 24, info: "/24  mask 255.255.255.0\nJaringan 192.168.1.0   Broadcast 192.168.1.255\n254 host" },
  { prefix: 26, info: "/26  mask 255.255.255.192\nJaringan 192.168.1.128   Broadcast 192.168.1.191\n62 host" },
  { prefix: 30, info: "/30  mask 255.255.255.252\nJaringan 192.168.1.128   Broadcast 192.168.1.131\n2 host (.129 dan .130)" },
];

const clamp = (v) => Math.max(-9.4, Math.min(9.4, v));

export function create({ kit }) {
  const root = kit.group();

  const cubes = Array.from(ADDR, (bit, i) => {
    const mesh = kit.box(SIZE, SIZE, SIZE, C.line, root);
    mesh.position.set(cx(i), 0, 0);
    kit.glyph(bit, { size: 0.95, parent: mesh });
    return mesh;
  });

  OCTETS.forEach((text, g) => {
    const label = kit.label(text, { height: 0.34, parent: root });
    label.sprite.position.set((cx(g * 8) + cx(g * 8 + 7)) / 2, -0.95, 0);
  });

  const netChip = kit.label("Jaringan", { height: 0.3, bg: "#2f5bff", parent: root });
  const hostChip = kit.label("Host", { height: 0.3, bg: "#ff7a1a", color: "#0f1b2d", parent: root });
  netChip.sprite.position.y = 1.25;
  hostChip.sprite.position.y = 1.25;

  const info = kit.label(STEPS[0].info, { height: 0.36, parent: root });
  info.sprite.position.set(0, -2.4, 0);

  let prefix = null;

  return {
    setStep(i) {
      prefix = STEPS[i].prefix;
      info.set(STEPS[i].info);
      cubes.forEach((c, k) => {
        c.material.color.setHex(prefix === null ? C.line : k < prefix ? C.blue : C.orange);
      });
      netChip.sprite.visible = prefix !== null;
      hostChip.sprite.visible = prefix !== null;
      if (prefix !== null) {
        netChip.sprite.position.x = clamp((cx(0) + cx(prefix - 1)) / 2);
        hostChip.sprite.position.x = clamp((cx(prefix) + cx(31)) / 2);
      }
    },
    update(dt) {
      cubes.forEach((c, k) => {
        const target = prefix !== null && k >= prefix ? 0.3 : 0;
        c.position.y = approach(c.position.y, target, dt, 8);
      });
    },
  };
}
