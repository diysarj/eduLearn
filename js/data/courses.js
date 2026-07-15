// data/courses.js
// Berisi data statis daftar mata kuliah (courses), dosen pengampu, deskripsi silabus, dan modul materi belajar.
const courses = [
  {
    id: "pemrograman-web-dasar",
    title: "Dasar Pemrograman Web",
    lecturer: "Dr. Baiq Liana Widiyanti",
    category: "Pemrograman",
    semester: "Genap 2025/2026",
    description: "Mata kuliah ini membahas fondasi dasar pembangunan aplikasi web dari sisi front-end. Mahasiswa akan mempelajari HTML5 untuk penstrukturan dokumen, CSS3 untuk memperindah tampilan menggunakan Flexbox, Grid, dan kerangka kerja modern, serta JavaScript untuk membuat halaman web menjadi interaktif dan dinamis.",
    modules: [
      {
        id: "m1",
        title: "Pengenalan HTML5",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 1: Pengenalan HTML5</h3>
          <p class="mb-4">HTML (HyperText Markup Language) adalah bahasa markup standar untuk membuat halaman web. HTML5 adalah standar terbaru yang membawa berbagai elemen semantik baru untuk penataan dokumen yang lebih baik.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Struktur Dasar HTML</h4>
          <pre class="bg-graybg p-4 rounded-input font-mono text-sm overflow-x-auto mb-4 text-nearblack border border-bordergray">
&lt;!DOCTYPE html&gt;
&lt;html lang="id"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Halaman Pertama Saya&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Halo Dunia!&lt;/h1&gt;
    &lt;p&gt;Ini adalah paragraf pertama saya di web.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Elemen Semantik Baru</h4>
          <p class="mb-4">HTML5 memperkenalkan elemen semantik seperti <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, dan <code>&lt;footer&gt;</code>. Elemen-elemen ini membantu mesin pencari (SEO) dan pembaca layar (accessibility) memahami struktur dokumen Anda secara logis.</p>
        `
      },
      {
        id: "m2",
        title: "Dasar CSS3 & Pemosisian",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 2: Dasar CSS3 & Pemosisian</h3>
          <p class="mb-4">CSS (Cascading Style Sheets) digunakan untuk mengatur gaya visual halaman web. Pada modul ini, kita akan mempelajari Box Model dan pemosisian layout menggunakan Flexbox.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Box Model</h4>
          <p class="mb-4">Setiap elemen HTML dianggap sebagai sebuah kotak (box). Box model terdiri dari: Content, Padding, Border, dan Margin.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Menggunakan Flexbox</h4>
          <p class="mb-4">Flexbox adalah model tata letak satu dimensi yang memudahkan kita menyusun elemen secara horizontal maupun vertikal.</p>
          <pre class="bg-graybg p-4 rounded-input font-mono text-sm overflow-x-auto mb-4 text-nearblack border border-bordergray">
.container {
    display: flex;
    justify-content: space-between; /* Distribusi horizontal */
    align-items: center;            /* Perataan vertikal */
}</pre>
        `
      },
      {
        id: "m3",
        title: "Logika Dasar JavaScript",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 3: Logika Dasar JavaScript</h3>
          <p class="mb-4">JavaScript adalah bahasa pemrograman yang berjalan di sisi klien (browser) untuk memberikan interaktivitas pada halaman web. Kita akan belajar variabel, tipe data, pengkondisian, dan perulangan.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Variabel & Operator</h4>
          <p class="mb-4">Deklarasikan variabel menggunakan <code>let</code> atau <code>const</code> untuk menjaga ruang lingkup variabel tetap bersih.</p>
          <pre class="bg-graybg p-4 rounded-input font-mono text-sm overflow-x-auto mb-4 text-nearblack border border-bordergray">
const namaKampus = "Universitas EduLearn";
let jumlahMahasiswa = 120;

if (jumlahMahasiswa > 100) {
    console.log("Kelas penuh di " + namaKampus);
}</pre>
        `
      },
      {
        id: "m4",
        title: "Manipulasi DOM (Document Object Model)",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 4: Manipulasi DOM</h3>
          <p class="mb-4">DOM adalah representasi struktur HTML halaman web yang dapat dimanipulasi dengan JavaScript. Kita dapat mengubah teks, gaya, atribut, bahkan mendengarkan event pengguna seperti klik tombol.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Mendapatkan Elemen & Event Listener</h4>
          <pre class="bg-graybg p-4 rounded-input font-mono text-sm overflow-x-auto mb-4 text-nearblack border border-bordergray">
const tombol = document.getElementById("btn-simpan");
const infoText = document.querySelector(".info-text");

tombol.addEventListener("click", () => {
    infoText.innerText = "Data berhasil disimpan!";
    infoText.style.color = "#149e61";
});</pre>
        `
      }
    ]
  },
  {
    id: "desain-ui-ux",
    title: "Desain Antarmuka & Pengalaman Pengguna",
    lecturer: "Dr. Irwan Handoko, M.T.",
    category: "Desain",
    semester: "Ganjil 2025/2026",
    description: "Mata kuliah ini memperkenalkan dasar-dasar perancangan antarmuka pengguna (UI) dan metodologi desain berorientasi pengguna (UX). Mahasiswa akan belajar cara melakukan riset pengguna, membuat persona, wireframing, merancang visual hi-fi yang estetik, dan melakukan pengujian kegunaan (usability testing).",
    modules: [
      {
        id: "m1",
        title: "Pengantar User Experience (UX)",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 1: Pengantar User Experience (UX)</h3>
          <p class="mb-4">UX berkaitan dengan bagaimana perasaan pengguna saat berinteraksi dengan produk digital Anda. UX yang baik haruslah berguna (useful), dapat digunakan (usable), dan menyenangkan (desirable).</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Proses Design Thinking</h4>
          <ol class="list-decimal pl-6 mb-4 space-y-2">
            <li><strong>Empathize</strong> — Pahami kebutuhan pengguna lewat wawancara/observasi.</li>
            <li><strong>Define</strong> — Rumuskan masalah utama berdasarkan temuan riset.</li>
            <li><strong>Ideate</strong> — Brainstorming solusi kreatif tanpa batas.</li>
            <li><strong>Prototype</strong> — Buat representasi nyata dari solusi (sketsa/wireframe/hi-fi).</li>
            <li><strong>Test</strong> — Uji coba prototipe ke pengguna asli untuk umpan balik.</li>
          </ol>
        `
      },
      {
        id: "m2",
        title: "Wireframing & Desain Visual (UI)",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 2: Wireframing & Desain Visual (UI)</h3>
          <p class="mb-4">Desain UI berfokus pada keindahan estetika dan keteraturan visual tata letak. Kita mulai dari wireframe (low-fidelity) untuk menyusun tata letak konten sebelum mewarnainya.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Prinsip Desain Visual</h4>
          <ul class="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Contrast</strong> — Menonjolkan elemen penting (seperti tombol CTA menggunakan warna Ungu Brand).</li>
            <li><strong>Alignment</strong> — Keteraturan posisi elemen untuk kestabilan visual.</li>
            <li><strong>Hierarchy</strong> — Penggunaan ukuran font yang berbeda untuk membedakan judul dan paragraf.</li>
            <li><strong>Whitespace</strong> — Ruang kosong agar desain tidak terasa padat dan sesak.</li>
          </ul>
        `
      },
      {
        id: "m3",
        title: "Prototyping & Usability Testing",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 3: Prototyping & Usability Testing</h3>
          <p class="mb-4">Prototipe interaktif memungkinkan kita mensimulasikan alur navigasi aplikasi sebelum mulai menulis baris kode. Setelah prototipe siap, kita melakukan Usability Testing.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Metodologi Usability Testing</h4>
          <p class="mb-4">Berikan pengguna tugas skenario (misalnya: "Coba daftarkan akun baru dan cari kelas pemrograman"). Amati perilaku mereka, di mana mereka bingung, dan catat masukan mereka untuk perbaikan iterasi berikutnya.</p>
        `
      }
    ]
  },
  {
    id: "basis-data-terdistribusi",
    title: "Sistem Basis Data Terdistribusi",
    lecturer: "Prof. Ahmad Dahlan",
    category: "Basis Data",
    semester: "Genap 2025/2026",
    description: "Mata kuliah tingkat lanjut yang fokus pada arsitektur penyimpanan data terdistribusi. Pembahasan mencakup partisi data (sharding), replikasi untuk toleransi kesalahan, konsistensi data (teorema CAP), transaksi terdistribusi, serta penggunaan basis data modern bertipe NoSQL.",
    modules: [
      {
        id: "m1",
        title: "Pengantar Basis Data NoSQL",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 1: Pengantar Basis Data NoSQL</h3>
          <p class="mb-4">NoSQL (Not Only SQL) dirancang untuk menyimpan data yang tidak terstruktur atau semi-terstruktur dengan skalabilitas horizontal tinggi.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Tipe-tipe NoSQL</h4>
          <ul class="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Document-based</strong> — Menyimpan data dalam format JSON/BSON (contoh: MongoDB).</li>
            <li><strong>Key-Value Store</strong> — Penyimpanan super cepat menggunakan pasangan kunci-nilai (contoh: Redis).</li>
            <li><strong>Column-family Store</strong> — Dioptimalkan untuk query baca data bervolume besar (contoh: Cassandra).</li>
            <li><strong>Graph Store</strong> — Untuk data yang saling terhubung erat (contoh: Neo4j).</li>
          </ul>
        `
      },
      {
        id: "m2",
        title: "Sharding & Replikasi Data",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 2: Sharding & Replikasi Data</h3>
          <p class="mb-4">Bagaimana cara menangani data berukuran petabyte? Kita membaginya ke beberapa server.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Sharding</h4>
          <p class="mb-4">Sharding adalah teknik memecah tabel basis data secara horizontal dan mendistribusikannya ke beberapa node server yang berbeda berdasarkan shard key.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Replikasi (Active-Passive vs Active-Active)</h4>
          <p class="mb-4">Menyalin data yang sama ke beberapa server untuk menjamin ketersediaan data (High Availability) apabila salah satu server mengalami kerusakan fisik.</p>
        `
      },
      {
        id: "m3",
        title: "Konsistensi Transaksi & Teorema CAP",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 3: Konsistensi Transaksi & Teorema CAP</h3>
          <p class="mb-4">Dalam sistem terdistribusi, kita tidak bisa mendapatkan semua hal sekaligus secara sempurna. Teorema CAP menjelaskan batasannya.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Teorema CAP</h4>
          <p class="mb-4">Sebuah sistem data terdistribusi hanya bisa menjamin maksimal <strong>dua dari tiga</strong> sifat berikut secara bersamaan:</p>
          <ul class="list-disc pl-6 mb-4 space-y-2">
            <li><strong>C (Consistency)</strong> — Setiap node membaca data terbaru yang sama pada waktu bersamaan.</li>
            <li><strong>A (Availability)</strong> — Setiap request mendapatkan response sukses/gagal tanpa jaminan data terbaru.</li>
            <li><strong>P (Partition Tolerance)</strong> — Sistem tetap beroperasi meski jaringan antar node terputus.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "rekayasa-perangkat-lunak",
    title: "Rekayasa Perangkat Lunak",
    lecturer: "Kurniawan Eka, M.Cs.",
    category: "Rekayasa",
    semester: "Ganjil 2025/2026",
    description: "Mata kuliah ini mempelajari siklus hidup pengembangan perangkat lunak (SDLC). Fokus pembelajaran diarahkan pada analisis kebutuhan, pemodelan sistem (UML), metodologi Agile/Scrum, manajemen kualitas, pengujian perangkat lunak, serta praktik integrasi dan pengantaran berkelanjutan (CI/CD).",
    modules: [
      {
        id: "m1",
        title: "Rekayasa Kebutuhan & SDLC",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 1: Rekayasa Kebutuhan & SDLC</h3>
          <p class="mb-4">Langkah awal sebelum membangun sistem adalah mendefinisikan kebutuhan sistem dengan jelas agar produk akhir tepat guna.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Jenis Kebutuhan (Requirements)</h4>
          <ul class="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Functional Requirement</strong> — Apa yang sistem harus lakukan (misal: "Sistem harus bisa mengautentikasi pengguna").</li>
            <li><strong>Non-Functional Requirement</strong> — Kriteria kualitas sistem (misal: "Sistem harus memuat halaman kurang dari 2 detik").</li>
          </ul>
        `
      },
      {
        id: "m2",
        title: "Metodologi Agile & Scrum",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 2: Metodologi Agile & Scrum</h3>
          <p class="mb-4">Metode pengembangan perangkat lunak modern yang mengedepankan adaptabilitas, kolaborasi tim yang erat, dan iterasi rilis produk yang cepat.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Kerangka Kerja Scrum</h4>
          <p class="mb-4">Scrum membagi pengerjaan dalam siklus waktu tetap berdurasi 1-4 minggu yang disebut <strong>Sprint</strong>. Elemen penting Scrum meliputi:</p>
          <ul class="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Product Backlog</strong> — Daftar fitur yang ingin dibangun.</li>
            <li><strong>Daily Standup</strong> — Pertemuan singkat harian (15 menit) untuk sinkronisasi tim.</li>
            <li><strong>Sprint Review & Retrospective</strong> — Evaluasi hasil kerja akhir Sprint dan cara kerja tim.</li>
          </ul>
        `
      },
      {
        id: "m3",
        title: "Pengujian Perangkat Lunak (Software Testing)",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 3: Pengujian Perangkat Lunak</h3>
          <p class="mb-4">Menguji kode program sangat penting untuk memastikan tidak ada bug sebelum diserahkan ke pengguna akhir.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Level Pengujian</h4>
          <ul class="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Unit Testing</strong> — Pengujian fungsi terkecil dari kode program secara terisolasi.</li>
            <li><strong>Integration Testing</strong> — Menguji interaksi gabungan beberapa modul/komponen.</li>
            <li><strong>System Testing / End-to-End</strong> — Menguji sistem secara utuh dari sudut pandang alur pengguna.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "jaringan-komputer",
    title: "Sistem Jaringan Komputer",
    lecturer: "Dr. Ir. Henry Saptono, M.T.",
    category: "Jaringan",
    semester: "Ganjil 2025/2026",
    description: "Mata kuliah ini membahas fondasi dasar sistem jaringan komputer dari pemodelan layer referensi hingga protokol komunikasi internet. Topik bahasan utama mencakup model OSI dan TCP/IP, teknik subnetting alamat IP, perancangan topologi Local Area Network (LAN), konfigurasi switch/router, serta dasar keamanan jaringan nirkabel.",
    modules: [
      {
        id: "m1",
        title: "Pengantar Layer OSI & Protokol TCP/IP",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 1: Pengantar Layer OSI & Protokol TCP/IP</h3>
          <p class="mb-4">Model OSI (Open Systems Interconnection) dan TCP/IP adalah arsitektur acuan standar komunikasi jaringan global. Memahami pembagian layer sangat penting untuk troubleshooting kesalahan jaringan.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">7 Layer OSI Model</h4>
          <ul class="list-disc pl-6 mb-4 space-y-2">
            <li><strong>7. Application Layer</strong> — Interface interaksi langsung pengguna (HTTP, FTP, SMTP).</li>
            <li><strong>6. Presentation Layer</strong> — Enkripsi, pemformatan, dan kompresi data (SSL/TLS, JPEG).</li>
            <li><strong>5. Session Layer</strong> — Mengontrol dialog komunikasi antar komputer.</li>
            <li><strong>4. Transport Layer</strong> — Pengiriman data end-to-end terpercaya (TCP, UDP).</li>
            <li><strong>3. Network Layer</strong> — Pengalamatan logis dan penentuan jalur routing paket data (IP, ICMP).</li>
            <li><strong>2. Data Link Layer</strong> — Pengalamatan fisik MAC address dan deteksi error data frame (Ethernet, Wi-Fi).</li>
            <li><strong>1. Physical Layer</strong> — Transmisi bit-bit data biner mentah melalui media fisik (kabel tembaga, fiber optik).</li>
          </ul>
        `
      },
      {
        id: "m2",
        title: "Subnetting & Alamat IP (IPv4)",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 2: Subnetting & Alamat IP (IPv4)</h3>
          <p class="mb-4">Subnetting adalah teknik membagi satu jaringan fisik besar menjadi beberapa sub-jaringan logis kecil (subnets) untuk meningkatkan efisiensi alokasi IP dan keamanan internal.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Classless Inter-Domain Routing (CIDR)</h4>
          <p class="mb-4">CIDR membuang pembagian kelas IP tradisional (A, B, C) demi pembagian yang dinamis menggunakan subnet mask prefiks slash (misal: /24, /26). Hal ini membantu meminimalisir pemborosan IP Address.</p>
          <pre class="bg-graybg p-4 rounded-input font-mono text-sm overflow-x-auto mb-4 text-nearblack border border-bordergray">
IP Address: 192.168.1.0/26
Subnet Mask: 255.255.255.192
Jumlah Subnet: 4 Jaringan
Host per Subnet: 62 Host yang dapat digunakan</pre>
        `
      },
      {
        id: "m3",
        title: "Protokol Routing & Switching",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 3: Protokol Routing & Switching</h3>
          <p class="mb-4">Switching menghubungkan komputer dalam satu jaringan lokal (LAN), sedangkan Routing meneruskan paket data lintas jaringan yang berbeda (WAN/Internet).</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Jenis Protokol Routing</h4>
          <ul class="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Static Routing</strong> — Rute jaringan dikonfigurasi manual oleh network administrator. Stabil dan aman untuk skala kecil.</li>
            <li><strong>Dynamic Routing</strong> — Router bertukar info rute secara otomatis menggunakan algoritma cerdas (OSPF, RIP, BGP).</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "pemrograman-mobile",
    title: "Pemrograman Aplikasi Mobile",
    lecturer: "Gita Indah, M.Kom.",
    category: "Pemrograman",
    semester: "Genap 2025/2026",
    description: "Mata kuliah ini mengajarkan pengembangan aplikasi perangkat bergerak (mobile apps) multiplatform menggunakan framework Flutter dan bahasa pemrograman Dart. Mahasiswa akan mempelajari tata letak widget interaktif, penanganan daur hidup aplikasi mobile, manajemen state aplikasi, integrasi dengan API eksternal, serta deployment aplikasi ke Google Play Store.",
    modules: [
      {
        id: "m1",
        title: "Pengenalan Dart & Framework Flutter",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 1: Pengenalan Dart & Framework Flutter</h3>
          <p class="mb-4">Flutter adalah framework UI buatan Google untuk membangun aplikasi multiplatform dari satu codebase tunggal. Flutter menggunakan bahasa Dart yang bertipe statis kuat.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Widget: Elemen Pembangunan Utama</h4>
          <p class="mb-4">Di Flutter, hampir semua elemen visual adalah Widget. Terdapat dua jenis widget utama:</p>
          <ul class="list-disc pl-6 mb-4 space-y-2">
            <li><strong>StatelessWidget</strong> — Widget statis yang tampilannya tidak pernah berubah setelah dirender (misal: Icon, Text biasa).</li>
            <li><strong>StatefulWidget</strong> — Widget dinamis yang tampilannya dapat diperbarui secara real-time berdasarkan event interaksi pengguna.</li>
          </ul>
        `
      },
      {
        id: "m2",
        title: "Manajemen State & Navigasi Mobile",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 2: Manajemen State & Navigasi Mobile</h3>
          <p class="mb-4">Manajemen State adalah teknik mengontrol perubahan data di aplikasi mobile secara terpusat agar UI sinkron di setiap halaman screen.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Provider & BLoC Pattern</h4>
          <p class="mb-4">Flutter menyediakan library manajemen state seperti <strong>Provider</strong> dan <strong>BLoC (Business Logic Component)</strong> untuk memisahkan antara logika bisnis kode Dart dengan representasi visual Widget UI.</p>
        `
      },
      {
        id: "m3",
        title: "Konektivitas Web API & Database Lokal",
        content: `
          <h3 class="text-xl font-bold mb-4 text-nearblack">Materi 3: Konektivitas Web API & Database Lokal</h3>
          <p class="mb-4">Aplikasi mobile modern perlu terhubung dengan server internet untuk sinkronisasi data melalui web service RESTful API.</p>
          <h4 class="text-lg font-semibold mb-2 text-nearblack">Melakukan Request HTTP</h4>
          <p class="mb-4">Gunakan package <code>http</code> di Dart untuk mengambil data berformat JSON dari server backend secara asinkronus (async/await).</p>
          <pre class="bg-graybg p-4 rounded-input font-mono text-sm overflow-x-auto mb-4 text-nearblack border border-bordergray">
Future&lt;List&lt;User&gt;&gt; fetchUsers() async {
  final response = await http.get(Uri.parse('https://api.kampus.ac.id/users'));
  if (response.statusCode == 200) {
    return parseUsers(response.body);
  } else {
    throw Exception('Gagal memuat data');
  }
}</pre>
        `
      }
    ]
  }
];

