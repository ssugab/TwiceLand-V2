# Rangkuman Handover Arsitektur & Perubahan UI Twiceland v2

Dokumen ini disiapkan khusus sebagai **ringkasan kontekstual lengkap (*context handover*)** agar Anda dapat memulai percakapan baru (*chat baru*) dengan ringan, cepat, dan terarah tanpa kehilangan jejak progres yang telah kita bangun.

---

## 1. Arsitektur Tema & Alur Warna (*Color Journey Flow*)

Website menerapkan transisi tema organik yang bergantian antara **Modern Dark Glass** dan **Solid Colors** (tanpa batas kotak yang kaku/patah):

1. **Hero Section**: Full-bleed di belakang Navbar dengan ambient base `#FCCFA6` (Peach). Memiliki top scrim vignette dan transisi bawah ke dark glass.
2. **Latest Comeback**: Modern Dark Glass (`#120E16`) dengan latar belakang WebGL **Lightswind Animated Flow** interaktif berpalet warna resmi TWICE.
3. **Latest Updates**: **Solid Modern Apricot (`#FF9A6C`)** — Format kalender jadwal tahun 2026 dengan kartu putih porselen (murni **tanpa** dark glass).
4. **Members Section**: Modern Dark Glass (`#120E16`) dengan WebGL **Lightswind Animated Flow** dan **9-Member Sliding Gallery**.
5. **Footer Showcase**: **Solid Modern Magenta (`#FF337A`)** — Murni **tanpa** dark glass, menutup alur spektrum warna TWICE.

### Palet Warna Resmi yang Digunakan:
- `--color-accent2`: `#FCCFA6` (Peach / Apricot resmi TWICE, dipertahankan konsisten).
- `--color-accent`: `#FF5FA2` / `#FF337A` (Neon Magenta resmi TWICE).
- `--color-matteblack`: `#120E16` (Obsidian Dark Glass base, bukan hitam mati `#000000`).
- Solid Apricot Background: `#FF9A6C` (di `LatestUpdate.jsx`).
- Solid Magenta Background: `#FF337A` (di `Footer.jsx`).

---

## 2. Rincian Komponen per Bagian

### A. `Navbar.jsx` & `App.jsx`
- **Navbar**: Berposisi `fixed top-0 left-0 right-0 z-50`. Otomatis mendeteksi scroll window (`> 10px`) untuk beralih dari transparan menjadi pil berkaca (`bg-accent2 rounded-2xl shadow-md text-matteblack`).
- **Navigasi SPA**: Menggunakan `<Link to="...">` dari `react-router-dom` (bukan tag `<a>` biasa) untuk perpindahan instan tanpa reload browser.
- **Rute yang Terdaftar**:
  - `/` -> `HomePage.jsx`
  - `/discography` -> `Discography.jsx`
  - `/news` -> `News.jsx`

### B. `Hero.jsx`
- **Full-Bleed**: Gambar konser stadium TWICE dimulai tepat dari `top: 0` membentang di belakang Navbar (seperti desain awal).
- **Top Scrim Vignette**: Gradien gelap halus di bagian atas memastikan teks link navbar dan logo TWICE selalu terbaca jelas di atas foto apapun.
- **Micro-Interactions**: Tombol CTA *"Take a Look ↓"* menggunakan pil kaca halus dengan efek hover lembut dan link jangkar ke `#latest-comeback`.

### C. `LatestComeback.jsx`
- **Lightswind Animated Flow**: Menggunakan kanvas WebGL fluida interaktif di background dengan 5 spektrum warna TWICE (`#120E16`, `#260B1B`, `#FF337A`, `#FCCFA6`, `#000000`). Gelombang fluida bergerak dinamis mengikuti gerakan kursor mouse.
- **Frosted Glass Media Card**: Kartu semi-transparan (`backdrop-blur-2xl border border-white/20`) yang memantulkan pendaran fluida di belakangnya.
- **Aksi Cepat**: Tombol streaming album dengan kontras tinggi (>7:1 WCAG AA) dan kartu preview video resmi YouTube.

### D. `LatestUpdate.jsx` (Homepage)
- **Fokus Tahun Berjalan**: **Hanya menampilkan jadwal tahun 2026** (menampilkan album musim panas *"ETERNAL MOMENTS"*, tur stadium 10 tahun, MISAMO comeback, dll).
- **Bentuk Kalender**: Setiap kartu dilengkapi **Calendar Date Badge Box** (Bulan 3-huruf `AUG`, Tanggal Besar `24`, dan Hari `MON` ala Google/Apple Calendar).
- **Filter Sederhana**: Filter member telah dihapus agar antarmuka bersih; hanya menyisakan pita filter bulan (Month Ribbon).
- **Banner Arsip**: Di bagian bawah terdapat tautan navigasi menuju halaman `/news` untuk melihat arsip tahun 2023–2025.
- **Solid Apricot**: Murni menggunakan background oranye aprikot solid (`#FF9A6C`) dengan kartu putih porselen tanpa efek dark glass.

### E. `News.jsx` (`/news` - Halaman Arsip Penuh)
- Halaman arsip mandiri yang menampung seluruh riwayat berita dari semua tahun.
- Dilengkapi **Live Search Bar**, **Filter Multi-Tahun** (`All`, `2026`, `2024`, `2023`), dan **Filter Kategori** (*World Tour*, *Release*, *Solo Project*, *Milestone*).

### F. `MembersSection.jsx`
- **Sliding Gallery 9 Member**: Menampilkan seluruh 9 member TWICE (Nayeon, Jeongyeon, Momo, Sana, Jihyo, Mina, Dahyun, Chaeyoung, Tzuyu) dengan foto individual teroptimasi dari `assets/images/Members/` (~150KB–220KB per foto).
- **Lightswind Animated Flow**: Menggunakan WebGL fluid flow di background.
- **Perbaikan Masalah Magenta**: Diberikan *safe buffer spacing* (`pb-48`) sehingga ujung bawah kartu tidak lagi terpotong gradien magenta.
- **Transisi Halus**: Dilengkapi jembatan gradien atas dari Solid Apricot (`#FF9A6C`) dan jembatan gradien bawah ke Solid Magenta (`#FF337A`).

### G. `Footer.jsx`
- Section penutup bertema **Solid Modern Magenta** (`#FF337A`) tanpa dark glass.
- Menyediakan logo putih TWICE, tautan Spotify & YouTube resmi, peta situs, dan informasi badge warna TWICE.

---

## 3. Optimasi Performa & WebGL (Zero Waste)
- **GPU Optimization**: Penggunaan div `blur-[140px]` yang boros GPU telah dihilangkan.
- **Auto-Pause WebGL**: Komponen `AnimatedFlow` menggunakan `IntersectionObserver` bawaan. Saat pengguna scroll ke section lain, WebGL otomatis berhenti merender (`cancelAnimationFrame`), mengembalikan konsumsi GPU ke 0%.
- **Lazy Loading**: Seluruh gambar di bawah hero menggunakan `loading="lazy"`.

---

## 4. Status Kode & Rencana Pengembangan Berikutnya (Next Steps)
1. **Status Uji**:
   - `npm --prefix frontend run lint` -> **0 error, 0 warning**.
   - `npm --prefix frontend run build` -> Sukses ter-bundle bersih.
2. **Penyelesaian Halaman `Discography.jsx` & `AlbumsSection.jsx`**:
   - Menerapkan carousel 3D Coverflow untuk studio albums, mini albums, dan single album TWICE.
3. **Koneksi Backend Laravel + PostgreSQL**:
   - Seluruh data berita di `src/data/newsData.js` sudah memiliki struktur kolom yang identik dengan skema tabel PostgreSQL (`title`, `excerpt`, `event_date`, `year`, `month`, `day`, `weekday`, `category`, `image`).
   - Panduan arsitektur Laravel Controller, Migration, dan Seeder sudah tersimpan rapi di proyek.
4. **Safety Git Rollback**:
   - Baseline asli Anda tersimpan aman di branch `design-backup-baseline` (dapat kembali kapan saja dengan `git checkout main`).
