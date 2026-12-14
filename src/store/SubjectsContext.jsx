import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { publishedSubjects } from "../data/seed.js";
import { parseSubjects, cleanSources, cleanScene } from "../data/schema.js";
import { newId } from "../data/ids.js";

const STORAGE_KEY = "tkj-belajar:subjects:v1";
const SubjectsContext = createContext(null);

function clonePublished() {
  return parseSubjects(JSON.parse(JSON.stringify(publishedSubjects))) ?? [];
}

// Hanya data hasil edit admin yang pernah disimpan di peramban.
// Pengunjung biasa selalu melihat data terbit terbaru dari situs.
function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return parseSubjects(JSON.parse(raw));
  } catch {
    return null;
  }
}

function normalize(data) {
  return {
    title: String(data.title ?? "").trim(),
    kelas: data.kelas,
    description: String(data.description ?? "").trim(),
    materials: (data.materials ?? []).map((m) => {
      const material = {
        id: m.id || newId(),
        title: String(m.title ?? "").trim(),
        content: String(m.content ?? "").trim(),
        sources: cleanSources(m.sources),
      };
      const scene = cleanScene(m.scene);
      if (scene) material.scene = scene;
      return material;
    }),
  };
}

export function SubjectsProvider({ children }) {
  const [subjects, setSubjects] = useState(() => loadLocal() ?? clonePublished());
  const dirty = useRef(false);

  useEffect(() => {
    if (!dirty.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
    } catch {
      // Penyimpanan penuh atau diblokir: data tetap jalan di memori.
    }
  }, [subjects]);

  const mutate = useCallback((updater) => {
    dirty.current = true;
    setSubjects(updater);
  }, []);

  const addSubject = useCallback(
    (data) => {
      const id = newId();
      mutate((prev) => [...prev, { id, ...normalize(data) }]);
      return id;
    },
    [mutate]
  );

  const updateSubject = useCallback(
    (id, data) => {
      mutate((prev) => prev.map((s) => (s.id === id ? { id, ...normalize(data) } : s)));
    },
    [mutate]
  );

  const deleteSubject = useCallback(
    (id) => {
      mutate((prev) => prev.filter((s) => s.id !== id));
    },
    [mutate]
  );

  // list harus sudah lolos parseSubjects
  const replaceSubjects = useCallback(
    (list) => {
      mutate(() => list);
    },
    [mutate]
  );

  const resetSubjects = useCallback(() => {
    dirty.current = false;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // abaikan
    }
    setSubjects(clonePublished());
  }, []);

  const getSubject = useCallback(
    (id) => subjects.find((s) => s.id === id) ?? null,
    [subjects]
  );

  const value = useMemo(
    () => ({
      subjects,
      addSubject,
      updateSubject,
      deleteSubject,
      replaceSubjects,
      resetSubjects,
      getSubject,
    }),
    [subjects, addSubject, updateSubject, deleteSubject, replaceSubjects, resetSubjects, getSubject]
  );

  return <SubjectsContext.Provider value={value}>{children}</SubjectsContext.Provider>;
}

export function useSubjects() {
  const ctx = useContext(SubjectsContext);
  if (!ctx) throw new Error("useSubjects harus dipakai di dalam SubjectsProvider");
  return ctx;
}
