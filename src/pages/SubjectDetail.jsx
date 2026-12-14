import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Content from "../components/Content.jsx";
import { SCENES } from "../lesson3d/meta.js";
import { useProgress } from "../store/ProgressContext.jsx";
import { useSubjects } from "../store/SubjectsContext.jsx";

const Lesson3D = lazy(() => import("../lesson3d/Lesson3D.jsx"));

export default function SubjectDetail() {
  const { id } = useParams();
  const { getSubject } = useSubjects();
  const { isDone, toggle, doneCount } = useProgress();
  const subject = getSubject(id);
  const [index, setIndex] = useState(0);
  const bodyRef = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    setIndex(0);
    first.current = true;
  }, [id]);

  const count = subject ? subject.materials.length : 0;
  const safeIndex = Math.min(index, Math.max(count - 1, 0));

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    bodyRef.current?.scrollIntoView({ block: "start" });
  }, [safeIndex]);

  if (!subject) {
    return (
      <section className="empty">
        <h1>Mata pelajaran tidak ditemukan</h1>
        <p>Mungkin sudah dihapus atau tautannya keliru.</p>
        <Link to="/mapel" className="btn btn-primary">
          Lihat semua mata pelajaran
        </Link>
      </section>
    );
  }

  const active = subject.materials[safeIndex];
  const done = active ? isDone(subject.id, active.id) : false;
  const scene = active?.scene ? SCENES[active.scene] : null;

  return (
    <section className={`k-${subject.kelas}`}>
      <Link to="/mapel" className="back">
        ← Semua mata pelajaran
      </Link>

      <header className="subject-head">
        <span className="badge">Kelas {subject.kelas}</span>
        <h1>{subject.title}</h1>
        <p className="lead">{subject.description}</p>
        <p className="meta">
          {count} materi, {doneCount(subject)} selesai
        </p>
      </header>

      {count === 0 ? (
        <div className="empty">
          <p>Belum ada materi di mata pelajaran ini.</p>
        </div>
      ) : (
        <div className="reader">
          <nav className="reader-nav" aria-label="Daftar materi">
            {subject.materials.map((m, i) => {
              const d = isDone(subject.id, m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  className={"reader-item" + (i === safeIndex ? " active" : "")}
                  aria-current={i === safeIndex ? "true" : undefined}
                  onClick={() => setIndex(i)}
                >
                  <span className="num">{i + 1}</span>
                  <span className="reader-title">{m.title}</span>
                  <span className={"mark" + (d ? " done" : "")} role="img" aria-label={d ? "Selesai" : "Belum selesai"} />
                </button>
              );
            })}
          </nav>

          <article ref={bodyRef} className="panel reader-body">
            <h2>{active.title}</h2>

            {scene && (
              <Suspense fallback={<div className="lesson3d-loading" role="status" aria-label="Memuat ilustrasi" />}>
                <Lesson3D key={active.id} sceneKey={active.scene} />
              </Suspense>
            )}

            <div className="prose">
              <Content text={active.content} />
            </div>

            {active.sources?.length > 0 && (
              <aside className="sources" aria-label="Sumber">
                <h3>Sumber</h3>
                <ul>
                  {active.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            <div className="reader-actions">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={safeIndex === 0}
                onClick={() => setIndex(safeIndex - 1)}
              >
                Sebelumnya
              </button>
              <button
                type="button"
                className={"btn " + (done ? "btn-secondary" : "btn-kelas")}
                aria-pressed={done}
                onClick={() => toggle(subject.id, active.id)}
              >
                {done ? "Batal tandai selesai" : "Tandai selesai"}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={safeIndex >= count - 1}
                onClick={() => setIndex(safeIndex + 1)}
              >
                Berikutnya
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
