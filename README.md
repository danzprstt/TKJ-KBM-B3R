# TKJ Belajar

Situs belajar open source untuk siswa SMK jurusan Teknik Komputer dan Jaringan. Dibuat dengan React 18, Vite 5, dan Three.js. Lisensi MIT.

## Fitur

- 6 mata pelajaran, 48 materi (sekitar 21.000 kata) untuk kelas X, XI, dan XII. Setiap materi memuat daftar sumber (tautan https) untuk memeriksa kebenarannya.
- 38 ilustrasi 3D interaktif di 39 materi, tiap ilustrasi dibuat khusus untuk topiknya. Kelas X punya mata pelajaran Komponen dan Perakitan Komputer dengan model 3D PC rakitan, motherboard ATX, CPU, RAM, penyimpanan, PSU, dan laptop. Lainnya: model OSI, topologi, perjalanan paket, kabel UTP T568A/B, subnetting IPv4, DHCP, DNS, firewall, VLAN, NAT/PAT, VPN, jabat tangan TLS, virtualisasi/container, dan routing dinamis. Tiap ilustrasi punya langkah-langkah, bisa diputar dengan seret, dan menghormati pengaturan "kurangi gerakan".
- Sidebar dengan tombol buka/tutup di kiri atas (daftar mata pelajaran per kelas).
- Beranda dengan ilustrasi 3D mata pelajaran yang bisa diklik.
- Penanda selesai per materi (tersimpan di peramban siswa).
- Admin (CRUD): tambah, edit, hapus mata pelajaran; tambah, ubah urutan, dan hapus materi; pilih ilustrasi 3D dan isi sumber per materi; ekspor/impor JSON.
- Desain tanpa gradien. Biru = kelas X, oranye = kelas XI, hijau = kelas XII.

## Menjalankan

```bash
npm install
cp .env.example .env   # ubah VITE_ADMIN_PASSWORD
npm run dev
npm run build          # hasil di dist/, bisa dihosting statis
```

## Format isi materi

````
## Subjudul
- poin
1. langkah bernomor
`kode satu baris`
```
blok perintah
```
````

## Menerbitkan perubahan

Perubahan admin hanya tersimpan di peramban admin. Agar dilihat semua pengunjung: buka Admin, klik Ekspor JSON, ganti `src/data/subjects.json` dengan berkas itu, lalu build dan deploy ulang.

## Menambah ilustrasi 3D

Komponen 3D yang dipakai ulang ada di `src/lesson3d/parts.js`. Tambahkan modul di `src/lesson3d/scenes/`, daftarkan teks langkahnya di `src/lesson3d/meta.js` dan pemuatnya di `Lesson3D.jsx`. Setelah itu ilustrasi muncul di pilihan editor admin.

## Keterbatasan

- Password admin ada di bundel JavaScript sehingga ini hanya penghalang ringan, bukan keamanan sungguhan. Untuk penggunaan serius, tambahkan autentikasi di sisi server.
- Data admin dan progres siswa memakai localStorage.
- Font dimuat dari Google Fonts.
- Model 3D komponen komputer dibuat dengan bentuk yang disederhanakan (ukuran mengikuti standar, detail tidak persis produk tertentu) dan belum pernah dijalankan di peramban saat ditulis.
- Sebagian materi (sintaks Cisco OSPF/MikroTik, aturan nftables dnat, detail STP dan 802.1Q) belum diuji di perangkat nyata; cocokkan dengan dokumentasi vendor sebelum dipakai di praktik.
