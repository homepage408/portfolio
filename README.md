# Portofolio Teguh Setiawan

Situs portofolio pribadi statis milik **Teguh Setiawan**, Software Engineer (Backend) di Sleman, Yogyakarta. Dibangun dengan HTML, CSS, dan JavaScript murni tanpa proses *build*.

## Fitur
- Mode terang & gelap dengan transisi melingkar (`View Transitions API`)
- Tata letak responsif penuh untuk mobile, tablet, dan desktop
- Lini masa **Jejak kerja** interaktif dengan garis progres mengikuti gulir
- Daftar **8 proyek** dengan filter teknologi (`Semua`, `Go`, `Node.js`, `Web & Platform`)
- Tombol salin email cepat dan unduh CV (PDF)
- Menghormati preferensi `prefers-reduced-motion`

## Struktur Berkas
- `index.html` — struktur halaman utama
- `styles.css` — token warna, tata letak responsif, dan *motion*
- `script.js` — toggle tema, *scroll-spy*, animasi gulir, filter proyek, dan salin email
- `assets/` — font `archivo.woff2`, favicon, CV PDF, dan foto proyek
- `DESIGN.md` — ringkasan keputusan desain

## Menjalankan Lokal
Cukup buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
python3 -m http.server 8080
```

## Lisensi
Kode sumber dilisensikan di bawah [MIT License](LICENSE). Konten pribadi (CV, foto, dan data proyek) tetap milik Teguh Setiawan.
