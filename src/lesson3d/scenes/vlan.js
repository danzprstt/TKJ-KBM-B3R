import * as THREE from "three";
import { C, along } from "../kit.js";

export const view = { pos: [0, 6, 15], target: [0, 0.3, 0] };

const PCX = [-6, -3.6, -1.2, 1.2, 3.6, 6];
const PC_Z = 4;
const VLAN_OF = [10, 10, 10, 20, 20, 20];
const COL = { 10: C.blue, 20: C.orange };
const SW = [0, 0, 0];
const RT = [0, 0, -4.5];
const pcTop = (i) => [PCX[i], 0.9, PC_Z];

export function create({ kit }) {
  const root = kit.group();

  kit.device("switch", root).scale.setScalar(1.8);
  const router = kit.device("router", root);
  router.position.set(...RT);
  router.scale.setScalar(1.3);

  const screens = [];
  PCX.forEach((x, i) => {
    const pc = kit.device("pc", root);
    pc.position.set(x, 0, PC_Z);
    screens.push(pc.children[0]);
    kit.beam(C.grey, 0.06, root).set(new THREE.Vector3(...SW).setY(0.3), new THREE.Vector3(x, 0.3, PC_Z));
  });
  const trunk = kit.beam(C.grey, 0.12, root);
  trunk.set(new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(...RT).setY(0.3));

  const text = (t, x, y, z, o = {}) => {
    const l = kit.label(t, { height: 0.3, parent: root, ...o });
    l.sprite.position.set(x, y, z);
    return l;
  };
  text("Switch", 0, 1.3, 0.3);
  text("Router", 0, 1.9, RT[2]);
  const tag = PCX.map((x, i) => text("VLAN ?", x, 1.75, PC_Z, { bg: "rgba(28,43,68,0.94)" }));
  const trunkTag = text("Trunk 802.1Q", 1.9, 0.9, -2.2);
  const note = text(" ", 0, 3.4, 0);

  const pulses = [0, 1, 2, 3, 4, 5].map(() => kit.box(0.34, 0.34, 0.34, C.paper, root));
  const tmp = new THREE.Vector3();
  let cur = 0;

  const NOTES = [
    "Satu jaringan: semua PC satu domain broadcast",
    "VLAN 10 (biru) dan VLAN 20 (oranye)",
    "Broadcast dari PC 1 hanya sampai ke VLAN 10",
    "Antar-VLAN harus lewat router",
  ];

  return {
    setStep(i) {
      cur = i;
      note.set(NOTES[i]);
      PCX.forEach((_, k) => {
        screens[k].material.color.setHex(i === 0 ? C.blue : COL[VLAN_OF[k]]);
        tag[k].set(i === 0 ? "VLAN 1" : `VLAN ${VLAN_OF[k]}`);
      });
      trunk.mesh.visible = i === 3;
      trunkTag.sprite.visible = i === 3;
      router.visible = i === 3;
    },
    update(dt, t) {
      const p = dt > 10 ? 0.7 : (t * 0.28) % 1;
      pulses.forEach((m) => (m.visible = false));
      if (cur === 1) return;
      if (cur === 3) {
        const m = pulses[0];
        m.visible = true;
        m.material.color.setHex(C.blue);
        along([pcTop(0), [PCX[0], 0.5, 0.6], [0, 0.5, 0], RT, [0, 0.5, 0], pcTop(4)].map((a) => a), p, tmp);
        m.position.copy(tmp);
        if (p > 0.55) m.material.color.setHex(C.orange);
        return;
      }
      const targets = PCX.map((_, k) => k).filter(
        (k) => k !== 0 && (cur === 0 || VLAN_OF[k] === VLAN_OF[0])
      );
      pulses.forEach((m, n) => {
        const k = targets[n];
        if (k === undefined) return;
        m.visible = true;
        m.material.color.setHex(cur === 0 ? C.paper : C.blue);
        // Dari PC 1 ke switch lalu ke tujuan
        along([pcTop(0), [0, 0.5, 0], pcTop(k)], p, tmp);
        m.position.copy(tmp);
        m.scale.setScalar(p > 0.97 ? 0.001 : 0.34);
      });
    },
  };
}
