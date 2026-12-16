// Jalankan dari folder proyek: node apply-pcie-patch.mjs
// Mengganti blok "pcie" di src/lesson3d/meta.js menjadi 7 langkah.
import fs from "fs";
const f = "src/lesson3d/meta.js";
const src = fs.readFileSync(f, "utf8");
const a = src.indexOf("  pcie: {");
if (a < 0) throw new Error("blok pcie tidak ditemukan di " + f);
const b = src.indexOf("\n  },\n", a);
if (b < 0) throw new Error("akhir blok pcie tidak ditemukan");
const block = "  pcie: {\n    title: \"Slot PCIe, lane, dan kartu yang dipasang\",\n    alt: \"Ilustrasi 3D slot PCIe x1, x4, x8, x16 dengan kartu yang sesuai: Wi-Fi, adaptor SSD NVMe, kartu jaringan 10 GbE, dan kartu grafis, lalu grafik kecepatan dan konektor daya\",\n    steps: [\n      { title: \"Ukuran slot\", text: \"Slot PCIe berukuran x1, x4, x8, dan x16. Angkanya jumlah lane: makin panjang slot, makin banyak lane dan makin cepat.\" },\n      { title: \"Slot x1\", text: \"Slot terpendek, untuk kartu kecil seperti Wi-Fi, kartu suara, atau USB tambahan.\" },\n      { title: \"Slot x4\", text: \"Dipakai adaptor SSD NVMe dan kartu capture.\" },\n      { title: \"Slot x8\", text: \"Dipakai kartu jaringan 10 GbE dan kartu RAID atau HBA.\" },\n      { title: \"Slot x16\", text: \"Dipakai kartu grafis. Kartu ini yang terpanjang, tebal, dan berkipas. Kartu pendek boleh dipasang di slot lebih panjang, dan generasi PCIe saling kompatibel.\" },\n      { title: \"Kecepatan x16\", text: \"Per arah, sekitar 15,8 GB/s (PCIe 3.0), 31,5 GB/s (4.0), dan 63 GB/s (5.0).\" },\n      { title: \"Daya\", text: \"Slot x16 menyuplai sampai 75 W. Kartu yang lebih haus daya memakai kabel PCIe 6-pin (75 W) atau 8-pin (150 W) dari PSU.\" },\n    ],\n  },\n";
fs.writeFileSync(f, src.slice(0, a) + block + src.slice(b + 6));
console.log("meta.js diperbarui: pcie sekarang 7 langkah");
