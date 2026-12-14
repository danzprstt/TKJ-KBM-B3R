import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// Progres belajar siswa, tersimpan di peramban masing-masing.
const STORAGE_KEY = "tkj-belajar:progress:v1";
const ProgressContext = createContext(null);

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(load);
  const touched = useRef(false);

  useEffect(() => {
    if (!touched.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // abaikan
    }
  }, [progress]);

  const isDone = useCallback(
    (subjectId, materialId) =>
      Array.isArray(progress[subjectId]) && progress[subjectId].includes(materialId),
    [progress]
  );

  const toggle = useCallback((subjectId, materialId) => {
    touched.current = true;
    setProgress((prev) => {
      const current = Array.isArray(prev[subjectId]) ? prev[subjectId] : [];
      const next = current.includes(materialId)
        ? current.filter((id) => id !== materialId)
        : [...current, materialId];
      return { ...prev, [subjectId]: next };
    });
  }, []);

  const doneCount = useCallback(
    (subject) => subject.materials.filter((m) => isDone(subject.id, m.id)).length,
    [isDone]
  );

  const value = useMemo(() => ({ isDone, toggle, doneCount }), [isDone, toggle, doneCount]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress harus dipakai di dalam ProgressProvider");
  return ctx;
}
