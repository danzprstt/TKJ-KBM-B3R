import { Suspense, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { KELAS_OPTIONS } from "../data/seed.js";
import { useSubjects } from "../store/SubjectsContext.jsx";

const linkClass = ({ isActive }) => "side-link" + (isActive ? " active" : "");
const WIDE = "(min-width: 960px)";

const isWide = () => typeof window !== "undefined" && window.matchMedia(WIDE).matches;

export default function Layout() {
  const [open, setOpen] = useState(isWide);
  const { pathname } = useLocation();
  const { subjects } = useSubjects();

  // Di layar sempit sidebar menutup sendiri setelah pindah halaman.
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!isWide()) setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open || isWide()) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={"app" + (open ? " sidebar-open" : "")}>
      <a href="#konten" className="skip-link">
        Lewati ke konten
      </a>
      <header className="site-header">
        <div className="header-inner">
          <button
            type="button"
            className="btn btn-secondary sidebar-toggle"
            aria-expanded={open}
            aria-controls="sidebar"
            aria-label={open ? "Tutup sidebar" : "Buka sidebar"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
          <Link to="/" className="brand" aria-label="TKJ Belajar, ke beranda">
            <span className="brand-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="brand-name">TKJ Belajar</span>
          </Link>
        </div>
      </header>

      <div className="shell">
        <button
          type="button"
          className="backdrop"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
        <aside id="sidebar" className="sidebar" aria-label="Sidebar">
          <nav aria-label="Navigasi utama">
            <NavLink to="/" end className={linkClass}>
              Beranda
            </NavLink>
            <NavLink to="/mapel" end className={linkClass}>
              Semua mata pelajaran
            </NavLink>
            <NavLink to="/admin" className={linkClass}>
              Admin
            </NavLink>
          </nav>

          {KELAS_OPTIONS.map((k) => {
            const list = subjects.filter((s) => s.kelas === k);
            if (list.length === 0) return null;
            return (
              <nav key={k} className={`side-group k-${k}`} aria-label={`Kelas ${k}`}>
                <h2 className="side-heading">
                  <span className="dot" aria-hidden="true" /> Kelas {k}
                </h2>
                {list.map((s) => (
                  <NavLink key={s.id} to={`/mapel/${s.id}`} className={linkClass}>
                    {s.title}
                  </NavLink>
                ))}
              </nav>
            );
          })}
        </aside>

        <div className="content">
          <main id="konten" tabIndex={-1} className="container main">
            <Suspense fallback={<p className="loading" role="status">Memuat halaman</p>}>
              <Outlet />
            </Suspense>
          </main>

          <footer className="site-footer">
            <div className="container">
              <p>
                TKJ Belajar adalah proyek open source berlisensi MIT untuk siswa SMK jurusan
                Teknik Komputer dan Jaringan.
              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
