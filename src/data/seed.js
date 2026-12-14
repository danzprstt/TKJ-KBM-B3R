import published from "./subjects.json";

export const KELAS_OPTIONS = ["X", "XI", "XII"];

// Data yang diterbitkan bersama situs ini. Untuk mengubahnya untuk semua
// pengunjung: ekspor dari halaman Admin, ganti isi subjects.json, lalu deploy.
export const publishedSubjects = published;
