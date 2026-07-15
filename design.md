# Design System — eduLearn (Kraken-inspired)

Diadaptasi dari identitas visual Kraken: bersih, tepercaya, ungu sebagai warna komando tunggal di atas kanvas putih.

> **Catatan istilah:** UI menggunakan **"mata kuliah"/"kelas"** dan **"dosen pengampu"** (bukan "kursus"/"instruktur") — lihat `PRD.md` § catatan istilah. Nama komponen (`course-card`, dsb) tetap memakai `course` sebagai identifier teknis generik, tidak ditampilkan ke pengguna.

---

## 1. Visual Theme & Atmosphere

eduLearn tampil sebagai platform belajar yang rapi dan profesional — latar putih bersih dengan Ungu eduLearn (`#7132f5`) sebagai satu-satunya warna aksen kuat. Tidak ada gradient, tidak ada bayangan tebal; kedalaman dihadirkan lewat shadow tipis nyaris tak terlihat. Tipografi tegas (bold, negative tracking) di heading, netral dan mudah dibaca di body.

**Key Characteristics:**

- Ungu (`#7132f5`) sebagai primary brand, dengan varian gelap (`#5741d8`, `#5b1ecf`)
- Near-black (`#101114`) untuk teks utama, skala abu-abu kebiruan untuk teks sekunder
- Radius 12px pada tombol — membulat tapi tidak pill
- Shadow sangat halus (`rgba(0,0,0,0.03) 0px 4px 24px`) — whisper-level, bukan elevation Material
- Hijau (`#149e61`) untuk status positif/selesai/aktif

---

## 2. Color Palette & Roles

### Primary
| Token | Hex | Penggunaan |
|---|---|---|
| Purple | `#7132f5` | CTA utama, link, elemen aktif |
| Purple Dark | `#5741d8` | Border tombol outline, hover state |
| Purple Deep | `#5b1ecf` | Aksen terdalam (jarang dipakai) |
| Purple Subtle | `rgba(133,91,251,0.16)` | Background tombol/badge subtle |

### Neutral
| Token | Hex | Penggunaan |
|---|---|---|
| Near Black | `#101114` | Teks utama, heading |
| Cool Gray | `#686b82` | Teks sekunder, deskripsi |
| Silver Blue | `#9497a9` | Teks muted, label, caption |
| Border Gray | `#dedee5` | Border kartu, divider |
| White | `#ffffff` | Surface utama |
| Gray Subtle BG | `rgba(148,151,169,0.08)` | Background kartu netral (info sekunder) |

### Semantic
| Token | Hex | Penggunaan |
|---|---|---|
| Green | `#149e61` (bg 16%) | Badge "Aktif" / "Selesai" / jawaban benar |
| Green Dark | `#026b3f` | Teks pada badge hijau |
| Red | `#e53939` (bg 12%) | Jawaban salah, status terlambat/gagal (tambahan, mengikuti pola badge) |
| Red Dark | `#b01f1f` | Teks pada badge merah |

> Warna semantik merah ditambahkan mengikuti pola badge hijau Kraken (tidak ada di sumber asli, dibutuhkan untuk kasus kuis/ujian: jawaban salah, status gagal).

---

## 3. Typography

### Font Family
- **Display (heading):** `'IBM Plex Sans', Helvetica, Arial, sans-serif` — bobot 700, tracking negatif
- **UI / Body:** `'IBM Plex Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif`

*(Kraken-Brand & Kraken-Product adalah font proprietary; IBM Plex Sans dipakai sebagai fallback resmi untuk keduanya di project ini.)*

### Hierarchy

| Role | Size | Weight | Line Height | Letter Spacing | Tailwind kira-kira |
|---|---|---|---|---|---|
| Display Hero | 48px | 700 | 1.17 | -1px | `text-5xl font-bold tracking-tight` |
| Section Heading | 36px | 700 | 1.22 | -0.5px | `text-4xl font-bold tracking-tight` |
| Sub-heading | 28px | 700 | 1.29 | -0.5px | `text-3xl font-bold tracking-tight` |
| Feature/Card Title | 22px | 600 | 1.20 | normal | `text-xl font-semibold` |
| Body | 16px | 400 | 1.38 | normal | `text-base` |
| Body Medium | 16px | 500 | 1.38 | normal | `text-base font-medium` |
| Button | 16px | 500–600 | 1.38 | normal | `text-base font-medium` |
| Caption | 14px | 400–700 | 1.43–1.71 | normal | `text-sm` |
| Small | 12px | 400–500 | 1.33 | normal | `text-xs` |
| Micro (badge/label) | 11px | 500 | 1.0 | uppercase | `text-[11px] font-medium uppercase` |

---

## 4. Components

### Buttons

**`button-primary`** (Primary Purple)
- Background `#7132f5`, teks `#ffffff`
- Padding `13px 16px`, radius `12px`
- Hover: background `#5741d8`

**`button-outline`** (Purple Outlined)
- Background `#ffffff`, teks `#5741d8`
- Border `1px solid #5741d8`, radius `12px`

**`button-subtle`** (Purple Subtle)
- Background `rgba(133,91,251,0.16)`, teks `#7132f5`
- Padding `8px 12px`, radius `12px`
- Dipakai untuk aksi sekunder di dalam kartu (mis. "Lanjutkan" pada course card)

**`button-white`**
- Background `#ffffff`, teks `#101114`
- Radius `10px`, shadow `rgba(0,0,0,0.03) 0px 4px 24px`
- Dipakai di atas permukaan berwarna/gambar

**`button-secondary-gray`**
- Background `rgba(148,151,169,0.08)`, teks `#101114`
- Radius `12px`
- Dipakai untuk aksi netral (mis. "Batal", "Lihat semua")

**Ukuran tombol jawaban kuis/ujian** mengikuti `button-outline` saat belum dipilih, berubah ke state semantik (`bg hijau`/`bg merah` 16%) setelah dijawab/dinilai.

### Badges
- **Success** (Aktif/Selesai/Benar): `rgba(20,158,97,0.16)` bg, `#026b3f` teks, radius `6px`
- **Neutral** (kategori, tag modul): `rgba(104,107,130,0.12)` bg, `#484b5e` teks, radius `8px`
- **Error** (Salah/Gagal/Terlambat): `rgba(229,57,57,0.12)` bg, `#b01f1f` teks, radius `6px`

### Cards
- **`course-card`**: background `#ffffff`, border `1px solid #dedee5`, radius `12px`, padding `16px`. Berisi judul mata kuliah, nama dosen pengampu (`12px`, `#9497a9`), badge status, progress bar, tombol `button-subtle`. Tidak menampilkan harga atau rating — bukan elemen marketplace.
- **`info-card-neutral`**: background `rgba(148,151,169,0.08)`, radius `12px`, padding `16px`, tanpa border. Dipakai untuk kartu ringkasan (nilai terakhir, ujian mendatang).
- **`highlight-card`**: background `#ffffff`, border `1px solid #5741d8`, radius `12px`, padding `16px`. Dipakai untuk CTA penting di dalam grid (mis. "Kerjakan kuis sekarang").

### Progress Bar
- Track: `rgba(148,151,169,0.16)`, radius `9999px`, height `6px`
- Fill: `#7132f5`, radius `9999px`

### Form Fields
- Background `#ffffff`, border `1px solid #dedee5`, radius `10px`, padding `10px 14px`
- Focus: border `#7132f5`, ring `rgba(133,91,251,0.16)` (2px)
- Label: `14px font-medium`, warna `#101114`, margin bawah `6px`
- Helper/error text: `12px`, warna `#9497a9` (helper) / `#b01f1f` (error)

### Navigasi
- **`nav-bar`**: background `#ffffff`, border-bottom `1px solid #dedee5`, height ~64px, padding horizontal `24px`
- Logo kiri (bold, `#101114`), menu tengah/kanan (`14px font-medium`, `#101114`), CTA kanan `button-primary`
- Item aktif: teks `#7132f5` + underline tipis 2px `#7132f5`

### Timer (Ujian)
- Chip: background `rgba(133,91,251,0.16)`, teks `#7132f5`, `14px font-semibold`, radius `9999px`, padding `6px 14px`
- Saat < 5 menit tersisa → ganti warna ke merah (`rgba(229,57,57,0.12)` bg, `#b01f1f` teks) sebagai sinyal urgensi

---

## 5. Layout Principles

### Spacing Scale
`1px · 2px · 3px · 4px · 5px · 6px · 8px · 10px · 12px · 13px · 15px · 16px · 20px · 24px · 25px`

Praktis di Tailwind: gunakan skala default (`1, 2, 3, 4, 5, 6, 8, 10, 12`) — cukup dekat dengan token di atas.

- Padding kartu: `16px` (`p-4`)
- Gap antar kartu dalam grid: `12–16px` (`gap-3` / `gap-4`)
- Section padding vertikal (landing/marketing area): `48–64px` (`py-12` / `py-16`)
- Padding halaman dashboard/app: `24px` (`p-6`)

### Border Radius Scale
`3px · 6px · 8px · 10px · 12px · 16px · 9999px (pill hanya untuk badge/chip/progress bar, bukan tombol) · 50% (avatar)`

### Grid & Container
- Container maksimal: `1200px`, center, padding horizontal `24px`
- Dashboard: grid 2–3 kolom untuk course card (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)
- Katalog mata kuliah: grid 3 kolom desktop, 1 kolom mobile
- Halaman kuis/ujian: kolom tunggal, max-width `680px`, center — fokus ke satu soal pada satu waktu

---

## 6. Depth & Elevation

| Level | Shadow | Use |
|---|---|---|
| Micro | `rgba(16,24,40,0.04) 0px 1px 4px` | Elemen kecil (dropdown item, tooltip) |
| Subtle | `rgba(0,0,0,0.03) 0px 4px 24px` | Kartu mengambang, `button-white`, modal |

Tidak ada elevation tingkat tinggi — Kraken sengaja menghindari shadow tebal. Kedalaman visual dibangun lewat border `#dedee5` + shadow subtle, bukan tumpukan shadow gelap.

---

## 7. Do's and Don'ts

### Do
- Gunakan Ungu (`#7132f5`) hanya untuk CTA utama, link, dan elemen status aktif — satu aksen kuat per section
- Radius tombol konsisten `12px` di semua halaman
- Pertahankan kontras: teks `#101114` di atas putih, teks putih di atas ungu
- Gunakan badge hijau/merah secara konsisten untuk status benar/salah, aktif/selesai

### Don't
- Jangan gunakan tombol pill (radius penuh) — maksimal radius tombol `12px`
- Jangan tambah warna ungu lain di luar skala yang ditentukan
- Jangan pakai shadow tebal/gelap — kedalaman harus tetap terasa "whisper-level"
- Jangan campur warna semantik hijau/merah sebagai warna dekoratif di luar konteks status

---

## 8. Responsive Behavior

Breakpoints (Tailwind default, selaras dengan skala Kraken): `375px · 425px · 640px (sm) · 768px (md) · 1024px (lg) · 1280px (xl) · 1536px (2xl)`

- **Mobile (< 640px):** nav collapse ke hamburger, grid mata kuliah 1 kolom, right-rail dashboard pindah ke bawah konten
- **Tablet (640–1024px):** grid mata kuliah 2 kolom, nav tetap horizontal tapi lebih ringkas
- **Desktop (≥ 1024px):** grid mata kuliah 3 kolom, dashboard 2-kolom (konten + rail kanan bila diperlukan)
- **Kuis/Ujian:** selalu kolom tunggal di semua breakpoint — fokus satu soal tidak berubah berdasarkan lebar layar

---

## 9. Quick Reference (untuk prompt/komponen cepat)

- Brand: Ungu (`#7132f5`) · Dark variant: `#5741d8`
- Teks utama: `#101114` · Teks sekunder: `#686b82` · Teks muted: `#9497a9`
- Background: Putih (`#ffffff`) · Border: `#dedee5`
- Radius tombol: `12px` · Radius kartu: `12px` · Radius badge: `6–8px`
- Shadow: `rgba(0,0,0,0.03) 0px 4px 24px`
- Font: `IBM Plex Sans` (heading bold 700 tracking -0.5px s/d -1px; body 400/500)

**Contoh prompt komponen:**
> "Buat course-card: putih, border 1px #dedee5, radius 12px, padding 16px. Judul 16px/600 #101114, badge status hijau (rgba(20,158,97,0.16) bg, #026b3f teks), progress bar ungu #7132f5 di atas track rgba(148,151,169,0.16), tombol subtle ungu di kanan bawah."
