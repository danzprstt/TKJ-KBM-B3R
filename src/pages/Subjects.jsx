import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { KELAS_OPTIONS } from "../data/seed.js";
import { useProgress } from "../store/ProgressContext.jsx";
import { useSubjects } from "../store/SubjectsContext.jsx";

export default function Subjects() {
  const { subjects } = useSubjects();
  const { doneCount } = useProgress();
  const [kelas, setKelas] = useState("Semua");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subjects.filter(
      (s) =>
        (kelas === "Semua" || s.kelas === kelas) &&
        (q === "" ||
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.materials.some((m) => m.title.toLowerCase().includes(q)))
    );
  }, [subjects, kelas, query]);

  const reset = () => {
    setKelas("Semua");
    setQuery("");
  };

  return (
    <section>
      <h1>Mata pelajaran</h1>
      <p className="lead">Pilih kelas atau cari topik, lalu mulai membaca.</p>

      <div className="toolbar">
        <div className="field grow">
          <label htmlFor="cari">Cari mata pelajaran atau materi</label>
          <input
            id="cari"
            type="search"
            value={query}
            placeholder="Contoh: subnetting"
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div role="group" aria-label="Filter kelas" className="chips">
          {["Semua", ...KELAS_OPTIONS].map((k) => (
            <button
              key={k}
              type="button"
              className={"chip" + (k !== "Semua" ? " k-" + k : "") + (kelas === k ? " active" : "")}
              aria-pressed={kelas === k}
              onClick={() => setKelas(k)}
            >
              {k === "Semua" ? "Semua" : "Kelas " + k}
            </button>
          ))}
        </div>
      </div>

      <p className="meta" role="status">
        {shown.length} dari {subjects.length} mata pelajaran
      </p>

      {shown.length === 0 ? (
        <div className="empty">
          <p>
            {subjects.length === 0
              ? "Belum ada mata pelajaran."
              : "Tidak ada mata pelajaran yang cocok."}
          </p>
          {subjects.length > 0 && (
            <button type="button" className="btn btn-secondary" onClick={reset}>
              Hapus filter
            </button>
          )}
        </div>
      ) : (
        <ul className="rows">
          {shown.map((s) => (
            <li key={s.id}>
              <Link to={`/mapel/${s.id}`} className={`row k-${s.kelas}`}>
                <span className="row-kelas" aria-label={`Kelas ${s.kelas}`}>
                  {s.kelas}
                </span>
                <span className="row-main">
                  <strong>{s.title}</strong>
                  <span>{s.description}</span>
                </span>
                <span className="row-meta">
                  <span>{s.materials.length} materi</span>
                  <span>
                    {doneCount(s)} selesai
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
