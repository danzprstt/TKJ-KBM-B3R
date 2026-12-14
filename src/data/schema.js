import { KELAS_OPTIONS } from "./seed.js";
import { newId } from "./ids.js";
import { SCENES } from "../lesson3d/meta.js";

// Hanya tautan https yang diterima, supaya berkas impor tidak bisa menyisipkan javascript: dan sejenisnya.
export function cleanSources(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (s) =>
        s &&
        typeof s.title === "string" &&
        typeof s.url === "string" &&
        s.title.trim() !== "" &&
        /^https:\/\/\S+$/i.test(s.url.trim())
    )
    .map((s) => ({ title: s.title.trim(), url: s.url.trim() }));
}

export function cleanScene(value) {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(SCENES, value)
    ? value
    : undefined;
}

// Memvalidasi dan merapikan data mata pelajaran (dari localStorage atau berkas impor).
// Mengembalikan array yang sudah bersih, atau null jika bentuknya tidak valid.
export function parseSubjects(value) {
  if (!Array.isArray(value)) return null;

  const usedIds = new Set();
  const uniqueId = (candidate) => {
    const id =
      typeof candidate === "string" && candidate && !usedIds.has(candidate) ? candidate : newId();
    usedIds.add(id);
    return id;
  };

  const result = [];
  for (const s of value) {
    if (!s || typeof s !== "object") return null;
    if (typeof s.title !== "string" || !s.title.trim()) return null;
    if (typeof s.description !== "string") return null;
    if (!KELAS_OPTIONS.includes(s.kelas)) return null;
    if (!Array.isArray(s.materials)) return null;

    const materials = [];
    for (const m of s.materials) {
      if (!m || typeof m !== "object") return null;
      if (typeof m.title !== "string" || !m.title.trim()) return null;
      const material = {
        id: uniqueId(m.id),
        title: m.title.trim(),
        content: typeof m.content === "string" ? m.content : "",
        sources: cleanSources(m.sources),
      };
      const scene = cleanScene(m.scene);
      if (scene) material.scene = scene;
      materials.push(material);
    }

    result.push({
      id: uniqueId(s.id),
      title: s.title.trim(),
      kelas: s.kelas,
      description: s.description.trim(),
      materials,
    });
  }
  return result;
}
