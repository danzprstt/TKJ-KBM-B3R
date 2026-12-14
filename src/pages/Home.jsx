import { Suspense, lazy, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KELAS_OPTIONS } from "../data/seed.js";
import { useSubjects } from "../store/SubjectsContext.jsx";

const NetworkScene = lazy(() => import("../components/NetworkScene.jsx"));

const KELAS_NOTE = {
  X: "Pondasi jaringan",
  XI: "Layanan dan routing",
  XII: "Keamanan dan operasi",
};

export default function Home() {
  const { subjects } = useSubjects();
  const navigate = useNavigate();

  const totalMaterials = useMemo(
    () => subjects.reduce((sum, s) => sum + s.materials.length, 0),
    [subjects]
  );

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Belajar TKJ, selangkah demi selangkah.</h1>
          <p className="lead">
            Dari komponen komputer sampai keamanan jaringan. Sebagian besar materi punya
            ilustrasi 3D yang bisa diputar dan dijalankan per langkah, jadi lebih banyak melihat
            daripada membaca.
          </p>
          <p className="meta">
            {subjects.length} mata pelajaran, {totalMaterials} materi. Gratis dan open source.
          </p>
          <div className="actions">
            <Link to="/mapel" className="btn btn-primary">
              Mulai belajar
            </Link>
            <a
              className="btn btn-secondary"
              href="#jalur"
            >
              Lihat jalur belajar
            </a>
          </div>
        </div>

        <Suspense fallback={<div className="scene" role="status" aria-label="Memuat ilustrasi" />}>
          <NetworkScene subjects={subjects} onOpen={(id) => navigate(`/mapel/${id}`)} />
        </Suspense>
      </section>

      <section className="section" id="jalur" aria-labelledby="jalur-judul">
        <h2 id="jalur-judul">Jalur belajar</h2>
        <p className="lead">Tiga kelas, satu urutan. Mulai dari X, lanjut ke XI dan XII.</p>

        <div className="path">
          {KELAS_OPTIONS.map((k) => {
            const list = subjects.filter((s) => s.kelas === k);
            return (
              <div key={k} className={`path-row k-${k}`}>
                <div className="path-kelas">
                  <span className="numeral">{k}</span>
                  <p>{KELAS_NOTE[k]}</p>
                </div>
                {list.length === 0 ? (
                  <p className="path-empty meta">Belum ada mata pelajaran untuk kelas ini.</p>
                ) : (
                  <ul className="path-list">
                    {list.map((s) => (
                      <li key={s.id}>
                        <Link to={`/mapel/${s.id}`} className="path-link">
                          <strong>{s.title}</strong>
                          <span>{s.materials.length} materi</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
