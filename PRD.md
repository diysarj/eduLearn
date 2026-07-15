# PRD — eduLearn (Platform E-Learning)

**Tugas:** UAS Perancangan Web
**Tech stack:** HTML, CSS (Tailwind), JavaScript vanilla
**Data:** Statis / localStorage (tanpa backend)

> **Catatan istilah:** Topik tugas adalah *Website E-Learning* (bukan kursus online/marketplace). Istilah UI menggunakan **"mata kuliah"** / **"kelas"** (bukan "kursus") dan **"dosen pengampu"** (bukan "instruktur") untuk menegaskan konteks institusional/kampus. Nama file & variabel kode tetap memakai `course`/`courses` sebagai istilah teknis generik — ini tidak memengaruhi tampilan ke pengguna.

---

## 1. Latar Belakang & Tujuan

eduLearn adalah platform e-learning kampus yang memungkinkan mahasiswa mengakses mata kuliah/kelas, mengerjakan kuis dan ujian online, serta memantau progres belajar mereka dalam satu dashboard. Project ini dibuat sebagai tugas UAS mata kuliah Perancangan Web dengan fokus pada:

- Implementasi UI/UX yang konsisten mengikuti design system yang telah ditentukan (lihat `design.md`)
- Struktur front-end statis (HTML/CSS/JS + Tailwind) tanpa backend nyata — seluruh state dan data disimulasikan lewat JavaScript (array statis / `localStorage`)
- Minimal 8 halaman fungsional yang saling terhubung dengan navigasi yang jelas
- Framing institusional yang konsisten dengan e-learning kampus: mata kuliah terikat semester, diampu dosen tetap, bukan katalog terbuka ala marketplace

## 2. Target Pengguna

- **Mahasiswa** — pengguna utama. Mengikuti mata kuliah/kelas, mengerjakan kuis/ujian, memantau progres.
- **(Opsional/simulasi) Admin/Dosen** — disebutkan sebagai konteks data (dosen pengampu, pembuat soal), tidak wajib punya halaman terpisah kecuali diminta lebih lanjut.

## 3. Ruang Lingkup Fitur

| Fitur | Deskripsi |
|---|---|
| Autentikasi | Login/Register (simulasi, tanpa backend — validasi form + localStorage) |
| Dashboard | Ringkasan progres, kelas aktif semester ini, kuis/ujian mendatang |
| Katalog Mata Kuliah | Daftar seluruh mata kuliah, pencarian & filter kategori/semester |
| Detail Mata Kuliah | Deskripsi, dosen pengampu, silabus, daftar modul/materi |
| Halaman belajar | Konten materi per modul, navigasi antar modul, tombol tandai selesai |
| Kuis | Soal pilihan ganda per modul, penilaian instan, feedback benar/salah |
| Ujian online | Soal dengan timer, submit sekali, hasil setelah waktu habis/submit |
| Progres & nilai | Riwayat nilai kuis/ujian, progres per mata kuliah, ringkasan pencapaian |

## 4. Struktur Halaman (10 Halaman)

1. **Landing Page** (`index.html`) — hero, value proposition, mata kuliah unggulan, CTA daftar/masuk
2. **Login** (`login.html`) — form login
3. **Register** (`register.html`) — form pendaftaran
4. **Dashboard** (`dashboard.html`) — ringkasan progres, kelas aktif, kuis/ujian mendatang
5. **Katalog Mata Kuliah** (`courses.html`) — list mata kuliah dengan search & filter kategori
6. **Detail Mata Kuliah** (`course-detail.html`) — dosen pengampu, silabus & daftar modul
7. **Halaman Belajar / Materi** (`learn.html`) — konten modul + navigasi antar modul
8. **Kuis** (`quiz.html`) — soal pilihan ganda + penilaian instan
9. **Ujian Online** (`exam.html`) — soal dengan timer + submit
10. **Hasil & Progres** (`progress.html`) — riwayat nilai, progres keseluruhan

> Catatan: 10 halaman disediakan (melebihi minimal 8) agar alur pengguna dari landing → belajar → ujian → hasil terasa lengkap dan tidak terpotong.

## 5. User Flow Utama

```
Landing → Register/Login → Dashboard
Dashboard → Katalog Mata Kuliah → Detail Mata Kuliah → Halaman Belajar (per modul)
Halaman Belajar → Kuis (akhir tiap modul) → kembali ke Halaman Belajar / lanjut modul berikutnya
Dashboard → Ujian Online (saat jadwal tersedia) → Hasil & Progres
Dashboard / Navbar → Progres & Nilai (kapan saja)
```

## 6. Functional Requirements

### 6.1 Autentikasi (simulasi)
- Form login: email + password, validasi kosong/format email
- Form register: nama, email, password, konfirmasi password
- Data user disimpan di `localStorage`, sesi aktif ditandai dengan key sederhana (mis. `currentUser`)
- Setelah login/register berhasil → redirect ke `dashboard.html`

### 6.2 Dashboard
- Menampilkan nama pengguna, jumlah kelas aktif, rata-rata nilai
- List kelas aktif dengan progress bar (dari `localStorage` / data statis)
- Kartu "kuis berikutnya" dan "ujian mendatang"
- CTA menuju progres lengkap

### 6.3 Katalog Mata Kuliah
- Grid mata kuliah dari data statis (JSON/array JS), menampilkan thumbnail, judul, dosen pengampu, kategori, jumlah modul
- Search by nama, filter by kategori (dropdown/chip)

### 6.4 Detail Mata Kuliah
- Deskripsi mata kuliah, nama dosen pengampu, daftar modul (dengan status: selesai/belum), tombol "Mulai belajar" / "Lanjutkan"

### 6.5 Halaman Belajar
- Menampilkan konten modul (teks/embed video placeholder)
- Navigasi "Modul sebelumnya / berikutnya"
- Tombol "Tandai selesai" → update progres di `localStorage`
- Setelah modul terakhir → tombol menuju kuis modul tersebut

### 6.6 Kuis
- Soal pilihan ganda (4 opsi), 5–10 soal per kuis, disimpan sebagai data statis per modul
- Submit → langsung tampilkan skor + jawaban benar/salah per soal
- Skor disimpan ke riwayat nilai (`localStorage`)

### 6.7 Ujian Online
- Timer mundur (mis. 30–60 menit), auto-submit saat waktu habis
- Soal pilihan ganda, navigasi antar nomor soal, indikator soal terjawab/belum
- Submit manual atau otomatis → hasil ditampilkan di `progress.html`

### 6.8 Progres & Nilai
- Tabel/list riwayat nilai kuis & ujian
- Progress bar per mata kuliah (persentase modul selesai)
- Ringkasan: rata-rata nilai, jumlah kuis/ujian selesai

## 7. Non-Functional Requirements

- **Responsif**: layout tetap dapat digunakan di breakpoint mobile (Tailwind default: `sm`, `md`, `lg`)
- **Konsistensi visual**: seluruh halaman mengikuti `design.md` (warna, tipografi, radius, spacing, komponen)
- **Aksesibilitas dasar**: kontras warna teks memadai, elemen interaktif punya label yang jelas
- **Tanpa backend**: seluruh persistensi data memakai `localStorage`; data awal (mata kuliah, soal) disediakan sebagai konstanta JS/JSON
- **Konsistensi framing institusional**: setiap mata kuliah menampilkan dosen pengampu & periode/semester — tidak menampilkan harga, rating, atau elemen bergaya marketplace

## 8. Struktur Data (contoh, disimpan sebagai JS/JSON statis)

```js
// data/courses.js
const courses = [
  {
    id: "web-dasar",
    title: "Dasar Pemrograman Web",
    lecturer: "Dr. Baiq Liana Widiyanti",
    category: "Pemrograman",
    semester: "Genap 2025/2026",
    modules: [
      { id: "m1", title: "Pengenalan HTML", content: "...", completed: false },
      { id: "m2", title: "CSS Dasar", content: "...", completed: false }
    ]
  }
];

// data/quizzes.js
const quizzes = {
  "web-dasar-m1": [
    {
      question: "Apa kepanjangan HTML?",
      options: ["Hyper Trainer Markup Language", "Hyper Text Markup Language", "...", "..."],
      answer: 1
    }
  ]
};
```

`localStorage` menyimpan: `currentUser`, `courseProgress`, `quizScores`, `examResults`.

## 9. Struktur Folder Proyek

```
edulearn/
├── index.html                  # Landing Page
├── login.html
├── register.html
├── dashboard.html
├── courses.html                 # Katalog Mata Kuliah
├── course-detail.html           # Detail Mata Kuliah
├── learn.html                   # Halaman Belajar / Materi
├── quiz.html
├── exam.html                    # Ujian Online
├── progress.html                # Hasil & Progres
│
├── assets/
│   ├── img/
│   │   ├── courses/              # thumbnail mata kuliah
│   │   ├── icons/
│   │   └── logo.svg
│   └── fonts/                    # jika font di-hosting lokal (opsional, IBM Plex Sans juga bisa via Google Fonts CDN)
│
├── css/
│   └── style.css                 # override/custom di luar utility Tailwind (mis. transisi, komponen kompleks)
│
├── js/
│   ├── data/
│   │   ├── courses.js            # data statis mata kuliah & modul
│   │   └── quizzes.js            # data statis soal kuis & ujian
│   │
│   ├── lib/
│   │   └── storage.js            # helper wrapper localStorage (get/set currentUser, courseProgress, dst)
│   │
│   ├── pages/
│   │   ├── login.js
│   │   ├── register.js
│   │   ├── dashboard.js
│   │   ├── courses.js
│   │   ├── course-detail.js
│   │   ├── learn.js
│   │   ├── quiz.js
│   │   ├── exam.js
│   │   └── progress.js
│   │
│   └── components/
│       ├── navbar.js              # render navbar + highlight menu aktif
│       └── course-card.js         # render kartu mata kuliah (menampilkan dosen pengampu, bukan harga/rating)
│
├── PRD.md
└── design.md
```

**Prinsip pemisahan:**
- `js/data/` — sumber data statis (pengganti backend), diimpor sebagai `<script>` biasa sebelum script halaman. Istilah `course`/`courses` dipakai sebagai identifier teknis generik (bukan berarti platform ini "kursus online" — lihat catatan istilah di atas).
- `js/lib/storage.js` — satu-satunya tempat yang menyentuh `localStorage` langsung (`getCurrentUser()`, `setCourseProgress()`, `getQuizScores()`, dst), supaya logic penyimpanan tidak tersebar di tiap halaman.
- `js/pages/*.js` — logic khusus per halaman, di-load hanya di halaman terkait lewat `<script src="js/pages/xxx.js" defer>`.
- `js/components/*.js` — potongan UI yang dipakai ulang di banyak halaman (navbar, course-card), supaya markup dan style-nya konsisten mengikuti `design.md`.
- Tailwind dimuat via CDN langsung di `<head>` tiap file HTML (lihat catatan tech stack); `css/style.css` hanya untuk hal yang tidak bisa dicapai lewat utility class (mis. animasi timer ujian).

## 10. Kriteria Selesai (Definition of Done)

- [ ] 9–10 halaman terhubung dengan navigasi konsisten
- [ ] Seluruh komponen mengikuti `design.md` (warna, radius, tipografi Kraken-style)
- [ ] Istilah UI konsisten "mata kuliah/kelas" & "dosen pengampu" (bukan "kursus"/"instruktur")
- [ ] Alur belajar lengkap: daftar → login → pilih mata kuliah → belajar → kuis → ujian → lihat progres
- [ ] Data progres & nilai persisten selama sesi browser (localStorage)
- [ ] Responsif minimal di breakpoint mobile & desktop
