import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Kit } from "./kit.js";
import { SCENES } from "./meta.js";

// Setiap ilustrasi dimuat saat dibutuhkan.
const LOADERS = {
  osi: () => import("./scenes/osi.js"),
  topology: () => import("./scenes/topology.js"),
  packet: () => import("./scenes/packet.js"),
  utp: () => import("./scenes/utp.js"),
  ipv4: () => import("./scenes/ipv4.js"),
  dhcp: () => import("./scenes/dhcp.js"),
  dns: () => import("./scenes/dns.js"),
  firewall: () => import("./scenes/firewall.js"),
  vlan: () => import("./scenes/vlan.js"),
  nat: () => import("./scenes/nat.js"),
  vpn: () => import("./scenes/vpn.js"),
  tls: () => import("./scenes/tls.js"),
  virt: () => import("./scenes/virt.js"),
  routing: () => import("./scenes/routing.js"),
  pc: () => import("./scenes/pc.js"),
  motherboard: () => import("./scenes/motherboard.js"),
  cpu: () => import("./scenes/cpu.js"),
  ram: () => import("./scenes/ram.js"),
  storage: () => import("./scenes/storage.js"),
  psu: () => import("./scenes/psu.js"),
  laptop: () => import("./scenes/laptop.js"),
  pcie: () => import("./scenes/pcie.js"),
  alur: () => import("./scenes/alur.js"),
  post: () => import("./scenes/post.js"),
  tcpip: () => import("./scenes/tcpip.js"),
  devices: () => import("./scenes/devices.js"),
  diagnosa: () => import("./scenes/diagnosa.js"),
  ssh: () => import("./scenes/ssh.js"),
  web: () => import("./scenes/web.js"),
  static: () => import("./scenes/static.js"),
  wan: () => import("./scenes/wan.js"),
  cia: () => import("./scenes/cia.js"),
  hardening: () => import("./scenes/hardening.js"),
  cloud: () => import("./scenes/cloud.js"),
  mikrotik: () => import("./scenes/mikrotik.js"),
  lanwan: () => import("./scenes/lanwan.js"),
  docker: () => import("./scenes/docker.js"),
  trouble: () => import("./scenes/trouble.js"),
};

const BASE_FOV = 40;
const DESIGN_ASPECT = 1.7;

export default function Lesson3D({ sceneKey }) {
  const meta = SCENES[sceneKey];
  const mountRef = useRef(null);
  const apiRef = useRef(null);
  const stepRef = useRef(0);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("loading"); // loading | ready | fallback
  stepRef.current = step;

  useEffect(() => {
    apiRef.current?.setStep(step);
  }, [step]);

  useEffect(() => {
    const mount = mountRef.current;
    const load = LOADERS[sceneKey];
    if (!mount || !load) {
      setStatus("fallback");
      return undefined;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setStatus("fallback");
      return undefined;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dom = renderer.domElement;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(dom);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.1, 100);
    const kit = new Kit(scene);

    const controls = new OrbitControls(camera, dom);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !reduce;
    controls.minAzimuthAngle = -1.1;
    controls.maxAzimuthAngle = 1.1;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = Math.PI * 0.55;
    dom.style.touchAction = "pan-y";
    dom.style.cursor = "grab";

    let disposed = false;
    let running = false;
    let visible = true;
    let frameId = 0;
    let sceneApi = null;
    const clock = new THREE.Clock();

    const render = () => renderer.render(scene, camera);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      dom.style.width = "100%";
      dom.style.height = "100%";
      const aspect = w / h;
      camera.aspect = aspect;
      // Layar sempit: perlebar sudut pandang supaya seluruh adegan tetap terlihat.
      const widen = Math.max(1, DESIGN_ASPECT / aspect);
      camera.fov = THREE.MathUtils.radToDeg(
        2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(BASE_FOV / 2)) * widen)
      );
      camera.updateProjectionMatrix();
      render();
    };

    const tick = () => {
      if (!running) return;
      frameId = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.1);
      if (sceneApi) sceneApi.update(dt, clock.elapsedTime);
      controls.update();
      render();
    };
    const start = () => {
      if (running || reduce || disposed || !sceneApi) return;
      running = true;
      clock.getDelta();
      frameId = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frameId);
    };

    // Reduced motion: tanpa animasi berjalan, gambar dirender ulang saat ada perubahan saja.
    if (reduce) controls.addEventListener("change", render);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersection.observe(mount);

    load()
      .then((mod) => {
        if (disposed) return;
        camera.position.set(...mod.view.pos);
        controls.target.set(...mod.view.target);
        controls.update();
        sceneApi = mod.create({ kit, scene, reduceMotion: reduce });
        apiRef.current = {
          setStep(i) {
            sceneApi.setStep(i);
            if (reduce) {
              sceneApi.update(100, 1.5);
              render();
            }
          },
        };
        apiRef.current.setStep(stepRef.current);
        resize();
        setStatus("ready");
        if (visible) start();
      })
      .catch(() => {
        if (!disposed) setStatus("fallback");
      });

    return () => {
      disposed = true;
      stop();
      apiRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      controls.dispose();
      kit.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (dom.parentNode === mount) mount.removeChild(dom);
    };
  }, [sceneKey]);

  if (!meta) return null;
  const total = meta.steps.length;
  const current = meta.steps[step] ?? meta.steps[0];

  return (
    <figure className="lesson3d">
      <div className="lesson3d-head">
        <h3>{meta.title}</h3>
        <p className="meta">
          Langkah {step + 1} dari {total}
        </p>
      </div>

      <div className="lesson3d-stage" role="img" aria-label={meta.alt}>
        <div ref={mountRef} className="lesson3d-canvas" />
        {status === "loading" && <p className="lesson3d-note">Memuat ilustrasi 3D</p>}
        {status === "fallback" && (
          <p className="lesson3d-note">
            Ilustrasi 3D tidak bisa ditampilkan di perangkat ini. Baca langkah-langkah di bawah.
          </p>
        )}
      </div>
      {status === "ready" && <p className="scene-note">Seret untuk memutar sudut pandang.</p>}

      <div className="lesson3d-caption" aria-live="polite">
        <h4>{current.title}</h4>
        <p>{current.text}</p>
      </div>

      <div className="lesson3d-controls">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          Sebelumnya
        </button>
        <ol className="steps" aria-label="Pilih langkah">
          {meta.steps.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                className={"step-dot" + (i === step ? " active" : "")}
                aria-current={i === step ? "step" : undefined}
                aria-label={`Langkah ${i + 1}: ${s.title}`}
                onClick={() => setStep(i)}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          disabled={step === total - 1}
          onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
        >
          Berikutnya
        </button>
      </div>
    </figure>
  );
}
