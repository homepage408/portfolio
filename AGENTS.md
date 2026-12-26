# AGENTS.md — Panduan Proyek Portofolio Teguh Setiawan

Situs portofolio statis (HTML, CSS, JS murni tanpa proses *build*) untuk **Teguh Setiawan** (Backend Engineer di Sleman, Yogyakarta).

## Stack & Struktur Berkas
- `index.html` — seluruh struktur halaman dalam Bahasa Indonesia
- `styles.css` — design tokens mode terang/gelap, tata letak penuh selebar layar, responsif, dan aturan *motion*
- `script.js` — toggle tema (`View Transitions API`), garis progres gulir & lini masa, *scroll reveal*, filter 8 proyek, *scroll-spy* navigasi, dan salin email
- `assets/` — font `archivo.woff2`, `favicon.svg`, `Teguh-Setiawan-CV.pdf`, dan gambar aktif (`hero-coding.jpg`, `photo-mandiri.jpg`, `photo-pefindo.jpg`, `photo-fleeto.jpg`, `photo-1medix.jpg`)
- `DESIGN.md` — dokumentasi keputusan warna, tipografi, tata letak, dan *motion*

## Penggunaan Skills di Proyek Ini

| Kebutuhan | Skill | Catatan |
| --- | --- | --- |
| Ubah tampilan, warna, tipografi, atau review visual | `design-maestro` | Baca `DESIGN.md` terlebih dahulu; selalu cek kontras dengan `contrast.py` dan render hasil visual sebelum selesai |
| Implementasi komponen, responsivitas, aksesibilitas, performa | `frontend-crafter` | Pertahankan HTML/CSS/JS murni kecuali diminta migrasi ke framework |
| Perubahan besar lintas banyak bagian | `plan-commander` | Buat rencana singkat dan tunggu persetujuan sebelum menulis kode |
| Cek alur pengguna, link rusak, kontras, dan state mobile/gelap | `bug-hunter` | Uji langsung halaman di browser (desktop & mobile) |
| Backend / arsitektur baru | `backend-guardian` / `tech-oracle` | Tidak diperlukan selama situs tetap statis |

> Catatan lokasi skill:
> - Antigravity otomatis membaca skill proyek ini dari `.agent/skills/` (prioritas lebih tinggi dari global `~/.gemini/config/skills/`).
> - Gemini CLI membaca dari `~/.agents/skills/`.

## Aturan Konten & Kualitas
- **Gunakan fakta nyata saja** dari CV Teguh Setiawan. Jangan menambah angka statistik, testimoni, logo klien, atau penghargaan fiktif.
- **Gaya bahasa:** hangat, lugas, dan tidak kaku dalam Bahasa Indonesia.
- **Verifikasi minimal sebelum commit:**
  - `node --check script.js`
  - Cek kontras warna baru menggunakan `python3 ~/.gemini/config/skills/design-maestro/scripts/contrast.py "#teks" "#latar"`
  - Pastikan semua aset yang dirujuk `index.html` ada di `assets/` dan tidak ada path absolut lokal.
