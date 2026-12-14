import * as THREE from "three";
import { C } from "../kit.js";

export const view = { pos: [0, 4, 15], target: [0, 1.2, 0] };

const X = { cli: -6.5, srv: 6.5 };

const PLAN = [
  null,
  { dir: 1, color: C.blue, text: "ClientHello\nversi TLS, cipher suite,\nkey share" },
  { dir: -1, color: C.orange, text: "ServerHello + Certificate\n+ Finished" },
  null,
  null,
  { dir: 1, color: C.green, text: "HTTP terenkripsi\nGET /" },
];

const ease = (p) => p * p * (3 - 2 * p);

export function create({ kit }) {
  const root = kit.group();
  const cli = kit.device("pc", root);
  cli.position.set(X.cli, 0, 0);
  cli.scale.setScalar(1.3);
  const srv = kit.device("server", root);
  srv.position.set(X.srv, 0, 0);
  srv.scale.setScalar(1.3);
  kit.beam(C.grey, 0.06, root).set(new THREE.Vector3(X.cli + 1, 0.3, 0), new THREE.Vector3(X.srv - 1, 0.3, 0));

  const text = (t, x, y, z, o = {}) => {
    const l = kit.label(t, { height: 0.3, parent: root, ...o });
    l.sprite.position.set(x, y, z);
    return l;
  };
  text("Peramban", X.cli, -0.7, 0.9);
  text("Server\nexample.com", X.srv, -0.9, 0.9);
  const check = text(" ", X.cli, 3, 0, { bg: "rgba(25,169,116,0.95)" });
  check.sprite.visible = false;
  const certTag = text("Sertifikat\nditandatangani CA", X.srv, 3, 0, { bg: "rgba(255,122,26,0.95)", color: "#0f1b2d" });
  certTag.sprite.visible = false;

  // Kunci sesi di kedua ujung
  const keyC = kit.box(0.4, 0.4, 0.4, C.green, root);
  keyC.position.set(X.cli, 2.1, 0);
  const keyS = kit.box(0.4, 0.4, 0.4, C.green, root);
  keyS.position.set(X.srv, 2.3, 0);
  const keyL = text("kunci sesi sama", 0, 3.2, 0, { bg: "rgba(25,169,116,0.95)" });

  const pk = kit.group(root);
  const body = kit.box(0.5, 0.36, 0.36, C.blue, pk);
  const lab = kit.label(" ", { height: 0.26, parent: pk });
  lab.sprite.position.set(0, 1.2, 0);

  let cur = 0;
  let startT = null;

  return {
    setStep(i) {
      cur = i;
      startT = null;
      const P = PLAN[i];
      pk.visible = P !== null;
      if (P) {
        body.material.color.setHex(P.color);
        lab.set(P.text);
      }
      certTag.sprite.visible = i === 2 || i === 3;
      check.sprite.visible = i === 3;
      if (i === 3) check.set("Periksa: nama cocok, CA dipercaya,\nmasa berlaku, tanda tangan sah");
      const keys = i >= 4;
      keyC.visible = keyS.visible = keyL.sprite.visible = keys;
    },
    update(dt, t) {
      const P = PLAN[cur];
      if (!P) return;
      if (startT === null) startT = t;
      const prog = dt > 10 ? 0.5 : Math.min(1, ((t - startT) % 3.6) / 2.6);
      let dir = P.dir;
      if (cur === 5 && !(dt > 10) && ((t - startT) % 7.2) > 3.6) dir = -1;
      const from = dir > 0 ? X.cli : X.srv;
      const to = dir > 0 ? X.srv : X.cli;
      pk.position.set(from + (to - from) * ease(prog), 1.1, 0);
    },
  };
}
