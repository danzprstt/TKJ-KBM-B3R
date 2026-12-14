import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const KELAS_COLOR = { X: 0x2f5bff, XI: 0xff7a1a, XII: 0x19a974 };
const INK = 0x0f1b2d;
const PAPER = 0xeef2f6;
const LINE = 0x3b4d6b;

function outlinedBox(w, h, d, color, edge, own) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshBasicMaterial({ color });
  const mesh = new THREE.Mesh(geo, mat);
  const eg = new THREE.EdgesGeometry(geo);
  const em = new THREE.LineBasicMaterial({ color: edge });
  mesh.add(new THREE.LineSegments(eg, em));
  own.push(geo, mat, eg, em);
  return mesh;
}

// Panel ink dengan simpul mata pelajaran. Klik simpul untuk membuka mata pelajarannya.
export default function NetworkScene({ subjects, onOpen }) {
  const mountRef = useRef(null);
  const tipRef = useRef(null);
  const openRef = useRef(onOpen);
  openRef.current = onOpen;
  const [failed, setFailed] = useState(false);

  // Ringkasan stabil supaya adegan hanya dibangun ulang saat daftar benar-benar berubah.
  const key = subjects.map((s) => `${s.id}:${s.kelas}:${s.title}`).join("|");

  useEffect(() => {
    const mount = mountRef.current;
    const tip = tipRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      setFailed(true);
      return undefined;
    }
    setFailed(false);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(INK, 1);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    const world = new THREE.Group();
    scene.add(world);

    const own = [];

    // Pusat: rak jaringan sederhana
    const hub = outlinedBox(1.5, 1.1, 1.5, PAPER, INK, own);
    world.add(hub);
    for (let i = 0; i < 3; i += 1) {
      const slot = outlinedBox(1.1, 0.14, 0.04, LINE, INK, own);
      slot.position.set(0, 0.28 - i * 0.28, 0.77);
      hub.add(slot);
    }

    const nodes = [];
    const list = subjects.slice(0, 12);
    const n = list.length;
    const radius = n <= 1 ? 0 : 3.2;
    list.forEach((s, i) => {
      const angle = (i / Math.max(n, 1)) * Math.PI * 2 + Math.PI / 6;
      const color = KELAS_COLOR[s.kelas] ?? PAPER;
      const group = new THREE.Group();
      group.position.set(Math.cos(angle) * radius, ((i % 3) - 1) * 0.55, Math.sin(angle) * radius);

      const box = outlinedBox(1, 1, 1, color, INK, own);
      box.userData.subject = s;
      group.add(box);

      const len = group.position.length();
      const beamGeo = new THREE.BoxGeometry(0.07, 0.07, len);
      const beamMat = new THREE.MeshBasicMaterial({ color: LINE });
      own.push(beamGeo, beamMat);
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.copy(group.position).multiplyScalar(0.5);
      beam.lookAt(0, 0, 0);
      world.add(beam);

      world.add(group);
      nodes.push({ group, box, beam, base: group.position.y, shown: reduce ? 1 : 0, delay: i * 0.18 });
      if (reduce) {
        group.scale.setScalar(1);
      } else {
        group.scale.setScalar(0.001);
        beam.visible = false;
      }
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hovered = null;
    let pointerInside = false;

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      // Layar sempit: jauhkan kamera supaya semua simpul tetap terlihat.
      const dist = camera.aspect < 1 ? 15 : 11.5;
      camera.position.set(0, dist * 0.42, dist);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const pick = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(nodes.map((nd) => nd.box), false)[0];
      return hit ? nodes.find((nd) => nd.box === hit.object) : null;
    };

    const setHover = (nd, e) => {
      hovered = nd;
      renderer.domElement.style.cursor = nd ? "pointer" : "default";
      if (!tip) return;
      if (nd && e) {
        const rect = mount.getBoundingClientRect();
        tip.textContent = `Kelas ${nd.box.userData.subject.kelas}: ${nd.box.userData.subject.title}`;
        tip.style.left = `${e.clientX - rect.left}px`;
        tip.style.top = `${e.clientY - rect.top}px`;
        tip.hidden = false;
      } else {
        tip.hidden = true;
      }
    };

    const onMove = (e) => {
      pointerInside = true;
      setHover(pick(e), e);
    };
    const onLeave = () => {
      pointerInside = false;
      setHover(null);
    };
    const onClick = (e) => {
      const nd = pick(e);
      if (nd) openRef.current?.(nd.box.userData.subject.id);
    };
    const el = renderer.domElement;
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("click", onClick);

    let raf = 0;
    let last = performance.now();
    let t = 0;
    let visible = true;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;

      nodes.forEach((nd) => {
        if (nd.shown < 1 && t >= nd.delay) {
          nd.shown = Math.min(1, nd.shown + dt * 2.5);
          const k = 1 - Math.pow(1 - nd.shown, 3);
          nd.group.scale.setScalar(Math.max(k, 0.001));
          nd.beam.visible = true;
        }
        const target = nd === hovered ? 1.15 : 1;
        nd.box.scale.x += (target - nd.box.scale.x) * Math.min(1, dt * 12);
        nd.box.scale.y = nd.box.scale.z = nd.box.scale.x;
        nd.group.position.y = nd.base + Math.sin(t * 1.2 + nd.delay * 9) * 0.08;
      });

      if (!hovered && !pointerInside) world.rotation.y += dt * 0.18;
      renderer.render(scene, camera);
    };

    let io;
    if (reduce) {
      // Tanpa animasi: gambar sekali dan setiap ukuran berubah.
      renderer.render(scene, camera);
      const ro2 = new ResizeObserver(() => renderer.render(scene, camera));
      ro2.observe(mount);
      io = { disconnect: () => ro2.disconnect() };
      el.addEventListener("pointermove", () => renderer.render(scene, camera));
    } else {
      io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
        },
        { threshold: 0 }
      );
      io.observe(mount);
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("click", onClick);
      own.forEach((o) => o.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      if (el.parentNode === mount) mount.removeChild(el);
      if (tip) tip.hidden = true;
    };
  }, [key]);

  return (
    <div className="scene-wrap">
      <div
        className="scene"
        ref={mountRef}
        role="img"
        aria-label="Ilustrasi 3D: rak jaringan di tengah dengan simpul mata pelajaran. Biru kelas X, oranye kelas XI, hijau kelas XII."
      >
        {failed && <p className="lesson3d-note">Peramban ini tidak mendukung WebGL. Daftar mata pelajaran ada di bawah.</p>}
      </div>
      <div className="scene-tip" ref={tipRef} hidden />
      <ul className="scene-legend">
        <li className="k-X"><span className="dot" /> Kelas X</li>
        <li className="k-XI"><span className="dot" /> Kelas XI</li>
        <li className="k-XII"><span className="dot" /> Kelas XII</li>
      </ul>
      <p className="scene-note">Klik sebuah simpul untuk membuka mata pelajarannya.</p>
    </div>
  );
}
