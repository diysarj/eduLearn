// data/quizzes.js
// Berisi data statis pertanyaan, opsi pilihan ganda, dan kunci jawaban kuis modul serta ujian akhir semester (UAS).
const quizzes = {
  // Dasar Pemrograman Web
  "pemrograman-web-dasar-m1": [
    {
      question: "Apakah kepanjangan dari HTML?",
      options: [
        "Hyper Text Markup Language",
        "Hyperlinks and Text Markup Language",
        "Home Tool Markup Language",
        "Hyper Tool Management Language"
      ],
      answer: 0
    },
    {
      question: "Manakah tag HTML5 yang merupakan tag semantik untuk membungkus navigasi utama?",
      options: ["<navigation>", "<nav>", "<menu>", "<navbar>"],
      answer: 1
    },
    {
      question: "Karakter manakah yang digunakan untuk mengindikasikan tag penutup di HTML?",
      options: ["<", "/", "*", "^"],
      answer: 1
    },
    {
      question: "Di bagian manakah tag meta atau deskripsi halaman web diletakkan?",
      options: ["<body>", "<main>", "<head>", "<header>"],
      answer: 2
    },
    {
      question: "Elemen HTML5 mana yang paling tepat untuk mendefinisikan konten mandiri seperti postingan blog?",
      options: ["<section>", "<aside>", "<article>", "<div>"],
      answer: 2
    }
  ],
  "pemrograman-web-dasar-m2": [
    {
      question: "Apakah kepanjangan dari CSS?",
      options: [
        "Creative Style Sheets",
        "Cascading Style Sheets",
        "Computer Style Sheets",
        "Colorful Style Sheets"
      ],
      answer: 1
    },
    {
      question: "Urutan manakah yang benar untuk Box Model dari arah luar ke dalam?",
      options: [
        "Margin -> Border -> Padding -> Content",
        "Border -> Margin -> Padding -> Content",
        "Margin -> Padding -> Border -> Content",
        "Padding -> Border -> Margin -> Content"
      ],
      answer: 0
    },
    {
      question: "Properti CSS mana yang digunakan untuk mengubah warna teks suatu elemen?",
      options: ["text-color", "fgcolor", "color", "font-color"],
      answer: 2
    },
    {
      question: "Bagaimana cara membuat elemen container menjadi flexbox?",
      options: [
        "display: flexbox;",
        "display: flex;",
        "position: flex;",
        "align: flex;"
      ],
      answer: 1
    },
    {
      question: "Properti Flexbox mana yang digunakan untuk menyejajarkan item secara vertikal dalam container flex?",
      options: ["justify-content", "align-items", "flex-direction", "align-content"],
      answer: 1
    }
  ],
  "pemrograman-web-dasar-m3": [
    {
      question: "Bagaimana cara mendeklarasikan variabel yang nilainya tidak dapat diubah (konstan) di JavaScript?",
      options: ["var", "let", "const", "constant"],
      answer: 2
    },
    {
      question: "Manakah dari berikut yang merupakan tipe data primitif di JavaScript?",
      options: ["Array", "Object", "String", "Function"],
      answer: 2
    },
    {
      question: "Bagaimana penulisan operator perbandingan untuk membandingkan nilai DAN tipe data sekaligus?",
      options: ["==", "===", "=", "!="],
      answer: 1
    },
    {
      question: "Manakah sintaks yang benar untuk menulis kondisi 'jika x sama dengan 5'?",
      options: ["if (x = 5)", "if x = 5 then", "if (x == 5)", "if (x === 5)"],
      answer: 3
    },
    {
      question: "Fungsi manakah yang digunakan untuk menulis pesan langsung ke konsol browser?",
      options: ["console.print()", "console.log()", "console.write()", "console.output()"],
      answer: 1
    }
  ],
  "pemrograman-web-dasar-m4": [
    {
      question: "Apa singkatan dari DOM?",
      options: [
        "Document Object Model",
        "Data Object Management",
        "Digital Outline Model",
        "Document Oriented Module"
      ],
      answer: 0
    },
    {
      question: "Metode mana yang digunakan untuk mengambil satu elemen berdasarkan ID uniknya?",
      options: [
        "document.getElementsByClassName()",
        "document.querySelector()",
        "document.getElementById()",
        "document.getElementByTagName()"
      ],
      answer: 2
    },
    {
      question: "Bagaimana cara menambahkan event listener ketika tombol diklik?",
      options: [
        "tombol.onClick(fungsi)",
        "tombol.addEventListener('click', fungsi)",
        "tombol.listen('click', fungsi)",
        "tombol.setEvent('click', fungsi)"
      ],
      answer: 1
    },
    {
      question: "Properti mana yang digunakan untuk mengubah isi teks di dalam suatu elemen HTML?",
      options: ["textContent", "innerHTML", "text", "value"],
      answer: 0
    },
    {
      question: "Bagaimana cara mengubah gaya warna latar belakang suatu elemen menjadi merah lewat DOM?",
      options: [
        "element.style.background = 'red'",
        "element.color.background = 'red'",
        "element.style.backgroundColor = 'red'",
        "element.setAttribute('color', 'red')"
      ],
      answer: 2
    }
  ],

  // Desain Antarmuka & Pengalaman Pengguna (UI/UX)
  "desain-ui-ux-m1": [
    {
      question: "Manakah urutan tahapan yang benar dalam proses Design Thinking?",
      options: [
        "Define -> Empathize -> Prototype -> Ideate -> Test",
        "Empathize -> Define -> Ideate -> Prototype -> Test",
        "Empathize -> Ideate -> Define -> Prototype -> Test",
        "Define -> Empathize -> Ideate -> Prototype -> Test"
      ],
      answer: 1
    },
    {
      question: "Apa tujuan utama dari tahap 'Empathize' dalam Design Thinking?",
      options: [
        "Membuat gambar wireframe",
        "Menguji prototipe ke pengguna",
        "Memahami kebutuhan, perasaan, dan keluhan pengguna",
        "Memilih teknologi backend"
      ],
      answer: 2
    },
    {
      question: "Apa yang dimaksud dengan 'User Persona'?",
      options: [
        "Representasi fiktif dari target pengguna ideal",
        "Foto profil pengguna di aplikasi",
        "Karakteristik kepribadian tim pengembang",
        "Akun admin sistem"
      ],
      answer: 0
    },
    {
      question: "Mengapa tahap 'Define' penting dalam perancangan produk?",
      options: [
        "Untuk menentukan warna brand",
        "Untuk merumuskan masalah nyata pengguna yang akan diselesaikan",
        "Untuk menulis spesifikasi kode program",
        "Untuk menghitung estimasi biaya proyek"
      ],
      answer: 1
    },
    {
      question: "Aspek UX mana yang merujuk pada kemudahan pengguna dalam mempelajari dan menggunakan produk?",
      options: ["Desirability", "Usefulness", "Usability", "Credibility"],
      answer: 2
    }
  ],
  "desain-ui-ux-m2": [
    {
      question: "Apa perbedaan mendasar antara Wireframe (Lo-Fi) dan Mockup (Hi-Fi)?",
      options: [
        "Wireframe memiliki warna lengkap, Mockup hanya abu-abu",
        "Wireframe berfokus pada layout & struktur tanpa detail visual, Mockup menampilkan desain visual final",
        "Wireframe hanya bisa digambar di kertas, Mockup hanya di Figma",
        "Wireframe memiliki interaksi klik, Mockup statis"
      ],
      answer: 1
    },
    {
      question: "Prinsip desain visual 'Contrast' digunakan untuk apa?",
      options: [
        "Memastikan semua elemen memiliki ukuran yang sama persis",
        "Menghilangkan semua ruang kosong di halaman",
        "Mengarahkan perhatian pengguna ke elemen penting seperti tombol CTA",
        "Memadukan semua warna menjadi satu jenis warna"
      ],
      answer: 2
    },
    {
      question: "Apakah yang dimaksud dengan 'Whitespace' dalam desain antarmuka?",
      options: [
        "Halaman kosong karena error",
        "Ruang kosong di sekitar elemen desain untuk estetika dan keterbacaan",
        "Tombol berwarna putih",
        "Bagian background yang tidak sengaja terhapus"
      ],
      answer: 1
    },
    {
      question: "Prinsip 'Hierarchy' dalam tipografi UI dapat dicapai melalui...",
      options: [
        "Membedakan ukuran, ketebalan, dan warna font antara judul dan isi teks",
        "Menggunakan jenis font yang sama dengan ukuran yang sama",
        "Menulis semua teks menggunakan huruf kapital",
        "Menghindari penggunaan teks sekunder"
      ],
      answer: 0
    },
    {
      question: "Warna yang digunakan untuk menarik perhatian utama pengguna pada tombol aksi disebut...",
      options: ["Secondary Color", "Neutral Color", "Semantic Color", "Primary/Brand Color"],
      answer: 3
    }
  ],
  "desain-ui-ux-m3": [
    {
      question: "Apa tujuan utama dari membuat Prototipe (Prototype)?",
      options: [
        "Untuk menghasilkan kode CSS secara otomatis",
        "Untuk mensimulasikan alur navigasi dan interaksi sebelum ditulis dalam kode program",
        "Untuk menyimpan data pengguna di database",
        "Untuk mendaftarkan domain website"
      ],
      answer: 1
    },
    {
      question: "Dalam pengujian Usability Testing, apa tugas dari moderator/penguji?",
      options: [
        "Mengajari pengguna cara memakai tombol",
        "Mengamati perilaku pengguna dan mencatat hambatan yang mereka hadapi tanpa memandu jawaban",
        "Mengisi kuesioner mewakili pengguna",
        "Menulis kode perbaikan secara langsung"
      ],
      answer: 1
    },
    {
      question: "Metrik keberhasilan dalam Usability Testing yang mengukur durasi pengerjaan tugas disebut...",
      options: ["Satisfaction rate", "Task Completion Time", "Error rate", "Suspicion index"],
      answer: 1
    },
    {
      question: "Apa yang dimaksud dengan 'Usability Testing'?",
      options: [
        "Menguji apakah server database dapat menangani beban request",
        "Menguji antarmuka aplikasi kepada pengguna nyata untuk mengukur kemudahan pemakaian",
        "Menguji performa kecepatan load script JavaScript",
        "Mencari celah keamanan enkripsi password"
      ],
      answer: 1
    },
    {
      question: "Feedback yang diperoleh dari pengguna saat Usability Testing sebaiknya digunakan untuk...",
      options: [
        "Mengabaikan keluhan karena selera pengguna berbeda-beda",
        "Melakukan iterasi dan perbaikan desain antarmuka",
        "Mencari kesalahan developer",
        "Menuntut desainer agar bekerja lebih keras"
      ],
      answer: 1
    }
  ],

  // Sistem Basis Data Terdistribusi
  "basis-data-terdistribusi-m1": [
    {
      question: "Manakah di bawah ini yang merupakan kepanjangan NoSQL yang tepat?",
      options: ["No SQL at all", "Not Only SQL", "New Online SQL", "Network Oriented SQL"],
      answer: 1
    },
    {
      question: "MongoDB merupakan jenis basis data NoSQL yang bertipe...",
      options: ["Key-Value Store", "Graph Database", "Document Store", "Wide-Column Store"],
      answer: 2
    },
    {
      question: "Redis sangat populer digunakan untuk caching cepat karena datanya disimpan di memori utama (RAM). Tipe NoSQL Redis adalah...",
      options: ["Column-family", "Key-Value Store", "Graph Database", "Document Store"],
      answer: 1
    },
    {
      question: "Basis data NoSQL yang paling cocok untuk memodelkan hubungan pertemanan di media sosial adalah...",
      options: ["Document Store", "Wide-Column Store", "Graph Database", "Key-Value Store"],
      answer: 2
    },
    {
      question: "Apa keunggulan utama arsitektur NoSQL dibanding RDBMS tradisional dalam hal penanganan data?",
      options: [
        "Menjamin konsistensi ACID 100% setiap saat",
        "Skalabilitas horizontal yang mudah dan fleksibilitas skema data",
        "Menggunakan query SELECT JOIN yang kompleks secara native",
        "Lebih hemat memori penyimpanan"
      ],
      answer: 1
    }
  ],
  "basis-data-terdistribusi-m2": [
    {
      question: "Apa yang dimaksud dengan Sharding secara horizontal dalam basis data?",
      options: [
        "Membagi kolom-kolom tabel ke server yang berbeda",
        "Menyalin seluruh data ke server cadangan secara real-time",
        "Membagi baris-baris data ke dalam beberapa partisi node server berdasarkan shard key",
        "Melakukan kompresi data agar muat di satu server"
      ],
      answer: 2
    },
    {
      question: "Apa tujuan utama dari Replikasi Data dalam sistem terdistribusi?",
      options: [
        "Mengurangi kapasitas penyimpanan total",
        "Menjamin ketersediaan data (Availability) dan toleransi kesalahan (Fault Tolerance)",
        "Mempercepat penulisan data baru (Write operation)",
        "Menyederhanakan struktur tabel database"
      ],
      answer: 1
    },
    {
      question: "Replikasi tipe 'Active-Passive' (Master-Slave) biasanya digunakan untuk...",
      options: [
        "Menulis data ke semua node sekaligus",
        "Menulis hanya ke master node, lalu disinkronisasikan ke slave node untuk dibaca (Read scaling)",
        "Menghilangkan master server",
        "Membagikan data secara acak"
      ],
      answer: 1
    },
    {
      question: "Apa risiko utama dari teknik Sharding database?",
      options: [
        "Query lintas shard menjadi lambat dan kompleks",
        "Sistem tidak bisa melakukan backup sama sekali",
        "Semua node harus memiliki kapasitas RAM yang identik",
        "Data akan otomatis terhapus jika shard key salah"
      ],
      answer: 0
    },
    {
      question: "Shard Key adalah...",
      options: [
        "Kunci fisik server database",
        "Kolom penentu ke node mana baris data tertentu akan disimpan",
        "Metode enkripsi file basis data",
        "Password akses database administrator"
      ],
      answer: 1
    }
  ],
  "basis-data-terdistribusi-m3": [
    {
      question: "Apa kepanjangan dari huruf C, A, P pada Teorema CAP?",
      options: [
        "Consistency, Availability, Partition Tolerance",
        "Concurrency, Accessibility, Performance",
        "Consistency, Availability, Performance",
        "Caching, Availability, Partition Tolerance"
      ],
      answer: 0
    },
    {
      question: "Menurut Teorema CAP, apa yang harus dikorbankan jika terjadi Partition (P) pada jaringan basis data terdistribusi?",
      options: [
        "Harus memilih antara Konsistensi (C) atau Ketersediaan (A)",
        "Kedua sifat C dan A harus dikorbankan sekaligus",
        "Sistem harus dimatikan total",
        "Tidak ada yang dikorbankan, sistem berjalan normal"
      ],
      answer: 0
    },
    {
      question: "Sistem basis data terdistribusi yang menjamin 'Consistency' (C) tinggi berarti...",
      options: [
        "Setiap node selalu merespon dengan cepat meskipun datanya kedaluwarsa",
        "Setiap node membaca data terbaru yang sama secara konsisten di waktu yang sama",
        "Sistem dapat menampung miliaran transaksi per detik",
        "Data disimpan dalam bentuk file teks biasa"
      ],
      answer: 1
    },
    {
      question: "Model transaksi ACID biasanya digantikan oleh model BASE pada sistem NoSQL terdistribusi. BASE kepanjangan dari...",
      options: [
        "Basically Available, Soft state, Eventual consistency",
        "Backup Archive, Security, Encryption",
        "Basic ACID, Simple Execution",
        "Batching, Sharding, Eventual consistency"
      ],
      answer: 0
    },
    {
      question: "Eventual Consistency berarti...",
      options: [
        "Data tidak akan pernah konsisten antar node",
        "Data langsung konsisten di seluruh node dalam waktu 0 milidetik",
        "Data lambat laun akan konsisten di seluruh node jika tidak ada update baru",
        "Data hanya konsisten jika diakses oleh admin"
      ],
      answer: 2
    }
  ],

  // Rekayasa Perangkat Lunak
  "rekayasa-perangkat-lunak-m1": [
    {
      question: "Apakah kepanjangan dari SDLC?",
      options: [
        "Software Development Life Cycle",
        "System Design Logical Component",
        "Software Delivery Line Core",
        "Structured Database Life Cycle"
      ],
      answer: 0
    },
    {
      question: "Pernyataan 'Sistem harus memuat halaman dashboard di bawah 1.5 detik' termasuk jenis kebutuhan...",
      options: [
        "Functional Requirement",
        "Non-Functional Requirement",
        "Domain Requirement",
        "User Requirement"
      ],
      answer: 1
    },
    {
      question: "Pernyataan 'Pengguna dapat mengekspor laporan nilai ke format PDF' termasuk jenis kebutuhan...",
      options: [
        "Functional Requirement",
        "Non-Functional Requirement",
        "Business Goal",
        "System Constraint"
      ],
      answer: 0
    },
    {
      question: "Tahapan SDLC di mana tim melakukan penulisan kode program aktual berdasarkan dokumen desain adalah...",
      options: ["Analysis", "Design", "Implementation / Coding", "Testing"],
      answer: 2
    },
    {
      question: "Metode SDLC tradisional yang sifatnya sekuensial dan kaku dari atas ke bawah disebut...",
      options: ["Agile", "Scrum", "Waterfall", "DevOps"],
      answer: 2
    }
  ],
  "rekayasa-perangkat-lunak-m2": [
    {
      question: "Agile Manifesto lebih menekankan aspek manakah dibanding proses dan alat kerja?",
      options: [
        "Kontrak kerja formal",
        "Dokumentasi komprehensif",
        "Rencana kerja yang kaku",
        "Individu dan interaksi tim"
      ],
      answer: 3
    },
    {
      question: "Dalam kerangka kerja Scrum, berapa lama durasi standar satu siklus Sprint?",
      options: [
        "1 sampai 4 minggu",
        "1 sampai 6 bulan",
        "1 tahun",
        "1 sampai 3 hari"
      ],
      answer: 0
    },
    {
      question: "Siapa yang bertanggung jawab mengelola dan memprioritaskan Product Backlog dalam tim Scrum?",
      options: ["Scrum Master", "Product Owner", "Development Team", "Project Manager"],
      answer: 1
    },
    {
      question: "Apa tujuan dari pertemuan 'Daily Standup'?",
      options: [
        "Melaporkan kesalahan anggota tim ke manajemen",
        "Koordinasi harian tim untuk sinkronisasi progres, rencana hari ini, dan hambatan",
        "Melakukan demo fitur baru ke klien",
        "Menulis kode bersama-sama secara berpasangan"
      ],
      answer: 1
    },
    {
      question: "Pertemuan di akhir Sprint untuk mengevaluasi internal kerja tim dan mencari perbaikan cara kerja disebut...",
      options: ["Sprint Review", "Sprint Planning", "Sprint Retrospective", "Daily Scrum"],
      answer: 2
    }
  ],
  "rekayasa-perangkat-lunak-m3": [
    {
      question: "Pengujian yang dilakukan untuk memverifikasi unit kode terkecil (seperti fungsi atau method) secara terpisah disebut...",
      options: ["Integration Testing", "Unit Testing", "System Testing", "Acceptance Testing"],
      answer: 1
    },
    {
      question: "Pengujian yang berfokus pada fungsionalitas aplikasi tanpa melihat atau mengetahui struktur kode internal program disebut...",
      options: ["White Box Testing", "Black Box Testing", "Gray Box Testing", "Unit Testing"],
      answer: 1
    },
    {
      question: "Apa tujuan dari melakukan Regression Testing?",
      options: [
        "Menghapus seluruh baris kode lama",
        "Memastikan perubahan kode baru tidak merusak atau memunculkan bug pada fitur lama yang sudah berfungsi",
        "Mengukur kecepatan akses database",
        "Menguji antarmuka di berbagai ukuran layar"
      ],
      answer: 1
    },
    {
      question: "Pengujian UAT (User Acceptance Testing) biasanya dilakukan oleh siapa?",
      options: ["Klien/Pengguna Akhir", "Database Administrator", "Security Engineer", "Junior Developer"],
      answer: 0
    },
    {
      question: "Sistem otomatisasi yang menguji kode setiap kali ada perubahan/commit baru ke repositori disebut...",
      options: ["Manual Deployment", "Continuous Integration (CI)", "Virtualization", "Load Balancing"],
      answer: 1
    }
  ],
  "jaringan-komputer-m1": [
    {
      question: "Model referensi OSI terdiri dari berapa layer?",
      options: ["4 Layer", "5 Layer", "7 Layer", "8 Layer"],
      answer: 2
    },
    {
      question: "Protokol HTTP, FTP, dan SMTP bekerja pada layer OSI yang mana?",
      options: ["Presentation Layer", "Session Layer", "Transport Layer", "Application Layer"],
      answer: 3
    },
    {
      question: "Manakah protokol di bawah ini yang mengirimkan data tanpa menjamin keandalan pengiriman (connectionless)?",
      options: ["TCP", "UDP", "HTTP", "FTP"],
      answer: 1
    },
    {
      question: "Layer OSI yang bertanggung jawab atas pengalamatan logis seperti IP Address adalah...",
      options: ["Network Layer", "Data Link Layer", "Physical Layer", "Transport Layer"],
      answer: 0
    },
    {
      question: "Kabel UTP dan Fiber Optic beroperasi pada layer mana?",
      options: ["Data Link Layer", "Physical Layer", "Network Layer", "Transport Layer"],
      answer: 1
    }
  ],
  "jaringan-komputer-m2": [
    {
      question: "Subnet mask default untuk IP Address kelas C adalah...",
      options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
      answer: 2
    },
    {
      question: "Berapa banyak host IP yang dapat digunakan pada subnet mask prefiks /24?",
      options: ["254 host", "256 host", "126 host", "512 host"],
      answer: 0
    },
    {
      question: "Metode notasi pengalamatan IP dinamis menggunakan slash (misal /24) disebut...",
      options: ["Classful Addressing", "MAC Addressing", "CIDR (Classless Inter-Domain Routing)", "DNS Protocol"],
      answer: 2
    },
    {
      question: "IP Address 192.168.1.1 termasuk dalam kategori kelas...",
      options: ["Kelas A", "Kelas B", "Kelas C", "Kelas D"],
      answer: 2
    },
    {
      question: "Tujuan utama dari teknik subnetting adalah...",
      options: ["Mempercepat koneksi internet", "Membagi jaringan fisik menjadi sub-jaringan logis yang lebih kecil", "Mengubah IP publik menjadi IP privat", "Menghubungkan printer ke jaringan"],
      answer: 1
    }
  ],
  "jaringan-komputer-m3": [
    {
      question: "Manakah perangkat jaringan yang berfungsi menghubungkan beberapa komputer di dalam LAN yang sama?",
      options: ["Router", "Switch", "Modem", "Repeater"],
      answer: 1
    },
    {
      question: "Protokol routing dinamis yang digunakan untuk routing berskala global antar autonomous system (AS) di internet adalah...",
      options: ["RIP", "OSPF", "BGP", "EIGRP"],
      answer: 2
    },
    {
      question: "Apa perbedaan utama antara routing statis dan dinamis?",
      options: [
        "Routing statis otomatis berubah jika kabel putus",
        "Routing statis dikonfigurasi manual, sedangkan routing dinamis bertukar informasi rute secara otomatis",
        "Routing dinamis tidak memerlukan router fisik",
        "Routing statis hanya untuk jaringan nirkabel"
      ],
      answer: 1
    },
    {
      question: "Perangkat yang bertugas meneruskan paket data antar jaringan yang berbeda segmen IP adalah...",
      options: ["Hub", "Switch", "Router", "Bridge"],
      answer: 2
    },
    {
      question: "Protokol routing dinamis OSPF menentukan rute terbaik berdasarkan...",
      options: ["Jumlah lompatan (hop count)", "Biaya link bandwidth (cost)", "Waktu konfigurasi", "Jumlah host tersambung"],
      answer: 1
    }
  ],
  "pemrograman-mobile-m1": [
    {
      question: "Bahasa pemrograman utama yang digunakan untuk membuat aplikasi menggunakan framework Flutter adalah...",
      options: ["Java", "Kotlin", "Swift", "Dart"],
      answer: 3
    },
    {
      question: "Widget Flutter yang tampilannya tidak berubah setelah dibuat adalah...",
      options: ["StatefulWidget", "StatelessWidget", "DynamicWidget", "MutableWidget"],
      answer: 1
    },
    {
      question: "Fungsi utama dari StatelessWidget adalah...",
      options: [
        "Mendefinisikan UI statis yang tidak memiliki kondisi internal (state)",
        "Menghubungkan aplikasi ke internet",
        "Mengubah nilai variabel secara real-time di UI",
        "Menyimpan data di memori internal ponsel"
      ],
      answer: 0
    },
    {
      question: "Framework Flutter dikembangkan oleh perusahaan...",
      options: ["Facebook", "Microsoft", "Google", "Apple"],
      answer: 2
    },
    {
      question: "Metode utama untuk menjalankan aplikasi Flutter pertama kali dari file main.dart adalah...",
      options: ["runApp()", "startApp()", "execute()", "initFlutter()"],
      answer: 0
    }
  ],
  "pemrograman-mobile-m2": [
    {
      question: "Tujuan utama manajemen state pada pemrograman mobile adalah...",
      options: [
        "Mempercepat waktu kompilasi kode",
        "Mengontrol perubahan data terpusat dan menyinkronkan tampilan UI secara konsisten",
        "Menghubungkan aplikasi ke Play Store",
        "Mengamankan database lokal SQLite"
      ],
      answer: 1
    },
    {
      question: "Manakah package manajemen state yang paling umum disarankan untuk tingkat dasar di Flutter?",
      options: ["Redux", "Provider", "Retrofit", "Lottie"],
      answer: 1
    },
    {
      question: "Di Flutter, widget Navigator digunakan untuk...",
      options: ["Melacak GPS pengguna", "Mengatur rute perpindahan antarscreen (navigasi)", "Menghubungkan ke API eksternal", "Mengatur orientasi layar"],
      answer: 1
    },
    {
      question: "Fungsi method 'setState()' pada StatefulWidget adalah...",
      options: [
        "Menghapus state dari memori",
        "Memberitahu framework bahwa keadaan internal objek telah berubah dan memicu render ulang (rebuild) UI",
        "Membuka database sqlite",
        "Menghentikan jalannya aplikasi"
      ],
      answer: 1
    },
    {
      question: "Arsitektur BLoC memisahkan kode UI dengan logika bisnis menggunakan konsep...",
      options: ["Direct pointer references", "Streams dan Sinks", "Global variables", "Inline style sheets"],
      answer: 1
    }
  ],
  "pemrograman-mobile-m3": [
    {
      question: "Untuk melakukan request HTTP di Dart, package resmi yang biasa digunakan adalah...",
      options: ["http", "json_serializable", "path_provider", "shared_preferences"],
      answer: 0
    },
    {
      question: "Format data standar yang paling sering diterima dari Web API RESTful saat ini adalah...",
      options: ["XML", "CSV", "JSON", "YAML"],
      answer: 2
    },
    {
      question: "Mengapa koneksi ke Web API harus dijalankan secara asinkronus (async/await)?",
      options: [
        "Agar aplikasi tidak membeku (freeze) saat menunggu respon dari server internet",
        "Agar kode lebih panjang dan sulit dibaca",
        "Agar server internet tidak down",
        "Karena library dart mengharuskan tanpa alasan khusus"
      ],
      answer: 0
    },
    {
      question: "Manakah database relasional lokal yang biasa ditanam di dalam aplikasi mobile untuk penyimpanan offline terstruktur?",
      options: ["MongoDB", "PostgreSQL", "SQLite", "Firebase Firestore"],
      answer: 2
    },
    {
      question: "Status code HTTP yang menandakan bahwa request berhasil adalah...",
      options: ["404", "500", "200", "403"],
      answer: 2
    }
  ]
};

const exams = [
  {
    id: "pemrograman-web-dasar-uas",
    title: "UAS Dasar Pemrograman Web",
    courseId: "pemrograman-web-dasar",
    duration: 15, // 15 minutes for testing efficiency
    questions: [
      {
        question: "Tag HTML mana yang digunakan untuk membuat baris baru?",
        options: ["<break>", "<lb>", "<br>", "<newline>"],
        answer: 2
      },
      {
        question: "Bagaimana cara membuat link ke halaman web lain di HTML?",
        options: [
          "<a href='url'>Teks</a>",
          "<a url='url'>Teks</a>",
          "<a>url</a>",
          "<link src='url'>Teks</link>"
        ],
        answer: 0
      },
      {
        question: "Selector CSS mana yang digunakan untuk menargetkan elemen dengan id='header'?",
        options: [".header", "#header", "*header", "header"],
        answer: 1
      },
      {
        question: "Properti CSS mana yang mengontrol ukuran teks?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        answer: 2
      },
      {
        question: "Bagaimana menulis array di JavaScript yang benar?",
        options: [
          "const mhs = (1:'Budi', 2:'Susi')",
          "const mhs = ['Budi', 'Susi']",
          "const mhs = 'Budi', 'Susi'",
          "const mhs = {'Budi', 'Susi'}"
        ],
        answer: 1
      },
      {
        question: "Bagaimana cara memanggil fungsi bernama 'hitungNilai'?",
        options: [
          "call hitungNilai()",
          "hitungNilai()",
          "execute hitungNilai()",
          "run.hitungNilai"
        ],
        answer: 1
      },
      {
        question: "Bagaimana cara menulis komentar satu baris di kode JavaScript?",
        options: ["// Ini komentar", "' Ini komentar", "<!-- Ini komentar -->", "/* Ini komentar */"],
        answer: 0
      },
      {
        question: "Metode DOM mana yang digunakan untuk mengubah kelas CSS suatu elemen?",
        options: [
          "element.style.class = 'aktif'",
          "element.classList.add('aktif')",
          "element.setClass('aktif')",
          "element.attribute.class = 'aktif'"
        ],
        answer: 1
      },
      {
        question: "Manakah tag semantik HTML5 yang biasanya diletakkan di bagian paling bawah halaman?",
        options: ["<bottom>", "<end>", "<footer>", "<section>"],
        answer: 2
      },
      {
        question: "Bagaimana memformat properti margin atas 20px dan bawah 10px secara singkat di CSS?",
        options: [
          "margin: 20px 0 10px 0;",
          "margin: 20px 10px;",
          "margin-top-bottom: 20px 10px;",
          "margin: 20px 0px 10px 0px;"
        ],
        answer: 0
      }
    ]
  },
  {
    id: "desain-ui-ux-uas",
    title: "UAS Desain Antarmuka & Pengalaman Pengguna",
    courseId: "desain-ui-ux",
    duration: 20,
    questions: [
      {
        question: "Manakah di bawah ini yang merupakan tujuan utama dari desain UI/UX?",
        options: [
          "Membuat aplikasi berukuran kecil agar hemat memori",
          "Menyediakan sistem keamanan enkripsi data tingkat tinggi",
          "Menciptakan antarmuka yang indah serta memudahkan pengguna mencapai tujuannya dengan efisien",
          "Menampilkan baris kode pemrograman yang rapi di browser"
        ],
        answer: 2
      },
      {
        question: "Metode pengelompokan informasi secara visual yang memudahkan mata pembaca menyapu halaman disebut...",
        options: ["Visual Hierarchy", "Color Wheel", "Grid System", "Responsive Layout"],
        answer: 0
      },
      {
        question: "Tahapan Design Thinking yang dilakukan setelah membuat ide solusi (Ideate) adalah...",
        options: ["Define", "Empathize", "Prototype", "Test"],
        answer: 2
      },
      {
        question: "Apa kegunaan utama dari 'Grid System' dalam desain layout UI?",
        options: [
          "Membuat desain lebih berwarna-warni",
          "Menjaga konsistensi kelurusan (alignment) dan struktur antar elemen antarmuka",
          "Mengurangi ukuran file gambar",
          "Membantu melacak lokasi GPS pengguna"
        ],
        answer: 1
      },
      {
        question: "Apa istilah bagi elemen tombol yang mengarahkan pengguna melakukan aksi utama di halaman web (misal: 'Daftar Sekarang')?",
        options: ["Secondary Button", "Call to Action (CTA)", "Toggle Switch", "Breadcrumb"],
        answer: 1
      },
      {
        question: "Aspek kegunaan yang mengukur seberapa cepat pengguna dapat menyelesaikan tugas saat pertama kali menggunakan sistem adalah...",
        options: ["Efficiency", "Memorability", "Learnability", "Errors rate"],
        answer: 2
      },
      {
        question: "Mockup (High-Fidelity) adalah...",
        options: [
          "Gambar kasar di atas kertas buram",
          "Desain visual statis yang sangat mendekati tampilan produk final lengkap dengan warna, teks, dan ikon",
          "Prototipe yang sudah ditambahi database server",
          "Kerangka diagram alur logika pemrograman"
        ],
        answer: 1
      },
      {
        question: "Pengujian kegunaan di mana pengguna diminta berpikir keras secara verbal tentang apa yang mereka rasakan saat memakai sistem disebut...",
        options: ["A/B Testing", "Card Sorting", "Think-Aloud Protocol", "Heuristic Evaluation"],
        answer: 2
      },
      {
        question: "Elemen navigasi kecil yang menunjukkan posisi hierarki halaman saat ini di dalam website disebut...",
        options: ["Side Navigation", "Breadcrumbs", "Pagination", "Footer Links"],
        answer: 1
      },
      {
        question: "Apa tujuan utama dilakukannya riset pengguna (User Research) sebelum mendesain UI?",
        options: [
          "Menentukan bayaran tim desainer",
          "Memvalidasi asumsi desainer terhadap kebutuhan riil pengguna",
          "Mencari library CSS yang paling bagus",
          "Memenuhi jam kerja wajib kantor"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "basis-data-terdistribusi-uas",
    title: "UAS Sistem Basis Data Terdistribusi",
    courseId: "basis-data-terdistribusi",
    duration: 15,
    questions: [
      {
        question: "Manakah di bawah ini yang merupakan keuntungan dari sistem database terdistribusi?",
        options: [
          "Struktur tabel menjadi sangat kaku",
          "Toleransi kesalahan (Fault tolerance) dan ketersediaan data yang lebih tinggi",
          "Tidak memerlukan koneksi jaringan internet",
          "Menjamin transaksi ACID terpusat yang sangat cepat"
        ],
        answer: 1
      },
      {
        question: "Pilihan arsitektur yang mengutamakan Consistency (C) dan Partition Tolerance (P) pada teorema CAP berarti mengorbankan...",
        options: ["Availability", "Concurrency", "Performance", "Security"],
        answer: 0
      },
      {
        question: "Jika data basis data dibagi berdasarkan rentang nilai tertentu (misal: ID 1-1000 ke Server A, 1001-2000 ke Server B), metode sharding ini disebut...",
        options: ["Hash-based Sharding", "Range-based Sharding", "Directory-based Sharding", "Vertical Sharding"],
        answer: 1
      },
      {
        question: "Bagaimanakah NoSQL menangani struktur data yang sering berubah-ubah dibanding SQL tradisional?",
        options: [
          "Harus melakukan ALTER TABLE setiap kali kolom berubah",
          "NoSQL memiliki skema dinamis (schema-less) sehingga data baru dapat langsung ditambahkan tanpa migrasi ketat",
          "Menolak penyimpanan data jika format tidak seragam",
          "Mengharuskan konversi data ke XML terlebih dahulu"
        ],
        answer: 1
      },
      {
        question: "Apa peran 'ZooKeeper' atau koordinasi terdistribusi dalam sistem klaster database terdistribusi?",
        options: [
          "Mendesain tampilan antarmuka web database",
          "Mengelola status node, mendeteksi node yang mati, dan membantu pemilihan leader baru (consensus)",
          "Melakukan kompresi data cadangan",
          "Mencegah serangan peretasan SQL Injection"
        ],
        answer: 1
      },
      {
        question: "Apakah yang dimaksud dengan 'Split-Brain Scenario' dalam replikasi database?",
        options: [
          "Dua node master aktif secara independen dan saling berkonflik menulis data akibat putusnya komunikasi jaringan",
          "Processor server pecah karena beban data berlebih",
          "Program database kehilangan algoritma pencarian",
          "Satu server database memiliki dua sistem operasi sekaligus"
        ],
        answer: 0
      },
      {
        question: "Tipe basis data NoSQL Document Store menyimpan datanya dalam struktur format...",
        options: ["CSV", "B-Tree", "JSON / BSON", "Markdown"],
        answer: 2
      },
      {
        question: "Apakah kegunaan utama dari Read Replica?",
        options: [
          "Menggantikan master node untuk menulis data baru",
          "Mendistribusikan beban query baca (Read-heavy workload) ke server replika agar master fokus menulis",
          "Menghapus data yang kedaluwarsa secara berkala",
          "Menguji kode SQL secara lokal"
        ],
        answer: 1
      },
      {
        question: "Transaksi ACID menjamin 4 sifat, yaitu...",
        options: [
          "Atomicity, Consistency, Isolation, Durability",
          "Availability, Concurrency, Integration, Delivery",
          "Atomicity, Caching, Isolation, Database",
          "Basically Available, Soft state, Eventual consistency"
        ],
        answer: 0
      },
      {
        question: "Metode sharding di mana shard ditentukan oleh fungsi hash matematika dari shard key disebut...",
        options: ["Directory Sharding", "Range Sharding", "Hash-based Sharding", "Vertical Partitioning"],
        answer: 2
      }
    ]
  },
  {
    id: "rekayasa-perangkat-lunak-uas",
    title: "UAS Rekayasa Perangkat Lunak",
    courseId: "rekayasa-perangkat-lunak",
    duration: 20,
    questions: [
      {
        question: "Berikut adalah model pengembangan perangkat lunak (SDLC), KECUALI...",
        options: ["Waterfall", "Agile", "Scrum", "Figma"],
        answer: 3
      },
      {
        question: "Manakah di bawah ini yang merupakan salah satu dari 4 nilai utama Agile Manifesto?",
        options: [
          "Proses dan alat lebih penting dari manusia",
          "Dokumentasi komprehensif lebih penting dari perangkat lunak yang berfungsi",
          "Kolaborasi dengan pelanggan lebih penting dari negosiasi kontrak",
          "Mengikuti rencana awal secara kaku tanpa perubahan"
        ],
        answer: 2
      },
      {
        question: "Siapakah yang bertindak memfasilitasi tim Scrum, melenyapkan hambatan kerja tim, dan memastikan prinsip Scrum diterapkan?",
        options: ["Product Owner", "Scrum Master", "Project Manager", "Lead Developer"],
        answer: 1
      },
      {
        question: "Apa tujuan dilakukannya 'Sprint Review'?",
        options: [
          "Melakukan demo produk hasil Sprint kepada stakeholder untuk mendapatkan feedback",
          "Menentukan tugas harian masing-masing developer",
          "Menulis test case otomatis",
          "Membuat desain arsitektur database baru"
        ],
        answer: 0
      },
      {
        question: "Manakah yang merupakan tujuan utama dari Software Testing?",
        options: [
          "Membuat penulisan kode menjadi lebih panjang",
          "Menjamin sistem 100% bebas bug selamanya",
          "Menemukan kegagalan/defect sedini mungkin untuk menjamin kualitas perangkat lunak",
          "Menghukum developer yang kodenya salah"
        ],
        answer: 2
      },
      {
        question: "Dalam pengujian perangkat lunak, White Box Testing berfokus pada pengujian...",
        options: [
          "Tampilan luar warna antarmuka",
          "Alur logika internal kode program, struktur cabang, dan loop pemrograman",
          "Keamanan jaringan server cloud",
          "Kecepatan bandwidth internet pengguna"
        ],
        answer: 1
      },
      {
        question: "Apakah yang dimaksud dengan 'Refactoring' kode?",
        options: [
          "Menambahkan fitur baru yang kompleks ke dalam kode",
          "Mengubah struktur internal kode tanpa mengubah perilaku eksternal sistem untuk meningkatkan kualitas kode",
          "Menghapus seluruh file projek untuk diganti baru",
          "Melakukan deploy aplikasi ke Google Play Store"
        ],
        answer: 1
      },
      {
        question: "Requirement Elicitation adalah proses...",
        options: [
          "Menulis kode program CSS",
          "Menggali dan mengumpulkan kebutuhan sistem dari stakeholder/user",
          "Membayar lisensi hosting server",
          "Menghapus bug yang dilaporkan klien"
        ],
        answer: 1
      },
      {
        question: "Pada metodologi Agile, unit terkecil dari deskripsi fitur produk dari sudut pandang pengguna disebut...",
        options: ["Product Backlog Item", "Use Case", "User Story", "System Specification"],
        answer: 2
      },
      {
        question: "Metode integrasi otomatis yang menggabungkan kode developer secara rutin ke repositori utama dinamakan...",
        options: ["Continuous Delivery", "Continuous Deployment", "Continuous Integration", "Manual Release"],
        answer: 2
      }
    ]
  },
  {
    id: "jaringan-komputer-uas",
    title: "UAS Sistem Jaringan Komputer",
    courseId: "jaringan-komputer",
    duration: 15,
    questions: [
      {
        question: "Model OSI memiliki 7 layer, manakah layer yang berada langsung di bawah Application Layer?",
        options: ["Session Layer", "Presentation Layer", "Transport Layer", "Network Layer"],
        answer: 1
      },
      {
        question: "Protokol HTTP berjalan pada port default...",
        options: ["21", "22", "80", "443"],
        answer: 2
      },
      {
        question: "Manakah dari berikut ini yang merupakan alamat IP privat kelas C?",
        options: ["10.0.0.1", "172.16.0.1", "192.168.1.1", "127.0.0.1"],
        answer: 2
      },
      {
        question: "Format penulisan notasi IP CIDR /24 memiliki subnet mask...",
        options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
        answer: 2
      },
      {
        question: "Protokol Transport Layer yang bersifat berorientasi koneksi (connection-oriented) dan menjamin pengiriman paket data adalah...",
        options: ["UDP", "IP", "TCP", "ICMP"],
        answer: 2
      },
      {
        question: "Perangkat switch bekerja pada layer OSI...",
        options: ["Physical Layer", "Data Link Layer", "Network Layer", "Transport Layer"],
        answer: 1
      },
      {
        question: "Protokol routing dinamis OSPF menggunakan algoritma...",
        options: ["Dijkstra (Link-State)", "Bellman-Ford (Distance Vector)", "RSA", "Diffie-Hellman"],
        answer: 0
      },
      {
        question: "Tujuan utama penggunaan firewall di dalam jaringan komputer adalah...",
        options: ["Meningkatkan bandwidth internet", "Menyaring dan mengamankan lalu lintas data masuk dan keluar berdasarkan aturan tertentu", "Membagi IP Address dinamis", "Menghubungkan kabel fiber optik"],
        answer: 1
      },
      {
        question: "MAC Address adalah alamat unik berukuran...",
        options: ["32 bit", "48 bit", "64 bit", "128 bit"],
        answer: 1
      },
      {
        question: "Utilitas perintah baris (CLI) yang digunakan untuk menguji konektivitas ke host tujuan dengan mengirimkan paket ICMP echo request adalah...",
        options: ["ipconfig", "tracert", "ping", "nslookup"],
        answer: 2
      }
    ]
  },
  {
    id: "pemrograman-mobile-uas",
    title: "UAS Pemrograman Aplikasi Mobile",
    courseId: "pemrograman-mobile",
    duration: 15,
    questions: [
      {
        question: "Framework Flutter ditulis terutama menggunakan bahasa pemrograman...",
        options: ["Java", "Kotlin", "Swift", "Dart"],
        answer: 3
      },
      {
        question: "Manakah method di bawah ini yang dipanggil pertama kali pada siklus hidup (lifecycle) StatefulWidget State?",
        options: ["build()", "initState()", "dispose()", "setState()"],
        answer: 1
      },
      {
        question: "Widget utama di Flutter yang digunakan untuk mengatur tata letak anak-anaknya secara vertikal (ke bawah) adalah...",
        options: ["Row", "Column", "Stack", "ListView"],
        answer: 1
      },
      {
        question: "Apakah kegunaan utama dari widget 'SafeArea' di Flutter?",
        options: [
          "Mencegah aplikasi disadap peretas",
          "Menghindari konten UI tertutup oleh notch (poni), status bar, atau lekukan layar fisik ponsel",
          "Mengamankan data lokal SQLite",
          "Menolak request internet yang mencurigakan"
        ],
        answer: 1
      },
      {
        question: "Method 'dispose()' pada state Flutter digunakan untuk...",
        options: [
          "Menginisialisasi controller",
          "Memicu render ulang UI",
          "Membersihkan/melepaskan resource (seperti controller, stream) sebelum objek state dihancurkan",
          "Mengirim request ke web API"
        ],
        answer: 2
      },
      {
        question: "Method asinkronus di Dart ditandai dengan keyword...",
        options: ["sync", "async", "await", "promise"],
        answer: 1
      },
      {
        question: "Di Flutter, widget mana yang digunakan untuk membuat input teks formulir?",
        options: ["TextField", "InputText", "FormText", "Label"],
        answer: 0
      },
      {
        question: "Package database lokal bawaan perangkat mobile yang bertipe relasional (SQL) adalah...",
        options: ["Hive", "SharedPreferences", "sqflite", "Firebase"],
        answer: 2
      },
      {
        question: "Class utama di Flutter yang digunakan untuk menguji fungsionalitas unit program Dart tanpa UI dinamakan...",
        options: ["Widget Test", "Unit Test", "Integration Test", "Golden Test"],
        answer: 1
      },
      {
        question: "Untuk merilis aplikasi Android Flutter ke Google Play Store, format bundle aplikasi yang direkomendasikan adalah...",
        options: ["APK", "AAB (Android App Bundle)", "JAR", "IPA"],
        answer: 1
      }
    ]
  }
];

