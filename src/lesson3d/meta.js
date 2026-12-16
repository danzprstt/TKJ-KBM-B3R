// Teks langkah untuk tiap ilustrasi 3D. Tidak mengimpor three.js, jadi aman dimuat di bundel utama
// (dipakai juga oleh form admin dan validasi data).
export const SCENES = {
  osi: {
    title: "Tujuh lapisan model OSI",
    alt: "Ilustrasi 3D tujuh lapisan model OSI beserta bentuk data di tiap lapisan",
    steps: [
      {
        title: "Tujuh lapisan",
        text: "Model OSI membagi komunikasi jaringan menjadi tujuh lapisan. Data dikirim dari lapisan 7 turun ke lapisan 1, lalu naik kembali di sisi penerima.",
      },
      {
        title: "Lapisan 7: Application",
        text: "Aplikasi seperti peramban dan email meminta layanan jaringan di sini. Unit datanya disebut data.",
      },
      {
        title: "Lapisan 6: Presentation",
        text: "Mengatur bentuk data: penyandian karakter, kompresi, dan enkripsi. Unit datanya masih data.",
      },
      {
        title: "Lapisan 5: Session",
        text: "Membuka, mengelola, dan menutup sesi komunikasi antar aplikasi. Unit datanya masih data.",
      },
      {
        title: "Lapisan 4: Transport",
        text: "Data dipecah menjadi segmen (TCP) atau datagram (UDP) dan diberi header berisi nomor port. TCP menjaga keandalan, UDP lebih ringan.",
      },
      {
        title: "Lapisan 3: Network",
        text: "Ditambahkan header IP berisi alamat IP asal dan tujuan. Unit datanya disebut paket. Router bekerja di lapisan ini.",
      },
      {
        title: "Lapisan 2: Data Link",
        text: "Paket dibungkus menjadi frame, lengkap dengan alamat MAC asal dan tujuan serta pemeriksa kesalahan di bagian akhir. Switch bekerja di lapisan ini.",
      },
      {
        title: "Lapisan 1: Physical",
        text: "Frame dikirim sebagai bit lewat kabel, serat optik, atau gelombang radio. Kabel, hub, dan repeater berada di lapisan ini.",
      },
    ],
  },

  topology: {
    title: "Lima topologi jaringan",
    alt: "Ilustrasi 3D topologi star, bus, ring, mesh, dan tree dengan paket data yang berjalan",
    steps: [
      {
        title: "Star",
        text: "Semua komputer terhubung ke satu switch di tengah. Putusnya satu kabel hanya memutus satu komputer, tetapi jika switch mati, seluruh jaringan ikut mati. Inilah topologi yang paling umum di LAN sekarang.",
      },
      {
        title: "Bus",
        text: "Semua komputer berbagi satu kabel utama. Murah, tetapi lalu lintas saling berebut dan satu kerusakan pada kabel dapat mengganggu semua perangkat. Sekarang jarang dipakai.",
      },
      {
        title: "Ring",
        text: "Tiap komputer terhubung ke dua tetangganya sehingga membentuk lingkaran, dan data berputar mengikuti cincin. Putusnya satu hubungan dapat mengganggu cincin, kecuali memakai cincin ganda.",
      },
      {
        title: "Mesh",
        text: "Tiap perangkat terhubung langsung ke perangkat lain. Pada full mesh dengan 6 perangkat ada 15 kabel (n x (n-1) / 2). Sangat andal karena banyak jalur cadangan, tetapi mahal dan rumit.",
      },
      {
        title: "Tree",
        text: "Gabungan beberapa star yang bertingkat: switch utama terhubung ke switch lain, dan tiap switch melayani beberapa komputer. Cocok untuk gedung atau sekolah yang punya banyak ruangan.",
      },
    ],
  },

  packet: {
    title: "Perjalanan satu paket data",
    alt: "Ilustrasi 3D paket data dari PC melewati switch, router, internet, sampai server",
    steps: [
      {
        title: "Dari PC ke server",
        text: "PC 192.168.1.10 ingin mengirim data ke server 203.0.113.10. Alamat tujuan berada di luar jaringan 192.168.1.0/24, jadi PC harus menyerahkannya ke default gateway, yaitu router 192.168.1.1.",
      },
      {
        title: "ARP: mencari MAC gateway",
        text: "PC belum tahu alamat MAC gateway. Ia menyiarkan (broadcast) pertanyaan ARP ke seluruh jaringan lokal: siapa yang punya 192.168.1.1?",
      },
      {
        title: "ARP: jawaban",
        text: "Router menjawab dengan alamat MAC-nya. PC menyimpannya di tabel ARP, yang bisa dilihat dengan arp -a atau ip neigh.",
      },
      {
        title: "PC ke router",
        text: "PC membuat frame: MAC tujuan adalah MAC router, tetapi IP tujuan tetap alamat server. Switch hanya meneruskan frame berdasarkan MAC dan tidak mengubahnya.",
      },
      {
        title: "Router meneruskan",
        text: "Router membuat frame baru untuk hop berikutnya, jadi alamat MAC berubah, dan TTL berkurang 1. Router rumah juga melakukan NAT: IP asal privat diganti IP publik. IP tujuan tidak berubah.",
      },
      {
        title: "Tiba di server",
        text: "Setiap router di jalan mengulangi hal yang sama: MAC baru, TTL berkurang 1, IP tujuan tetap. Jika TTL mencapai 0, paket dibuang. Inilah yang dimanfaatkan perintah traceroute.",
      },
    ],
  },

  utp: {
    title: "Urutan kabel UTP dan RJ45",
    alt: "Ilustrasi 3D delapan kabel UTP antara dua konektor RJ45 dengan standar T568A dan T568B",
    steps: [
      {
        title: "Straight-through T568B",
        text: "Kedua ujung memakai urutan T568B: putih-oranye, oranye, putih-hijau, biru, putih-biru, hijau, putih-cokelat, cokelat. Tiap kabel lurus, tidak bersilang. Ini susunan yang paling umum.",
      },
      {
        title: "Straight-through T568A",
        text: "T568A menukar posisi pasangan oranye dan hijau: putih-hijau, hijau, putih-oranye, biru, putih-biru, oranye, putih-cokelat, cokelat. Kabel straight boleh memakai T568A di kedua ujung, asal kedua ujungnya sama.",
      },
      {
        title: "Crossover",
        text: "Satu ujung T568A dan ujung lain T568B. Pasangan kirim (pin 1 dan 2) di satu sisi tersambung ke pasangan terima (pin 3 dan 6) di sisi lain. Dulu dipakai untuk menyambung perangkat sejenis. Perangkat modern punya Auto MDI-X sehingga kabel straight biasanya cukup.",
      },
      {
        title: "Fast Ethernet: 4 kabel",
        text: "10BASE-T dan 100BASE-TX hanya memakai pin 1 dan 2 (kirim) serta pin 3 dan 6 (terima) untuk data. Empat kabel lainnya tidak dipakai untuk data.",
      },
      {
        title: "Gigabit: 8 kabel",
        text: "1000BASE-T memakai keempat pasang sekaligus, dengan dua arah di tiap pasang. Karena itu semua delapan kabel harus tersambung dengan baik.",
      },
    ],
  },

  ipv4: {
    title: "Bit alamat IPv4 dan prefix",
    alt: "Ilustrasi 3D 32 bit alamat IPv4 192.168.1.130 dengan pembagian bagian jaringan dan bagian host",
    steps: [
      {
        title: "32 bit",
        text: "Alamat IPv4 terdiri dari 32 bit yang dibagi menjadi 4 oktet berisi 8 bit. Contoh: 192.168.1.130 adalah 11000000.10101000.00000001.10000010.",
      },
      {
        title: "Prefix /16",
        text: "16 bit pertama menandai jaringan, 16 bit sisanya untuk host. Mask 255.255.0.0, jaringan 192.168.0.0, broadcast 192.168.255.255, dan 65.534 host.",
      },
      {
        title: "Prefix /24",
        text: "24 bit pertama untuk jaringan, 8 bit sisanya untuk host. Mask 255.255.255.0, jaringan 192.168.1.0, broadcast 192.168.1.255, dan 254 host.",
      },
      {
        title: "Prefix /26",
        text: "Block size 64, sehingga 130 jatuh di blok 128 sampai 191. Mask 255.255.255.192, jaringan 192.168.1.128, broadcast 192.168.1.191, dan 62 host.",
      },
      {
        title: "Prefix /30",
        text: "Block size 4, sehingga 130 jatuh di blok 128 sampai 131. Jaringan 192.168.1.128, broadcast 192.168.1.131, dan hanya 2 host (.129 dan .130). Cocok untuk sambungan titik-ke-titik antar router.",
      },
    ],
  },

  dhcp: {
    title: "Empat pesan DHCP (DORA)",
    alt: "Ilustrasi 3D pertukaran pesan Discover, Offer, Request, dan Acknowledge antara PC dan server DHCP",
    steps: [
      {
        title: "PC baru tanpa alamat IP",
        text: "Sebuah PC baru tersambung ke jaringan dan belum punya alamat IP. Ia mencari server DHCP untuk mendapatkan pengaturan jaringan secara otomatis.",
      },
      {
        title: "Discover",
        text: "Klien menyiarkan (broadcast) pesan Discover dari 0.0.0.0 ke 255.255.255.255, memakai UDP port 68 ke port 67, untuk mencari server DHCP.",
      },
      {
        title: "Offer",
        text: "Server menawarkan satu alamat IP dari kolam alamatnya, beserta mask, gateway, DNS, dan lama sewa (lease). Pesan ini memakai port UDP 67 ke 68.",
      },
      {
        title: "Request",
        text: "Klien memilih penawaran itu dan meminta alamat tersebut secara resmi. Pesan ini juga disiarkan supaya server DHCP lain tahu penawarannya tidak dipilih.",
      },
      {
        title: "Acknowledge",
        text: "Server mengonfirmasi dan mencatat sewa alamat tersebut untuk klien.",
      },
      {
        title: "Klien terkonfigurasi",
        text: "PC sekarang memakai alamat IP, gateway, dan DNS dari server. Sekitar separuh masa sewa berlalu, klien akan meminta perpanjangan kepada server yang sama.",
      },
    ],
  },

  dns: {
    title: "Cara kerja resolusi DNS",
    alt: "Ilustrasi 3D resolver DNS bertanya ke server root, TLD, dan otoritatif untuk menemukan alamat IP",
    steps: [
      {
        title: "Mengetik nama domain",
        text: "Kamu mengetik www.example.com di peramban. Komputer harus mengubah nama itu menjadi alamat IP sebelum bisa menghubungi server.",
      },
      {
        title: "Klien bertanya ke resolver",
        text: "Komputer bertanya kepada DNS resolver (biasanya milik ISP atau router) dan menunggu jawaban akhir. Resolver yang akan mencari sampai ketemu.",
      },
      {
        title: "Resolver bertanya ke root",
        text: "Jika belum ada di cache, resolver bertanya ke server root. Root tidak tahu alamatnya, tetapi merujuk ke server yang mengurus domain .com.",
      },
      {
        title: "Resolver bertanya ke TLD",
        text: "Server TLD untuk .com juga tidak menyimpan alamatnya, tetapi merujuk ke server otoritatif yang mengurus example.com.",
      },
      {
        title: "Resolver bertanya ke otoritatif",
        text: "Server otoritatif menyimpan data zona example.com dan menjawab dengan record A berisi alamat IP, lengkap dengan TTL (lama jawaban boleh disimpan). Alamat pada ilustrasi hanyalah contoh.",
      },
      {
        title: "Jawaban ke klien",
        text: "Resolver mengirim alamat IP ke klien dan menyimpannya di cache selama TTL.",
      },
      {
        title: "Pertanyaan berikutnya",
        text: "Selama TTL belum habis, pertanyaan yang sama langsung dijawab dari cache resolver tanpa bertanya ke root, TLD, atau otoritatif. Itu sebabnya perubahan record DNS tidak langsung terlihat di mana-mana.",
      },
    ],
  },

  firewall: {
    title: "Firewall dengan aturan default deny",
    alt: "Ilustrasi 3D firewall yang memblokir atau mengizinkan paket menuju server berdasarkan nomor port",
    steps: [
      {
        title: "Default deny",
        text: "Aturan awal: tolak semua koneksi masuk. Semua paket dari internet berhenti di firewall, sehingga server aman tetapi belum bisa dipakai dari luar.",
      },
      {
        title: "Izinkan SSH",
        text: "Hanya port 22/tcp yang dibuka sehingga administrator dapat masuk lewat SSH. Port lain tetap ditolak.",
      },
      {
        title: "Izinkan web",
        text: "Port 80 (HTTP) dan 443 (HTTPS) ikut dibuka supaya server bisa melayani situs web. Telnet (23) dan RDP (3389) tetap ditolak. Prinsipnya: buka hanya yang benar-benar dibutuhkan.",
      },
    ],
  },
  vlan: {
    title: "VLAN: memisahkan jaringan di satu switch",
    alt: "Ilustrasi 3D satu switch dengan enam PC yang dibagi menjadi dua VLAN, lalu dihubungkan lewat router",
    steps: [
      { title: "Tanpa VLAN", text: "Semua port switch berada di satu domain broadcast. Broadcast dari satu PC (misalnya permintaan ARP) dikirim ke semua PC lain." },
      { title: "Membagi VLAN", text: "Port dikelompokkan ke VLAN 10 (biru) dan VLAN 20 (oranye). Secara logis ini dua jaringan terpisah meskipun fisiknya satu switch." },
      { title: "Broadcast terbatas", text: "Broadcast dari PC 1 hanya diteruskan ke port VLAN 10. VLAN 20 tidak terganggu, sehingga lalu lintas lebih rapi dan lebih aman." },
      { title: "Routing antar-VLAN", text: "Agar VLAN 10 dan VLAN 20 bisa saling berkomunikasi, paket harus melewati router (atau switch layer 3). Satu kabel trunk membawa kedua VLAN dengan tag 802.1Q ke router." },
    ],
  },

  nat: {
    title: "NAT dan PAT: berbagi satu IP publik",
    alt: "Ilustrasi 3D router NAT yang mengubah alamat privat dua PC menjadi satu alamat publik",
    steps: [
      { title: "Alamat privat dan publik", text: "PC di jaringan lokal memakai alamat privat yang tidak diroutekan di internet. Router memiliki satu alamat publik. NAT menerjemahkan di antara keduanya." },
      { title: "Paket keluar", text: "Router mengganti alamat dan port sumber privat dengan alamat publiknya, lalu mencatat pasangannya di tabel NAT." },
      { title: "PAT: banyak PC, satu IP", text: "PC lain ikut keluar lewat alamat publik yang sama, dibedakan oleh nomor port. Inilah PAT (NAT overload) yang umum dipakai di rumah dan sekolah." },
      { title: "Balasan masuk", text: "Server membalas ke alamat publik dan port tertentu. Router mencari port itu di tabel NAT, mengembalikannya ke alamat privat yang tepat, lalu meneruskannya ke PC asal." },
    ],
  },

  vpn: {
    title: "VPN: terowongan terenkripsi lewat internet",
    alt: "Ilustrasi 3D laptop yang terhubung ke server kantor lewat terowongan VPN, dengan penyadap di internet",
    steps: [
      { title: "Tanpa VPN", text: "Paket lewat internet biasa. Pihak yang berada di jalur (penyadap) bisa membaca isi paket jika tidak dienkripsi." },
      { title: "Terowongan VPN", text: "Dua gateway VPN membangun terowongan. Paket dienkripsi sebelum masuk internet, sehingga penyadap hanya melihat data acak." },
      { title: "Enkripsi dan dekripsi", text: "Gateway awal mengenkripsi paket (hijau), gateway tujuan membukanya kembali. Bagi laptop dan server, komunikasi terasa seperti satu jaringan privat." },
    ],
  },

  tls: {
    title: "Jabat tangan TLS untuk HTTPS",
    alt: "Ilustrasi 3D peramban dan server yang bertukar pesan jabat tangan TLS hingga data terenkripsi",
    steps: [
      { title: "Mengapa TLS", text: "HTTPS adalah HTTP di dalam TLS. TLS memberi tiga hal: enkripsi, keaslian server, dan keutuhan data." },
      { title: "ClientHello", text: "Peramban memulai dengan versi TLS yang didukung, daftar cipher suite, dan key share untuk menyepakati kunci (pada TLS 1.3)." },
      { title: "ServerHello dan sertifikat", text: "Server memilih parameter, mengirim key share-nya, sertifikat yang ditandatangani CA, dan pesan Finished." },
      { title: "Memeriksa sertifikat", text: "Peramban memeriksa nama domain, masa berlaku, dan tanda tangan CA yang dipercaya. Jika gagal, muncul peringatan sertifikat." },
      { title: "Kunci sesi", text: "Kedua pihak menurunkan kunci sesi yang sama dari pertukaran kunci. Kunci ini tidak dikirim mentah lewat jaringan." },
      { title: "Data terenkripsi", text: "Permintaan HTTP dan jawabannya kini dikirim terenkripsi dengan kunci sesi tersebut." },
    ],
  },

  virt: {
    title: "Virtualisasi dan container",
    alt: "Ilustrasi 3D tumpukan lapisan server fisik, mesin virtual, dan container yang dibandingkan",
    steps: [
      { title: "Tanpa virtualisasi", text: "Satu server fisik menjalankan satu sistem operasi, dan semua aplikasi berbagi OS itu. Sumber daya sering tidak terpakai penuh." },
      { title: "Mesin virtual", text: "Hypervisor membagi perangkat keras menjadi beberapa VM. Setiap VM memiliki OS tamu sendiri sehingga terisolasi kuat, tetapi lebih berat." },
      { title: "Container", text: "Container berbagi kernel OS host dan hanya membawa aplikasi beserta library-nya. Lebih ringan dan cepat dijalankan, dengan isolasi di tingkat proses." },
      { title: "Perbandingan", text: "VM: isolasi kuat, OS tamu berbeda-beda, lebih besar. Container: ringan, start cepat, kernel yang sama. Keduanya sering dipakai bersama di server nyata." },
    ],
  },

  routing: {
    title: "Routing dinamis: memilih dan memperbarui jalur",
    alt: "Ilustrasi 3D lima router yang bertukar informasi, memilih jalur berbiaya terkecil, lalu pindah jalur saat link putus",
    steps: [
      { title: "Bertukar informasi", text: "Router yang menjalankan protokol routing dinamis (seperti OSPF) saling bertukar informasi tentang jaringan dan link yang mereka kenal." },
      { title: "Membangun peta", text: "Tiap router menyusun gambaran jaringan, lalu menghitung jalur terbaik ke setiap tujuan. Pada OSPF, ukurannya adalah biaya (cost) tiap link." },
      { title: "Jalur terbaik", text: "Dari RA ke RE jalur via RB berbiaya 30, lebih kecil daripada via RC berbiaya 50, sehingga paket lewat RB. Angka biaya pada ilustrasi hanya contoh." },
      { title: "Link putus", text: "Saat link RB-RD putus, router mengetahuinya, menghitung ulang, dan paket otomatis lewat RC. Inilah keunggulan routing dinamis dibanding routing statis." },
    ],
  },
  pc: {
    title: "Merakit PC: komponen satu per satu",
    alt: "Ilustrasi 3D PC desktop yang dirakit: casing, motherboard, CPU dan pendingin, RAM, SSD M.2, kartu grafis, dan PSU",
    steps: [
      { title: "Casing", text: "Rangka yang menampung semua komponen dan mengatur aliran udara." },
      { title: "Motherboard", text: "Dipasang pada standoff. Panel I/O menghadap ke belakang." },
      { title: "CPU dan pendingin", text: "CPU dipasang sesuai penanda arah, diberi pasta termal sebesar biji kacang polong, lalu pendingin dipasang." },
      { title: "RAM", text: "Cocokkan takik dengan kunci slot, tekan sampai kedua pengunci menutup. Dual channel memakai slot yang berwarna sama." },
      { title: "SSD M.2", text: "Dimasukkan miring ke slot M.2, ditekan rata, dan diikat dengan satu sekrup." },
      { title: "Kartu grafis", text: "Masuk ke slot PCIe x16 dan mendapat daya tambahan dari kabel PCIe PSU." },
      { title: "PSU dan kabel", text: "Hubungkan 24-pin ke motherboard, 4+4 pin ke CPU, dan kabel PCIe ke kartu grafis." },
      { title: "Siap menyala", text: "Kipas berputar saat dinyalakan. Setelah itu firmware menjalankan POST dan memuat sistem operasi." },
    ],
  },

  motherboard: {
    title: "Anatomi motherboard ATX",
    alt: "Ilustrasi 3D motherboard ATX dengan soket CPU, slot RAM, slot PCIe, M.2, SATA, chipset, VRM, konektor daya, dan panel I/O",
    steps: [
      { title: "Motherboard ATX", text: "Papan induk berukuran 305 x 244 mm. Semua komponen terhubung lewat papan ini." },
      { title: "Soket CPU", text: "Tempat prosesor. Pada soket LGA, pin berada di soket, bukan di CPU." },
      { title: "Slot RAM", text: "Biasanya 4 slot DIMM. Dua modul dengan warna slot sama membentuk dual channel." },
      { title: "Slot PCIe", text: "Slot x16 untuk kartu grafis, slot x1 untuk kartu ekspansi kecil." },
      { title: "Slot M.2", text: "Untuk SSD M.2. Cek apakah slotnya mendukung NVMe, SATA, atau keduanya." },
      { title: "Port SATA", text: "Untuk SSD dan HDD SATA lewat kabel data." },
      { title: "Chipset", text: "Mengatur komunikasi CPU dengan perangkat lain." },
      { title: "VRM", text: "Menurunkan tegangan 12 V menjadi tegangan kecil yang stabil untuk CPU." },
      { title: "Konektor daya", text: "24-pin ATX untuk papan, 8-pin (4+4) untuk CPU." },
      { title: "Panel I/O", text: "Port di bagian belakang: USB, LAN, audio, dan keluaran layar." },
      { title: "CMOS dan BIOS", text: "Baterai CMOS menjaga jam dan pengaturan. Chip BIOS/UEFI menyimpan firmware." },
    ],
  },

  cpu: {
    title: "Mengenal CPU dari dekat",
    alt: "Ilustrasi 3D CPU: tampak atas, bantalan LGA di bawah, die dengan core dan cache, serta pendingin",
    steps: [
      { title: "Tampak atas", text: "Penutup logam (IHS) melindungi die dan menyalurkan panas ke pendingin." },
      { title: "Sisi bawah", text: "Bantalan emas menempel ke pin soket LGA. Segitiga menandai arah pemasangan." },
      { title: "Di dalam", text: "Penutup dibuka: terlihat die silikon tempat core berada." },
      { title: "Core dan cache", text: "Tiap core punya cache L1 dan L2. Cache L3 dipakai bersama. Cache menyimpan data yang sering dipakai agar tidak menunggu RAM." },
      { title: "Pendingin", text: "Pasta termal mengisi celah kecil antara CPU dan pendingin supaya panas mengalir lebih baik." },
    ],
  },

  ram: {
    title: "RAM: modul, takik, dan pemasangan",
    alt: "Ilustrasi 3D modul RAM DDR4, DDR5, dan SO-DIMM serta cara memasang dan dual channel",
    steps: [
      { title: "Modul DIMM", text: "Chip memori di atas PCB dan kontak emas di tepi bawah. Takik mencegah salah pasang." },
      { title: "DDR4 dan DDR5", text: "Keduanya 288 pin pada DIMM desktop, tetapi posisi takiknya berbeda sehingga tidak bisa dipertukarkan." },
      { title: "DIMM dan SO-DIMM", text: "SO-DIMM lebih pendek untuk laptop: DDR4 260 pin, DDR5 262 pin." },
      { title: "Memasang", text: "Buka pengunci, cocokkan takik, tekan lurus sampai pengunci menutup sendiri." },
      { title: "Dual channel", text: "Pasang dua modul di slot berwarna sama sesuai buku motherboard." },
    ],
  },

  hdd: {
    title: "Hard disk dari dalam",
    alt: "Ilustrasi 3D hard disk terbuka: piringan, track dan sektor, head, aktuator voice coil, papan controller, dan konektor SATA",
    steps: [
      { title: "HDD tertutup", text: "HDD 3,5 inci dibungkus rapat. Jangan dibuka di ruang biasa karena debu merusak head." },
      { title: "Penutup dilepas", text: "Base aluminium menahan semua mekanik. Penutup dibaut agar bagian dalam tetap bersih." },
      { title: "Piringan berputar", text: "Spindle motor memutar piringan magnetik, umumnya 5.400 atau 7.200 RPM." },
      { title: "Track dan sektor", text: "Data tersusun dalam cincin (track) yang dibagi menjadi sektor. Sektor lama 512 byte, format modern 4096 byte." },
      { title: "Head dan aktuator", text: "Head melayang tipis di atas piringan. Voice coil dan magnet menggerakkan lengan ke track yang dituju." },
      { title: "Head diparkir", text: "Saat berhenti, head digeser ke area parkir agar tidak menyentuh area data." },
      { title: "Papan controller", text: "Prosesor sinyal, cache DRAM, dan driver motor. Papan ini terpasang di bawah base." },
      { title: "Konektor SATA", text: "Satu konektor data 7 pin dan satu konektor daya 15 pin." },
    ],
  },

  ssd: {
    title: "SSD dari dalam",
    alt: "Ilustrasi 3D SSD SATA terbuka: chip NAND bertumpuk, jenis cell, controller, cache DRAM, wear leveling, dan perbandingan SATA dengan NVMe",
    steps: [
      { title: "SSD tertutup", text: "SSD 2,5 inci tanpa bagian bergerak. Casing hanya pelindung." },
      { title: "Casing dibuka", text: "Di dalamnya hanya satu papan kecil berisi chip dan konektor SATA." },
      { title: "Chip NAND", text: "Data disimpan di chip NAND flash. Cell-nya ditumpuk ke atas (3D NAND) untuk menambah kapasitas." },
      { title: "Bit per cell", text: "SLC 1 bit, MLC 2, TLC 3, QLC 4. Makin banyak bit: murah, tetapi lebih lambat dan kurang awet." },
      { title: "Controller", text: "Otak SSD: koreksi kesalahan, menandai blok rusak, dan membagi penulisan ke semua chip." },
      { title: "Cache DRAM", text: "Menyimpan tabel pemetaan alamat logis ke lokasi fisik. Sebagian SSD tidak punya DRAM." },
      { title: "Wear leveling", text: "Penulisan disebar merata supaya tidak ada blok yang cepat aus." },
      { title: "SATA dan NVMe", text: "SATA sekitar 600 MB/s. NVMe lewat PCIe jauh lebih cepat." },
    ],
  },

  gpu: {
    title: "Kartu grafis (GPU) dan komponennya",
    alt: "Ilustrasi 3D kartu grafis terurai: port DVI, HDMI, DisplayPort, shroud dan kipas, heatsink dengan heat pipe, plat tembaga dengan pasta dan thermal pad, isi chip GPU, chip VRAM, regulator VRM, konektor daya, video BIOS, jari emas PCIe, dan konektor bridge",
    steps: [
      { title: "Kartu utuh", text: "Kartu grafis adalah papan sendiri berisi chip GPU, memori VRAM, regulator daya, pendingin, dan port keluaran. Putar ilustrasi untuk melihat dari segala sisi." },
      { title: "Port keluaran", text: "Gambar keluar lewat braket di belakang casing. HDMI dan DisplayPort membawa video dan audio digital. DVI dan VGA ada di kartu lama." },
      { title: "Kipas dan shroud", text: "Shroud memandu udara, kipas mendorongnya ke sirip heatsink. Kartu kelas bawah bisa tanpa kipas (pasif)." },
      { title: "Heatsink dan heat pipe", text: "Heat pipe tembaga menghantar panas dari plat ke sirip. Sirip menyebarkan panas ke udara." },
      { title: "Plat, pasta, dan thermal pad", text: "Plat tembaga menekan chip GPU lewat pasta termal. Thermal pad menyalurkan panas dari chip memori dan regulator ke heatsink." },
      { title: "Di dalam chip GPU", text: "Ratusan sampai ribuan unit hitung paralel (SM, CU, atau Xe core), cache, serta blok khusus ray tracing, AI (tensor), dan encode video." },
      { title: "VRAM (GDDR)", text: "Chip memori khusus di sekeliling GPU menyimpan frame buffer, tekstur, dan shader. Umumnya 2 sampai 24 GB." },
      { title: "Regulator dan daya", text: "Slot PCIe memberi hingga 75 W, konektor 6-pin 75 W, 8-pin 150 W. VRM (choke, MOSFET, kapasitor) menurunkan dan menstabilkan tegangan untuk GPU dan VRAM." },
      { title: "BIOS, PCIe, dan bridge", text: "Video BIOS menyimpan timing memori, kecepatan, dan tegangan awal. Jari emas masuk slot PCIe. Konektor bridge (SLI, NVLink, CrossFire) menghubungkan dua kartu." },
    ],
  },

  cooling: {
    title: "Pendinginan dan aliran udara",
    alt: "Ilustrasi 3D jalur panas CPU melalui pasta termal, heatsink dan heat pipe, kipas, aliran udara casing, pendingin cair AIO, dan grafik thermal throttling",
    steps: [
      { title: "Sumber panas", text: "CPU menghasilkan panas saat bekerja. Panas harus dibuang agar CPU tidak rusak." },
      { title: "Pasta termal", text: "Selapis tipis pasta mengisi celah udara mikro antara CPU dan dasar heatsink." },
      { title: "Heatsink dan heat pipe", text: "Dasar tembaga menyerap panas. Cairan di heat pipe membawanya naik ke sirip." },
      { title: "Kipas heatsink", text: "Kipas meniupkan udara melewati sirip dan membawa panas pergi." },
      { title: "Aliran udara casing", text: "Udara dingin masuk dari depan, udara panas keluar dari belakang dan atas." },
      { title: "Pendingin cair (AIO)", text: "Blok pompa di CPU mengalirkan cairan lewat selang ke radiator berkipas." },
      { title: "Thermal throttling", text: "Jika suhu melewati batas, CPU menurunkan clock. Debu dan pasta lama memperburuknya." },
    ],
  },

  kerja: {
    title: "Alur kerja komponen komputer",
    alt: "Ilustrasi 3D motherboard dengan CPU, RAM, SSD M.2, kartu grafis, chipset, PSU, dan monitor. Titik-titik data bergerak di antara komponen sesuai langkah kerja komputer, dengan meter beban real-time",
    steps: [
      { title: "Komponen di motherboard", text: "Semua komponen terpasang di motherboard dan saling terhubung lewat jalur tembaga di papan. Meter di depan menunjukkan beban tiap komponen secara langsung." },
      { title: "Listrik dari PSU", text: "PSU memberi daya lewat konektor 24-pin untuk papan, RAM, dan chipset, dan lewat 8-pin untuk CPU. Titik oranye adalah aliran listrik." },
      { title: "Program dimuat", text: "Program tersimpan di SSD. CPU memerintahkan salinannya ke RAM karena RAM jauh lebih cepat. Meter SSD dan RAM naik." },
      { title: "CPU memproses", text: "CPU mengambil instruksi dan data dari RAM, menghitung, lalu menaruh hasilnya kembali ke RAM. Meter CPU tinggi." },
      { title: "Tampil di layar", text: "CPU mengirim data gambar ke GPU lewat slot PCIe x16. GPU menggambar dan mengirim hasilnya ke monitor lewat kabel HDMI atau DisplayPort." },
      { title: "Hasil disimpan", text: "Saat file disimpan, data dikirim dari RAM kembali ke SSD supaya tidak hilang saat komputer mati." },
      { title: "Perangkat lain", text: "Chipset mengurus perangkat yang lebih lambat: port USB dan drive SATA." },
    ],
  },

  ioports: {
    title: "Port I/O di motherboard",
    alt: "Ilustrasi 3D panel belakang motherboard dengan port USB-A, USB-C, HDMI, DisplayPort, LAN RJ45, jack audio, antena Wi-Fi, PS/2, dan tombol BIOS flash, lengkap dengan colokan kabel yang bergerak masuk",
    steps: [
      { title: "Panel I/O belakang", text: "Semua port tersusun di panel belakang motherboard: USB, video, LAN, audio, dan antena. Putar ilustrasi untuk melihat dari segala sisi." },
      { title: "USB-A", text: "Hitam umumnya USB 2.0 (hingga 480 Mbit/s). Biru menandai USB 3.x (5 Gbit/s ke atas). Colokan USB-A hanya masuk dari satu arah." },
      { title: "USB-C", text: "Colokannya bisa dimasukkan dari sisi mana pun. USB-C dipakai untuk data, daya, dan bisa juga membawa video." },
      { title: "HDMI", text: "Satu kabel membawa video dan audio digital. Colokan standar (Type A) punya 19 pin." },
      { title: "DisplayPort", text: "20 pin dengan satu sudut terpotong sehingga hanya bisa masuk satu arah. Membawa video dan audio." },
      { title: "LAN (RJ45)", text: "Colokan 8 kontak untuk kabel UTP. Tab plastik mengunci di port. LED menunjukkan koneksi dan aktivitas jaringan." },
      { title: "Jack audio 3,5 mm", text: "Warna umum: biru muda line in, hijau muda line out (speaker atau headphone), pink mikrofon." },
      { title: "Port lain", text: "Konektor antena Wi-Fi (SMA), PS/2 untuk keyboard atau mouse lama, dan tombol BIOS flash pada sebagian motherboard." },
      { title: "Colok monitor ke mana?", text: "Jika kartu grafis terpasang, colok monitor ke port kartu grafis. Port video motherboard memakai grafis bawaan CPU." },
    ],
  },

  storage: {
    title: "HDD, SSD SATA, dan SSD M.2",
    alt: "Ilustrasi 3D HDD terbuka dengan piringan dan head, SSD SATA dengan chip NAND, dan SSD M.2 NVMe",
    steps: [
      { title: "Tiga jenis", text: "HDD memakai piringan magnetik, SSD memakai chip flash. SSD M.2 adalah SSD berbentuk stik kecil." },
      { title: "HDD: piringan", text: "Piringan berputar (umumnya 5.400 atau 7.200 RPM) dan menyimpan data secara magnetik." },
      { title: "HDD: head", text: "Head di ujung lengan aktuator bergerak ke posisi data. Bagian yang bergerak ini membuat HDD lebih lambat dan lebih rapuh." },
      { title: "SSD SATA", text: "Chip NAND menyimpan data, controller mengaturnya. Tanpa bagian bergerak. Kecepatan SATA sekitar 600 MB/s." },
      { title: "SSD M.2 NVMe", text: "2280 berarti 22 x 80 mm. NVMe lewat PCIe jauh lebih cepat daripada SATA." },
      { title: "Perbandingan", text: "NVMe mainstream umumnya lebih dari 3.500 MB/s. Cek spesifikasi slot sebelum membeli." },
    ],
  },

  psu: {
    title: "PSU dan konektor kabelnya",
    alt: "Ilustrasi 3D power supply beserta konektor 24-pin, CPU 4+4, PCIe, SATA, Molex, dan grafik efisiensi 80 Plus",
    steps: [
      { title: "PSU", text: "Mengubah listrik AC dari stopkontak menjadi beberapa tegangan DC." },
      { title: "Di dalam PSU", text: "Trafo, kapasitor, dan heatsink bekerja menurunkan dan menstabilkan tegangan. Jangan membuka PSU: kapasitornya bisa menyimpan muatan." },
      { title: "24-pin ATX", text: "Memberi daya utama motherboard. Warna kabel menunjukkan tegangan." },
      { title: "CPU 4+4 pin", text: "Daya khusus CPU, bisa dipakai sebagai 4-pin atau 8-pin." },
      { title: "PCIe 6+2 pin", text: "Untuk kartu grafis. 6-pin hingga 75 W, 8-pin hingga 150 W." },
      { title: "SATA dan Molex", text: "SATA 15 pin untuk SSD/HDD SATA, Molex 4 pin untuk perangkat lama." },
      { title: "80 Plus", text: "Sertifikat efisiensi. Semakin tinggi levelnya, semakin sedikit listrik terbuang jadi panas." },
    ],
  },

  laptop: {
    title: "Bagian dalam laptop",
    alt: "Ilustrasi 3D laptop yang diurai: keyboard, motherboard, pendingin, baterai, dan layar",
    steps: [
      { title: "Laptop", text: "Semua komponen dipadatkan dalam bodi tipis." },
      { title: "Keyboard", text: "Lapisan atas berisi keyboard dan touchpad." },
      { title: "Motherboard", text: "CPU umumnya disolder. RAM bisa berupa SO-DIMM atau disolder. SSD M.2 dan kartu Wi-Fi M.2 dipasang di slot." },
      { title: "Pendingin", text: "Heat pipe memindahkan panas dari CPU ke heatsink, dan kipas mengeluarkannya." },
      { title: "Baterai", text: "Biasanya lithium-ion atau lithium-polymer, mengisi sebagian besar ruang di bawah keyboard." },
      { title: "Layar", text: "LCD atau OLED, umumnya 11 sampai 17 inci, terhubung ke motherboard lewat kabel yang melewati engsel." },
    ],
  },
  alur: {
    title: "Alur kerja komponen komputer",
    alt: "Ilustrasi 3D alur data dari penyimpanan ke RAM, CPU, GPU, dan monitor, dengan PSU memberi daya",
    steps: [
      { title: "Rantai komponen", text: "Data mengalir dari penyimpanan ke RAM, CPU, GPU, lalu monitor. Semuanya terhubung lewat motherboard." },
      { title: "Memuat program", text: "Program dan data dimuat dari penyimpanan ke RAM karena RAM jauh lebih cepat." },
      { title: "CPU bekerja", text: "CPU mengambil instruksi dari RAM, mendekode, menjalankan, lalu menyimpan hasilnya." },
      { title: "Tampil di layar", text: "GPU mengolah gambar dan video, lalu mengirimnya ke monitor." },
      { title: "Daya dari PSU", text: "PSU mengubah listrik AC menjadi DC dan memberi daya ke semua komponen." },
    ],
  },

  post: {
    title: "Urutan menyalakan komputer dan POST",
    alt: "Ilustrasi 3D motherboard saat dinyalakan: tombol power, PSU, reset CPU, pembacaan firmware dari chip flash, POST komponen, bip dan layar, kegagalan RAM, pencarian perangkat boot, bootloader, dan sistem operasi",
    steps: [
      { title: "Tombol power", text: "Menekan tombol power menutup sirkuit di header panel depan (PWR SW) pada motherboard. Papan mengirim sinyal ke PSU untuk menyala." },
      { title: "PSU menyalakan papan", text: "PSU mengeluarkan tegangan lewat 24-pin dan 8-pin CPU. Setelah tegangan stabil, PSU memberi sinyal Power Good (pengetahuan umum ATX)." },
      { title: "CPU di-reset", text: "Chipset melepas sinyal reset. CPU mulai mengeksekusi dari alamat tetap (reset vector, FFFFFFF0h pada CPU 32/64-bit) yang menunjuk ke firmware." },
      { title: "CPU membaca firmware", text: "Pada boot dingin, kode firmware (BIOS atau UEFI) dibaca dari chip flash di motherboard lewat chipset." },
      { title: "POST memeriksa komponen", text: "POST memeriksa register CPU, integritas kode firmware, timer, DMA dan interrupt controller, serta ukuran dan integritas RAM. Kartu grafis dan perangkat lain diinisialisasi lewat option ROM-nya." },
      { title: "Layar dan bip", text: "Jika POST sukses, layar menampilkan informasi dan biasanya terdengar 1 bip pendek. Arti bip berbeda tiap vendor." },
      { title: "Jika POST gagal", text: "Kesalahan ditandai bip berulang, tidak ada gambar, atau kode galat. Di sini RAM dicabut. Periksa RAM, kabel daya, dan kartu grafis." },
      { title: "Mencari perangkat boot", text: "Firmware menelusuri urutan boot (SSD, USB, jaringan) sampai menemukan perangkat yang bisa di-boot." },
      { title: "Bootloader dimuat", text: "BIOS memuat MBR (berakhiran 55 AA) ke alamat 7C00h. UEFI memuat aplikasi EFI dari partisi ESP. Bootloader lalu memuat tahap berikutnya." },
      { title: "Sistem operasi berjalan", text: "Bootloader memuat kernel ke RAM. Kernel menginisialisasi dirinya dan driver, lalu komputer siap dipakai." },
    ],
  },

  tcpip: {
    title: "Lapisan TCP/IP dan perjalanan data",
    alt: "Ilustrasi 3D dua tumpukan lapisan TCP/IP, pengirim dan penerima, dengan data turun, dikirim, lalu naik",
    steps: [
      { title: "Empat lapisan", text: "TCP/IP versi empat lapisan: Application, Transport, Internet, dan Network Access." },
      { title: "Data turun di pengirim", text: "Aplikasi menyerahkan data ke lapisan di bawahnya, satu per satu." },
      { title: "Tiap lapisan menambah header", text: "Transport menambah port, Internet menambah alamat IP, Network Access menambah alamat MAC." },
      { title: "Dikirim lewat media", text: "Hasilnya dikirim sebagai frame lewat kabel atau Wi-Fi ke penerima." },
      { title: "Naik di penerima", text: "Penerima membuka header satu per satu. Port di lapisan Transport menentukan aplikasi tujuan, misalnya TCP 443." },
    ],
  },

  devices: {
    title: "Perangkat jaringan dan fungsinya",
    alt: "Ilustrasi 3D hub, switch, router, access point, dan modem beserta cara kerja masing-masing",
    steps: [
      { title: "Hub", text: "Hub mengirim ulang data ke semua port. Semua PC menerima, hanya tujuan yang memprosesnya. Bekerja di lapisan 1." },
      { title: "Switch", text: "Switch mengirim frame hanya ke port tujuan berdasarkan tabel alamat MAC. Bekerja di lapisan 2." },
      { title: "Router", text: "Router menghubungkan jaringan berbeda dan memilih jalur berdasarkan alamat IP. Bekerja di lapisan 3." },
      { title: "Access point dan modem", text: "Access point menghubungkan perangkat Wi-Fi ke jaringan kabel. Modem mengubah sinyal agar sesuai media ISP." },
    ],
  },

  diagnosa: {
    title: "ping dan traceroute",
    alt: "Ilustrasi 3D paket ping menuju server dan balasannya, serta traceroute dengan TTL yang bertambah satu per langkah",
    steps: [
      { title: "ping", text: "ping mengirim ICMP Echo Request. Jika tujuan hidup, ia membalas Echo Reply, dan waktu pulang-perginya (RTT) diukur." },
      { title: "traceroute: TTL = 1", text: "Paket ber-TTL 1 habis di router pertama, yang membalas ICMP Time Exceeded. Dari situ R1 diketahui." },
      { title: "traceroute: TTL = 2", text: "TTL 2 lolos R1 dan habis di R2. Router kedua pun diketahui." },
      { title: "traceroute: TTL = 3", text: "Begitu seterusnya sampai tujuan. Daftar router yang membalas membentuk peta jalur." },
    ],
  },

  ssh: {
    title: "SSH: sesi jarak jauh yang aman",
    alt: "Ilustrasi 3D klien dan server SSH: port 22, pemeriksaan kunci host, autentikasi kunci publik, dan sesi terenkripsi",
    steps: [
      { title: "Menyambung ke port 22", text: "Daemon sshd di server mendengarkan di port TCP 22. Klien memulai koneksi dengan perintah ssh." },
      { title: "Memeriksa kunci host", text: "Saat pertama menyambung, klien diminta memercayai fingerprint kunci host. Bandingkan dulu dengan fingerprint asli, lalu dicatat di known_hosts." },
      { title: "Autentikasi kunci publik", text: "Klien membuktikan memiliki kunci privat tanpa mengirimkannya. Server mencocokkan dengan kunci publik yang tersimpan." },
      { title: "Sesi terenkripsi", text: "Setelah masuk, semua perintah dan hasilnya terenkripsi, tidak seperti Telnet yang mengirim teks biasa." },
    ],
  },

  web: {
    title: "Permintaan HTTP ke web server Nginx",
    alt: "Ilustrasi 3D browser mengirim permintaan GET ke Nginx, yang memilih server block lalu mengirim berkas atau kode 404",
    steps: [
      { title: "Request GET", text: "Browser mengirim permintaan dengan metode GET beserta alamat sumber daya." },
      { title: "Memilih server block", text: "Nginx memilih server block yang cocok (listen, server_name) dan membaca root-nya." },
      { title: "Membaca berkas", text: "Nginx membaca berkas yang diminta dari folder root." },
      { title: "Respons 200 OK", text: "Jika berkas ada, server menjawab dengan kode 200 dan isi halaman." },
      { title: "Berkas tidak ada: 404", text: "Jika berkas tidak ditemukan, server menjawab 404. Kode 4xx berarti kesalahan di sisi permintaan." },
    ],
  },

  static: {
    title: "Routing statis dan default route",
    alt: "Ilustrasi 3D dua router yang menghubungkan jaringan A dan B dengan route statis, serta default route ke internet",
    steps: [
      { title: "Jaringan connected", text: "Router hanya mengenal jaringan yang langsung terpasang pada interface-nya. R1 belum tahu cara menuju jaringan B." },
      { title: "Route statis ke jaringan B", text: "Administrator menambahkan route: ke 192.168.20.0/24 lewat next hop 10.0.0.2." },
      { title: "Longest prefix match", text: "Bila beberapa entri cocok, router memilih prefix yang paling panjang (paling spesifik). Entri /24 menang dari /0." },
      { title: "Default route", text: "Tujuan yang tidak ada di tabel memakai default route 0.0.0.0/0, biasanya menuju ISP." },
    ],
  },

  wan: {
    title: "WAN: menghubungkan lokasi yang berjauhan",
    alt: "Ilustrasi 3D kantor pusat dan cabang yang dihubungkan lewat jaringan ISP, FTTH/GPON, VPN, dan CGNAT",
    steps: [
      { title: "WAN lewat penyedia", text: "Organisasi biasanya menyewa layanan ISP atau operator untuk menghubungkan LAN yang berjauhan." },
      { title: "FTTH dengan GPON", text: "Satu serat dari OLT dibagi splitter pasif ke banyak ONT, umumnya rasio 1:32. Kapasitas dipakai bersama." },
      { title: "VPN antarkantor", text: "VPN membuat terowongan terenkripsi di atas internet publik, jadi dua kantor terasa satu jaringan." },
      { title: "CGNAT", text: "Banyak pelanggan berbagi satu IP publik lewat CGNAT. Alamat WAN router di 100.64.0.0/10 menandakan ada CGNAT." },
    ],
  },

  cia: {
    title: "Segitiga CIA dan ancamannya",
    alt: "Ilustrasi 3D tiga pilar keamanan informasi: kerahasiaan, integritas, dan ketersediaan, beserta ancaman yang dilawannya",
    steps: [
      { title: "Tiga tujuan", text: "Setiap kontrol keamanan perlu ditanya: melindungi tujuan CIA yang mana?" },
      { title: "Kerahasiaan", text: "Data hanya boleh dilihat pihak yang berhak. Enkripsi dan hak akses menahan orang luar." },
      { title: "Integritas", text: "Data tidak boleh diubah tanpa izin. Izin berkas dan jejak audit mendeteksi perubahan." },
      { title: "Ketersediaan", text: "Sistem harus bisa dipakai saat dibutuhkan, misalnya guru mengisi rapor. Pembaruan dan rencana pemulihan membantu." },
    ],
  },

  hardening: {
    title: "Hardening server: lapisan pertahanan",
    alt: "Ilustrasi 3D lapisan pertahanan server Linux: firewall, SSH aman, fail2ban, pembaruan otomatis, dan cadangan",
    steps: [
      { title: "Tanpa perlindungan", text: "Server yang langsung terbuka ke internet mudah diserang." },
      { title: "Firewall", text: "Firewall hanya membuka port yang diperlukan. Lalu lintas lain ditolak." },
      { title: "SSH aman", text: "Login memakai kunci, login root dimatikan, dan percobaan login dibatasi." },
      { title: "fail2ban", text: "fail2ban memblokir alamat IP yang berulang kali gagal login." },
      { title: "Pembaruan otomatis", text: "unattended-upgrades memasang pembaruan keamanan secara otomatis." },
      { title: "Cadangan", text: "Cadangan memulihkan data jika semua pertahanan gagal." },
    ],
  },

  cloud: {
    title: "IaaS, PaaS, dan SaaS",
    alt: "Ilustrasi 3D tiga tumpukan layanan awan yang menunjukkan lapisan mana yang dikelola pengguna dan mana yang dikelola penyedia",
    steps: [
      { title: "Tujuh lapisan", text: "Setiap layanan TI tersusun dari lapisan jaringan sampai aplikasi. Perbedaannya ada pada siapa yang mengelola tiap lapisan." },
      { title: "IaaS", text: "Penyedia memberi infrastruktur dasar. Pengguna mengelola sistem operasi sampai aplikasi (biru)." },
      { title: "PaaS", text: "Pengguna hanya mengurus aplikasi dan datanya. Infrastruktur dan platform dikelola penyedia." },
      { title: "SaaS", text: "Pengguna langsung memakai aplikasi milik penyedia lewat peramban atau antarmuka lain." },
    ],
  },

  mikrotik: {
    title: "MikroTik sebagai gateway internet",
    alt: "Ilustrasi 3D router MikroTik dengan port ether1 ke ISP dan ether2 ke LAN, DHCP client, DHCP server, dan NAT masquerade",
    steps: [
      { title: "Dua port", text: "ether1 ke modem atau ISP (WAN), ether2 ke switch LAN 192.168.88.0/24." },
      { title: "WAN: DHCP client", text: "Router meminta alamat IP dari ISP lewat DHCP client pada ether1." },
      { title: "LAN: IP dan DHCP server", text: "ether2 diberi 192.168.88.1/24, lalu DHCP server membagikan alamat ke klien." },
      { title: "NAT masquerade", text: "Alamat LAN disamarkan dengan alamat WAN agar paket klien bisa keluar ke internet." },
    ],
  },

  lanwan: {
    title: "PAN, LAN, MAN, dan WAN",
    alt: "Ilustrasi 3D jenis jaringan menurut cakupan: PAN, LAN, MAN, dan WAN",
    steps: [
      { title: "PAN", text: "Jaringan pribadi berjangkauan beberapa meter, misalnya ponsel dengan earphone lewat Bluetooth." },
      { title: "LAN", text: "Jaringan di area terbatas seperti rumah, laboratorium, atau sekolah, biasanya dikelola satu pihak." },
      { title: "MAN", text: "Mencakup satu kota atau kawasan luas, misalnya beberapa kantor dinas dalam satu kota." },
      { title: "WAN", text: "Menghubungkan banyak LAN lintas kota atau negara. Internet dianggap WAN terbesar." },
    ],
  },

  docker: {
    title: "Image, container, port, dan volume Docker",
    alt: "Ilustrasi 3D image Docker yang dijalankan menjadi container, dengan pemetaan port dan volume",
    steps: [
      { title: "Image", text: "Image adalah paket templat berisi aplikasi dan dependensinya. Image tidak berjalan sendiri." },
      { title: "docker run", text: "docker run membuat dan menjalankan container dari sebuah image." },
      { title: "Banyak container", text: "Dari satu image bisa dijalankan banyak container." },
      { title: "Memetakan port", text: "Opsi -p 8080:80 meneruskan port 8080 di host ke port 80 di dalam container." },
      { title: "Volume", text: "Volume menyimpan data di luar container, jadi data tidak hilang saat container dihapus." },
    ],
  },

  trouble: {
    title: "Menelusuri \"tidak bisa internet\"",
    alt: "Ilustrasi 3D langkah troubleshooting dari komputer ke gateway, ke internet, dan ke DNS",
    steps: [
      { title: "1. Cek fisik", text: "Pastikan kabel terpasang atau Wi-Fi tersambung dan lampu link menyala." },
      { title: "2. Cek alamat IP", text: "Lihat IP dengan ipconfig atau ip addr. Alamat 169.254.x.x berarti DHCP gagal. Pastikan ada gateway." },
      { title: "3. ping gateway", text: "Jika gateway menjawab, jaringan lokal beres." },
      { title: "4. ping alamat di internet", text: "Pakai alamat IP agar DNS tidak ikut diuji. Jika gagal, masalah ada di gateway atau ISP." },
      { title: "5. Uji DNS", text: "Jika ping IP berhasil tetapi nama gagal, periksa DNS dengan nslookup atau dig." },
    ],
  },
  pcie: {
    title: "Slot PCIe, lane, dan kartu yang dipasang",
    alt: "Ilustrasi 3D slot PCIe x1, x4, x8, x16 dengan kartu yang sesuai: Wi-Fi, adaptor SSD NVMe, kartu jaringan 10 GbE, dan kartu grafis, lalu grafik kecepatan dan konektor daya",
    steps: [
      { title: "Ukuran slot", text: "Slot PCIe berukuran x1, x4, x8, dan x16. Angkanya jumlah lane: makin panjang slot, makin banyak lane dan makin cepat." },
      { title: "Slot x1", text: "Slot terpendek, untuk kartu kecil seperti Wi-Fi, kartu suara, atau USB tambahan." },
      { title: "Slot x4", text: "Dipakai adaptor SSD NVMe dan kartu capture." },
      { title: "Slot x8", text: "Dipakai kartu jaringan 10 GbE dan kartu RAID atau HBA." },
      { title: "Slot x16", text: "Dipakai kartu grafis. Kartu ini yang terpanjang, tebal, dan berkipas. Kartu pendek boleh dipasang di slot lebih panjang, dan generasi PCIe saling kompatibel." },
      { title: "Kecepatan x16", text: "Per arah, sekitar 15,8 GB/s (PCIe 3.0), 31,5 GB/s (4.0), dan 63 GB/s (5.0)." },
      { title: "Daya", text: "Slot x16 menyuplai sampai 75 W. Kartu yang lebih haus daya memakai kabel PCIe 6-pin (75 W) atau 8-pin (150 W) dari PSU." },
    ],
  },

};

export const SCENE_OPTIONS = Object.entries(SCENES).map(([key, s]) => ({ key, title: s.title }));
