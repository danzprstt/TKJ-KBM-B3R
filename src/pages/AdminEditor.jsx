import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { newId } from "../data/ids.js";
import { KELAS_OPTIONS } from "../data/seed.js";
import { SCENE_OPTIONS } from "../lesson3d/meta.js";
import { useSubjects } from "../store/SubjectsContext.jsx";

const HTTPS = /^https:\/\/\S+$/i;

const blankMaterial = () => ({ id: newId(), title: "", content: "", scene: "", sources: [] });
const blankSource = () => ({ key: newId(), title: "", url: "" });

function toForm(subject) {
  if (!subject) {
    return { title: "", kelas: KELAS_OPTIONS[0], description: "", materials: [] };
  }
  return {
    title: subject.title,
    kelas: subject.kelas,
    description: subject.description,
    materials: subject.materials.map((m) => ({
      id: m.id,
      title: m.title,
      content: m.content,
      scene: m.scene ?? "",
      sources: (m.sources ?? []).map((s) => ({ key: newId(), ...s })),
    })),
  };
}

function isEmptySource(s) {
  return s.title.trim() === "" && s.url.trim() === "";
}

function validate(form) {
  const errors = {};
  if (!form.title.trim()) errors.title = "Judul wajib diisi.";
  form.materials.forEach((m, i) => {
    const e = {};
    if (!m.title.trim()) e.title = "Judul materi wajib diisi.";
    if (!m.content.trim()) e.content = "Isi materi wajib diisi.";
    const srcErr = {};
    m.sources.forEach((s, j) => {
      if (isEmptySource(s)) return;
      if (!s.title.trim()) srcErr[j] = "Isi judul sumber.";
      else if (!HTTPS.test(s.url.trim())) srcErr[j] = "Tautan harus diawali https://";
    });
    if (Object.keys(srcErr).length) e.sources = srcErr;
    if (Object.keys(e).length) errors[i] = e;
  });
  return errors;
}

export default function AdminEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getSubject, addSubject, updateSubject } = useSubjects();
  const existing = id ? getSubject(id) : null;

  const [form, setForm] = useState(() => toForm(existing));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (id && !existing) {
    return (
      <section className="empty">
        <h1>Mata pelajaran tidak ditemukan</h1>
        <Link to="/admin" className="btn btn-primary">
          Kembali ke admin
        </Link>
      </section>
    );
  }

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const setMaterial = (i, patch) =>
    setForm((f) => ({
      ...f,
      materials: f.materials.map((m, idx) => (idx === i ? { ...m, ...patch } : m)),
    }));
  const move = (i, dir) =>
    setForm((f) => {
      const j = i + dir;
      if (j < 0 || j >= f.materials.length) return f;
      const list = [...f.materials];
      [list[i], list[j]] = [list[j], list[i]];
      return { ...f, materials: list };
    });
  const removeMaterial = (i) =>
    setForm((f) => ({ ...f, materials: f.materials.filter((_, idx) => idx !== i) }));
  const setSource = (i, j, patch) =>
    setMaterial(i, {
      sources: form.materials[i].sources.map((s, idx) => (idx === j ? { ...s, ...patch } : s)),
    });
  const addSource = (i) => setMaterial(i, { sources: [...form.materials[i].sources, blankSource()] });
  const removeSource = (i, j) =>
    setMaterial(i, { sources: form.materials[i].sources.filter((_, idx) => idx !== j) });

  // Setelah percobaan simpan pertama, galat diperbarui langsung saat mengetik.
  const revalidate = (next) => {
    if (submitted) setErrors(validate(next));
  };
  const update = (nextForm) => {
    setForm(nextForm);
    revalidate(nextForm);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => document.querySelector("[aria-invalid='true']")?.focus());
      return;
    }
    const data = {
      title: form.title,
      kelas: form.kelas,
      description: form.description,
      materials: form.materials.map((m) => ({
        id: m.id,
        title: m.title,
        content: m.content,
        scene: m.scene || undefined,
        sources: m.sources
          .filter((s) => !isEmptySource(s))
          .map((s) => ({ title: s.title.trim(), url: s.url.trim() })),
      })),
    };
    if (existing) updateSubject(existing.id, data);
    else addSubject(data);
    navigate("/admin");
  };

  const titleErr = errors.title;

  return (
    <section>
      <Link to="/admin" className="back">
        ← Kembali ke admin
      </Link>
      <h1>{existing ? "Edit mata pelajaran" : "Tambah mata pelajaran"}</h1>

      <form className="form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="judul">Judul</label>
          <input
            id="judul"
            value={form.title}
            className={titleErr ? "invalid" : ""}
            aria-invalid={titleErr ? "true" : "false"}
            aria-describedby={titleErr ? "judul-err" : undefined}
            onChange={(e) => update({ ...form, title: e.target.value })}
          />
          {titleErr && (
            <p id="judul-err" className="error" role="alert">
              {titleErr}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="kelas">Kelas</label>
          <select id="kelas" value={form.kelas} onChange={(e) => set({ kelas: e.target.value })}>
            {KELAS_OPTIONS.map((k) => (
              <option key={k} value={k}>
                Kelas {k}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="deskripsi">Deskripsi singkat</label>
          <textarea
            id="deskripsi"
            rows={3}
            value={form.description}
            onChange={(e) => set({ description: e.target.value })}
          />
        </div>

        <h2>Materi</h2>
        <p className="hint">
          Format isi: <code>## Subjudul</code>, <code>- poin</code>, <code>1. langkah</code>,{" "}
          <code>`kode`</code>, dan blok perintah dengan tiga tanda petik balik.
        </p>

        {form.materials.length === 0 && <p className="meta">Belum ada materi.</p>}

        {form.materials.map((m, i) => {
          const e = errors[i] ?? {};
          const n = i + 1;
          return (
            <fieldset key={m.id} className="material-box fieldset">
              <div className="material-head">
                <legend>Materi {n}</legend>
                <div className="row-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={i === 0}
                    aria-label={`Naikkan materi ${n}`}
                    onClick={() => move(i, -1)}
                  >
                    Naik
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={i === form.materials.length - 1}
                    aria-label={`Turunkan materi ${n}`}
                    onClick={() => move(i, 1)}
                  >
                    Turun
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    aria-label={`Hapus materi ${n}`}
                    onClick={() => update({ ...form, materials: form.materials.filter((_, idx) => idx !== i) })}
                  >
                    Hapus
                  </button>
                </div>
              </div>

              <div className="field">
                <label htmlFor={`mt-${m.id}`}>Judul materi</label>
                <input
                  id={`mt-${m.id}`}
                  value={m.title}
                  className={e.title ? "invalid" : ""}
                  aria-invalid={e.title ? "true" : "false"}
                  aria-describedby={e.title ? `mt-err-${m.id}` : undefined}
                  onChange={(ev) =>
                    update({
                      ...form,
                      materials: form.materials.map((x, idx) =>
                        idx === i ? { ...x, title: ev.target.value } : x
                      ),
                    })
                  }
                />
                {e.title && (
                  <p id={`mt-err-${m.id}`} className="error" role="alert">
                    {e.title}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor={`mc-${m.id}`}>Isi materi</label>
                <textarea
                  id={`mc-${m.id}`}
                  rows={10}
                  value={m.content}
                  className={e.content ? "invalid" : ""}
                  aria-invalid={e.content ? "true" : "false"}
                  aria-describedby={e.content ? `mc-err-${m.id}` : undefined}
                  onChange={(ev) =>
                    update({
                      ...form,
                      materials: form.materials.map((x, idx) =>
                        idx === i ? { ...x, content: ev.target.value } : x
                      ),
                    })
                  }
                />
                {e.content && (
                  <p id={`mc-err-${m.id}`} className="error" role="alert">
                    {e.content}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor={`ms-${m.id}`}>Ilustrasi 3D</label>
                <select
                  id={`ms-${m.id}`}
                  value={m.scene}
                  onChange={(ev) => setMaterial(i, { scene: ev.target.value })}
                >
                  <option value="">Tanpa ilustrasi</option>
                  {SCENE_OPTIONS.map((o) => (
                    <option key={o.key} value={o.key}>
                      {o.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="fieldset">
                <p className="hint" id={`src-h-${m.id}`}>
                  Sumber (opsional). Tautan harus https. Baris kosong diabaikan.
                </p>
                {m.sources.map((s, j) => {
                  const se = e.sources?.[j];
                  return (
                    <div key={s.key} className="source-row">
                      <input
                        aria-label={`Judul sumber ${j + 1} materi ${n}`}
                        placeholder="Judul sumber"
                        value={s.title}
                        className={se ? "invalid" : ""}
                        aria-invalid={se ? "true" : "false"}
                        onChange={(ev) => {
                          const next = {
                            ...form,
                            materials: form.materials.map((x, idx) =>
                              idx === i
                                ? {
                                    ...x,
                                    sources: x.sources.map((y, k) =>
                                      k === j ? { ...y, title: ev.target.value } : y
                                    ),
                                  }
                                : x
                            ),
                          };
                          update(next);
                        }}
                      />
                      <input
                        aria-label={`Tautan sumber ${j + 1} materi ${n}`}
                        placeholder="https://..."
                        inputMode="url"
                        value={s.url}
                        className={se ? "invalid" : ""}
                        aria-invalid={se ? "true" : "false"}
                        onChange={(ev) => {
                          const next = {
                            ...form,
                            materials: form.materials.map((x, idx) =>
                              idx === i
                                ? {
                                    ...x,
                                    sources: x.sources.map((y, k) =>
                                      k === j ? { ...y, url: ev.target.value } : y
                                    ),
                                  }
                                : x
                            ),
                          };
                          update(next);
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        aria-label={`Hapus sumber ${j + 1} materi ${n}`}
                        onClick={() => removeSource(i, j)}
                      >
                        Hapus
                      </button>
                      {se && (
                        <p className="error" role="alert">
                          {se}
                        </p>
                      )}
                    </div>
                  );
                })}
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => addSource(i)}>
                  Tambah sumber
                </button>
              </div>
            </fieldset>
          );
        })}

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => update({ ...form, materials: [...form.materials, blankMaterial()] })}
        >
          Tambah materi
        </button>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Simpan
          </button>
          <Link to="/admin" className="btn btn-secondary">
            Batal
          </Link>
        </div>
      </form>
    </section>
  );
}
