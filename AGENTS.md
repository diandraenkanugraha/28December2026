# AGENTS.md — Konteks Proyek: ultah

## 1. Aturan Utama
- **Antigravity (gy):** Arsitek utama, desain fitur kompleks, debugging mendalam.
- **OpenCode (opencode):** Implementasi kode rutin, CRUD/boilerplate, unit test, styling.
- **GitHub Copilot (copilot):** Perintah terminal/Git, quick fix singkat, dokumentasi.

## 2. Protokol Sinkronisasi
1. Baca bagian **Status Terkini** sebelum mengubah file agar tidak menimpa kerja agen lain.
2. Catat ringkasan perubahan terakhir di bawah ini sebelum sesi selesai.

## 3. Status Terkini
- **Project ARINI LENGKAP & SIAP DEPLOY** (`tsc --noEmit` lulus, `next build` lulus 64.9 kB route / 168 kB First Load JS, visual QA Playwright `390×844` & `1280×800` lulus 0 console error):
  - Semua 6 fullscreen scene selesai: `MatrixRainBg` (`HAPPYBIRTHDAYARINN•`) + luxury SVG Gift Box (`GiftBox3D`), festive Birthday (`mygirl (6)`), Our Little Story (`us 9, 10, 11, ourfinger` + 6 foto lainnya), How I Admire You (6 foto `mygirl` + heart burst), Surat Pribadi asli (`LETTER_CONTENT`, `isPlaceholder: false`, `- your biggest admirer`), dan Always You (video + audio ducking).
  - Audio **`P.S. I LOVE YOU` — Paul Partohap** otomatis menyala di interaksi pertama dan pause sementara saat video finale diputar.
  - **Langkah terakhir:** jalankan `npx vercel --prod` (atau push ke GitHub → Vercel) sebelum 23.59 WIB dan cek link HTTPS di HP.
