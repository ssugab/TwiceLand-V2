# CONTEXT CHECKPOINT - Twiceland v2 (Full-Stack Web Portal)

## 1. Profil Proyek & Arsitektur Sistem
- **Nama Proyek:** Twiceland v2 (Portal Informasi & Arsip Grup K-Pop TWICE).
- **Arsitektur:** *Decoupled / Headless* (Frontend React JS + Backend Laravel 13 REST API + PostgreSQL + Cloudinary).
- **Strategi Pengembangan Aktif:** *Frontend-First UI Completion* yang langsung terhubung ke data asli PostgreSQL via Laravel Seeder (*Single Source of Truth*), dilanjutkan *Backend Refinement* (*Eager Loading* & *Automated Feature Tests*) serta *Admin CRUD* (Sanctum + Cloudinary).
- **Preferensi Komunikasi & Standar:**
  - Gunakan **JavaScript ES6+ (`.jsx`)** murni untuk React (DILARANG TypeScript).
  - Gunakan **Bahasa Indonesia** yang jelas dengan pendekatan mentor (*Senior Developer* memandu *Junior Developer*).
  - Selalu sertakan **istilah formal**, **istilah lain di industri**, **transparansi alur *problem solving***, **tips junior developer**, dan **log progres**.

---

## 2. Tech Stack & Lingkungan Lokal
- **Frontend (`Twiceland v2/frontend`):** React JS (JSX), Vite, Tailwind CSS, Framer Motion (`motion`), React Router DOM.
  - Dev Server: `http://localhost:5173`
  - Centralized API Config: `const API_URL = import.meta.env.VITE_API_URL || 'http://twiceland-api.test/api';`
  - Design System Tokens: `bg-matteblack` (`#120E16`), `text-offwhite`, `accent` (`#FF5FA2`), `accent2`, Solid Apricot (`#FF9A6C`), custom fonts, smooth scroll (`1150ms`), dan kursor kustom `CandyBongCursor.jsx`.
- **Backend (`C:\Users\BAGUS\Herd\twiceland-api` | Repo: `ssugab/twiceland-api`):** PHP 8.5, Laravel 13 (API-only via Laravel Herd).
  - Local Domain: `http://twiceland-api.test/api`
- **Database:** PostgreSQL dikelola via DBngin (port `5432`) & TablePlus.
- **Media Storage:** Cloudinary (menyimpan URL pada kolom `image_url`, `cover_url`, `thumbnail_url`).

---

## 3. Status & Skema Database (SDLC: Design & Backend Core Selesai)
- **Skema ERD PostgreSQL (7 Tabel Utama + Sanctum Tokens):**
  1. `users` (`id`, `username`, `email`, `password`, `role`, `timestamps`) — relasi 1-to-Many ke `updates`.
  2. `updates` (`id`, `user_id`, `slug`, `title`, `excerpt`, `content`, `category`, `published_at`, `image_url`, `timestamps`).
  3. `members` (`id`, `slug`, `name`, `korean_name`, `birth_date`, `nationality`, `position` [JSON], `sub_unit`, `image_url`, `bio`, `sort_order`, `color_hex`, `timestamps`).
  4. `albums` (`id`, `slug`, `title`, `album_type` [ENUM], `release_date`, `cover_url`, `description`, `timestamps`).
  5. `tracks` (`id`, `album_id`, `title`, `duration`, `track_number`, `is_title_track`, `composers` [JSON], `producers` [JSON], `timestamps`).
  6. `music_videos` (`id`, `slug`, `title`, `album_id`, `release_date`, `youtube_id`, `thumbnail_url`, `category`, `timestamps`).
  7. `galleries` (`id`, `title`, `member_id`, `album_id`, `image_url`, `category`, `members_in_photo` [JSON], `taken_date`, `timestamps`).
- **Artefak Backend yang Sudah Ada di Repo:**
  - 8 file migrasi, 7 Eloquent Model, 8 Seeder (`DatabaseSeeder`, `UserSeeder`, `MemberSeeder`, `AlbumSeeder`, `TrackSeeder`, `UpdateSeeder`, `MusicVideoSeeder`, `GallerySeeder`).
  - 5 API Controller (`Api\MemberController`, `AlbumController`, `UpdateController`, `MusicVideoController`, `GalleryController`) & 6 API Resource (`MemberResource`, `AlbumResource`, `TrackResource`, `UpdateResource`, `MusicVideoResource`, `GalleryResource`).
  - `config/cors.php` sudah dikonfigurasi untuk React origin (`http://localhost:5173`).
- **Pending Backend Refinements (Dikerjakan setelah UI Frontend selesai):**
  - Menerapkan *Eager Loading* (`with()`) & `whenLoaded()` (mencegah *N+1 Query Problem*), mengaktifkan `Model::preventLazyLoading()` di `AppServiceProvider.php`, serta menulis *Feature Tests* di `tests/Feature/`.

---

## 4. Keputusan Arsitektur & Progres Frontend Saat Ini
- **Komponen yang Sudah Ada (`components/`):** `Hero.jsx`, `LatestComeback.jsx`, `LatestUpdate.jsx`, `MembersSection.jsx`, `Navbar.jsx`, `Footer.jsx`, `CandyBongCursor.jsx`, `lightswind/animated-flow.jsx`, `Layouts/MainLayout.jsx`, `icons/TwiceLoader.jsx`, `icons/TwiceLogo.jsx` (sedangkan `AlbumsSection.jsx` masih stub 140 bytes).
- **Keputusan Desain & Kode yang Telah Disepakati:**
  1. **`MembersSection.jsx` & `Profile.jsx` (`/profile`, `/profile/:slug`):**
    - Desain asli `MembersSection.jsx` di `HomePage` tetap dipertahankan 100% (*Horizontal Scroll* dengan `useRef`, `--member-color`, `border-r-6`, Hangul overlay) memakai `useApi(getMembers)` dan pengurutan `sort_order`.
    - Kartu member diekstrak menjadi `src/components/members/MemberCard.jsx` dengan prop `variant`: `variant="carousel"` (lengkap untuk `HomePage`) dan `variant="grid"` (*Photo-Only Grid* `aspect-[3/4]` tanpa teks nama/bio untuk halaman `Profile`).
    - Detail member memakai pola *URL-Synchronized Modal* (`MemberDetailModal.jsx`) pada rute `/profile/:slug` sehingga saat ditutup (`navigate('/profile')`) pengguna tetap berada di halaman `Profile`.
  2. **Audit UI/UX `LatestUpdate.jsx`:**
    - Direkomendasikan mengubah grid simetris 3 kolom menjadi *Asymmetric Editorial Grid* (1 kartu *featured* besar di kiri + 2 kartu horizontal di kanan), meningkatkan kontras tombol CTA banner bawah menjadi `bg-matteblack`, serta mengganti `READ !` menjadi `READ ARTICLE →`.

---

## 5. Next Immediate Steps (Target Sesi Berikutnya)
1. Implementasi/penyempurnaan UI `LatestUpdate.jsx` (*Asymmetric Editorial Grid*) pada `HomePage`.
2. Membangun halaman **`Discography.jsx` & `AlbumDetail.jsx`** (`/discography`, `/discography/:slug`) serta melengkapi komponen `AlbumsSection.jsx` menggunakan pola *Reusable Card* & `useApi`.
3. Melanjutkan pembangunan halaman **`MusicVideos.jsx`**, **`Gallery.jsx`**, dan **`News.jsx`**.
4. Brainstorming UI UX serta identifikasi penggunaan fitur oleh User Once dan reasoning.
5. Persiapan Masuk ke fase *Backend Refinement* (*Eager Loading*, `FormRequest`, *Feature Tests*) & *Admin Dashboard* (Sanctum + Cloudinary). 
6. Mapping fitur frontend untuk API backend dan teknis lainnya.
7. Memaparkan step by step dan logika yang digunakan untuk problem solving.

Mari brainstorming terkait desain dari discography, jelaskan UI/UXnya dan alasanya.