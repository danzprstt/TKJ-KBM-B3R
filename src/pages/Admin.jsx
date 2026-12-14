import { useCallback, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import { parseSubjects } from "../data/schema.js";
import { useAuth } from "../store/AuthContext.jsx";
import { useSubjects } from "../store/SubjectsContext.jsx";

export default function Admin() {
  const { subjects, deleteSubject, resetSubjects, replaceSubjects } = useSubjects();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef(null);

  // dialog: null | { type: "delete", subject } | { type: "reset" } | { type: "import", list, fileName }
  const [dialog, setDialog] = useState(null);
  // notice: null | { kind: "ok" | "error", text }
  const [notice, setNotice] = useState(null);

  const closeDialog = useCallback(() => setDialog(null), []);

  const confirm = () => {
    if (!dialog) return;
    if (dialog.type === "delete") {
      deleteSubject(dialog.subject.id);
      setNotice({ kind: "ok", text: `"${dialog.subject.title}" dihapus.` });
    } else if (dialog.type === "reset") {
      resetSubjects();
      setNotice({ kind: "ok", text: "Data dikembalikan ke versi terbit." });
    } else if (dialog.type === "import") {
      replaceSubjects(dialog.list);
      setNotice({ kind: "ok", text: `${dialog.list.length} mata pelajaran diimpor.` });
    }
    setDialog(null);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(subjects, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "subjects.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setNotice({ kind: "ok", text: "Berkas subjects.json diunduh." });
  };

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // supaya berkas yang sama bisa dipilih lagi
    if (!file) return;
    try {
      const list = parseSubjects(JSON.parse(await file.text()));
      if (!list) throw new Error("format tidak valid");
      setNotice(null);
      setDialog({ type: "import", list, fileName: file.name });
    } catch {
      setNotice({
        kind: "error",
        text: "Berkas tidak bisa dibaca. Pilih berkas JSON hasil ekspor dari halaman ini.",
      });
    }
  };

  const onLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  let dlg = { open: false, title: "", message: "", confirmLabel: "" };
  if (dialog?.type === "delete") {
    dlg = {
      open: true,
      title: "Hapus mata pelajaran?",
      message: `"${dialog.subject.title}" beserta seluruh materinya akan dihapus.`,
      confirmLabel: "Ya, hapus",
    };
  } else if (dialog?.type === "reset") {
    dlg = {
      open: true,
      title: "Kembalikan ke versi terbit?",
      message:
        "Perubahan di peramban ini akan dihapus dan data kembali seperti isi subjects.json pada versi situs ini.",
      confirmLabel: "Ya, kembalikan",
    };
  } else if (dialog?.type === "import") {
    dlg = {
      open: true,
      title: "Ganti semua data?",
      message: `Seluruh mata pelajaran saat ini akan diganti dengan ${dialog.list.length} mata pelajaran dari ${dialog.fileName}.`,
      confirmLabel: "Ya, ganti",
    };
  }

  return (
    <section>
      <div className="page-head">
        <h1>Kelola mata pelajaran</h1>
        <div className="row-actions">
          <Link to="/admin/baru" className="btn btn-primary">
            Tambah mata pelajaran
          </Link>
          <button type="button" className="btn btn-secondary" onClick={onLogout}>
            Keluar
          </button>
        </div>
      </div>

      <p className="hint">
        Perubahan tersimpan di peramban ini saja. Untuk menerbitkannya ke semua pengunjung,
        ekspor JSON, ganti berkas <code>src/data/subjects.json</code> di repositori, lalu
        deploy ulang.
      </p>

      <div className="row-actions tools">
        <button type="button" className="btn btn-secondary btn-sm" onClick={exportJson}>
          Ekspor JSON
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => fileRef.current?.click()}
        >
          Impor JSON
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => setDialog({ type: "reset" })}
        >
          Kembalikan ke versi terbit
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={onFile}
        />
      </div>

      {notice && (
        <p
          className={"notice" + (notice.kind === "error" ? " notice-error" : "")}
          role={notice.kind === "error" ? "alert" : "status"}
        >
          {notice.text}
        </p>
      )}

      {subjects.length === 0 ? (
        <div className="empty">
          <p>Belum ada mata pelajaran. Tambahkan yang pertama.</p>
          <Link to="/admin/baru" className="btn btn-primary">
            Tambah mata pelajaran
          </Link>
        </div>
      ) : (
        <ul className="admin-list">
          {subjects.map((s) => (
            <li key={s.id} className="admin-item">
              <div>
                <span className="badge">Kelas {s.kelas}</span>
                <h2>{s.title}</h2>
                <p>{s.materials.length} materi</p>
              </div>
              <div className="row-actions">
                <Link to={`/mapel/${s.id}`} className="btn btn-secondary btn-sm">
                  Lihat
                </Link>
                <Link to={`/admin/${s.id}/edit`} className="btn btn-secondary btn-sm">
                  Edit
                </Link>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => setDialog({ type: "delete", subject: s })}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={dlg.open}
        title={dlg.title}
        message={dlg.message}
        confirmLabel={dlg.confirmLabel}
        onConfirm={confirm}
        onCancel={closeDialog}
      />
    </section>
  );
}
