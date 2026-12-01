# PRD.md - Twiceland v2 (Full-Stack Web Portal)

## 1. Ringkasan Produk
Portal informasi dan arsip resmi untuk penggemar K-Pop TWICE dengan arsitektur decoupled (React JS Frontend + Laravel 13 REST API + PostgreSQL + Cloudinary).

## 2. Ruang Lingkup Fitur & Kontrak Data

### A. Home Page (`/`) — *Status: UI Statis Selesai, Siap Integrasi API*
- **Hero & Latest Comeback:** Menampilkan highlight album terbaru (`GET /api/albums?limit=1`).
- **Latest Update:** Menampilkan 3–4 berita terbaru (`GET /api/updates?limit=4`).
- **Members Preview:** Menampilkan 9 member terurut berdasarkan `sort_order` (`GET /api/members`).

### B. Profile (`/profile` & `/profile/:slug`)
- **Halaman List:** Grid 9 member diurutkan `ORDER BY sort_order ASC`, menampilkan `name`, `korean_name`, `sub_unit`, dan `image_url`.
- **Halaman Detail:** Biodata lengkap (`birth_date`, `nationality`, `position` sebagai badge/tag dari array JSON, `bio`) + galeri foto individu member tersebut (`galleries` di mana `member_id` cocok).

### C. Discography (`/discography` & `/discography/:slug`)
- **Halaman List:** Daftar album diurutkan `ORDER BY release_date DESC` dengan filter `album_type` (Full Album, Mini Album, Single, dll.) dan pencarian judul.
- **Halaman Detail:** Info album (`cover_url`, `description`, `release_date`) + daftar `tracks` diurutkan `ORDER BY track_number ASC` (menandai `is_title_track`, menampilkan `duration`, `composers`, dan `producers`).

### D. Music Videos (`/music-videos`)
- **Halaman List:** Grid video musik dengan filter `category` dan `album_id`.
- **Interaksi:** Klik kartu video membuka modal/player embed YouTube menggunakan `youtube_id` (thumbnail default memakai `thumbnail_url` Cloudinary atau fallback thumbnail YouTube).

### E. Gallery (`/gallery`)
- **Halaman List:** Masonry/Grid foto dari `galleries` dengan filter kombinasi `category`, `album_id`, dan `member_id` (mendukung filter berdasarkan `members_in_photo` JSON).
- **Interaksi:** Lightbox preview beresolusi penuh dengan `caption`/`title` dan `taken_date`.

### F. News / Updates (`/news` & `/news/:slug`)
- **Halaman List:** Daftar artikel dengan pagination (6–9 item per halaman), filter `category`, dan pencarian.
- **Halaman Detail:** Artikel lengkap (`content`, `image_url`, `published_at`, dan nama penulis dari relasi `users`).
- **Halaman yang terhubung dengan HomePage section LatestUpdate.

### G. Admin Dashboard (`/admin/*`) — *Fase 2 setelah API Publik Selesai*
- Autentikasi via Laravel Sanctum (`users` dengan `role`).
- CRUD penuh untuk `updates`, `albums`, `tracks`, `members`, `music_videos`, dan `galleries` dengan upload gambar ke Cloudinary.