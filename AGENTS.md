# AGENTS.md — Konteks Proyek: ultah

## 1. Aturan Utama
- **Antigravity (gy):** Arsitek utama, desain fitur kompleks, debugging mendalam.
- **OpenCode (opencode):** Implementasi kode rutin, CRUD/boilerplate, unit test, styling.
- **GitHub Copilot (copilot):** Perintah terminal/Git, quick fix singkat, dokumentasi.

## 2. Protokol Sinkronisasi
1. Baca bagian **Status Terkini** sebelum mengubah file agar tidak menimpa kerja agen lain.
2. Catat ringkasan perubahan terakhir di bawah ini sebelum sesi selesai.

## 3. Status Terkini
- **Project ARINI LENGKAP & LIVE** di `https://happybirthday-two-alpha.vercel.app/` (`tsc --noEmit` lulus, `next build` lulus 66.5 kB route / 169 kB First Load JS):
  - **7 fullscreen scene:** `MatrixRainBg` (`HAPPYBIRTHDAYARINN•`) + luxury SVG Gift Box, festive Birthday (`mygirl (6)`), Our Little Story (`us 9, 10, 11, ourfinger` + 6 foto), How I Admire You (6 foto `mygirl` + heart burst), **Mini Game `Tangkap 10 Hati`** (`GameScene.tsx` — kata manis muncul tiap hati tertangkap + reward card), Surat Pribadi asli (`- your biggest admirer`), dan Always You (video + audio ducking).
  - Audio **`P.S. I LOVE YOU` — Paul Partohap** otomatis menyala di interaksi pertama dan pause sementara saat video finale diputar.
  - Animasi tetap hidup walau OS memakai `prefers-reduced-motion: reduce`.
