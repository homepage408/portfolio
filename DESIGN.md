# DESIGN.md — Keputusan Desain Portofolio

Dokumen ringkas keputusan visual dan interaksi untuk menjaga konsistensi saat pengembangan berikutnya.

## Arah Desain
- **Tujuan layar:** *Experience & Persuade* — karya dan pengalaman nyata memimpin, antarmuka tetap tegas dan manusiawi.
- **Konsep:** Editorial Swiss (kertas hangat, rel vertikal kiri, tipografi nama raksasa oranye) berpadu dengan ketajaman developer view (pita teknologi berikon, lini masa interaktif, grid 8 proyek berfilter, mode gelap).
- **Bahasa visual:** Jujur dan ringkas; tanpa gradien ungu-biru, tanpa kaca buram berlebihan, tanpa emoji sebagai ikon.

## Tipografi
- **Utama:** `Archivo` (variable font, lokal di `assets/archivo.woff2`) — karakter tegas untuk display `teguh` sekaligus nyaman dibaca di ukuran body (`1rem / 1.58`).
- **Teknis:** `ui-monospace` stack untuk tanggal (`tabular-nums`), label endpoint, dan tag teknologi.

## Palet Warna

### Mode Terang (default)
| Peran | Hex | Catatan |
| --- | --- | --- |
| Latar (`--bg`) | `#f8f7f3` | Kertas hangat |
| Permukaan (`--surface`) | `#efede7` | Pita teknologi & latar bagian Proyek |
| Kartu (`--card`) | `#ffffff` | Kartu proyek & tombol sekunder |
| Teks (`--text`) | `#151715` | Kontras `16.81:1` di `--bg` |
| Redup (`--muted`) | `#565b55` | Kontras `6.47:1` di `--bg` |
| Garis (`--line`) | `#dfddd5` | Border & pemisah tipis |
| Aksen display (`--accent`) | `#f0440a` | Hanya untuk teks display raksasa, titik aktif, garis progres |
| Aksen teks/tombol (`--accent-text`) | `#c23404` | Kontras `5.17:1` di `--bg`, putih di atasnya `5.54:1` |

### Mode Gelap (`data-theme="dark"`)
| Peran | Hex | Catatan |
| --- | --- | --- |
| Latar (`--bg`) | `#0b0c0b` | Hitam arang hangat |
| Permukaan (`--surface`) | `#121312` | Pita teknologi & bagian Proyek |
| Kartu (`--card`) | `#161816` | Kartu proyek |
| Teks (`--text`) | `#f2f2ee` | Kontras `17.45:1` di `--bg` |
| Redup (`--muted`) | `#9fa39c` | Kontras `7.64:1` di `--bg` |
| Garis (`--line`) | `#242724` | Border halus |
| Aksen (`--accent` / `--accent-text`) | `#ff6a2b` / `#ff7c45` | Kontras `6.85:1` / `7.67:1` di `--bg` |

### Pita Kontak Penutup (selalu gelap)
- Latar `#111312`, kartu `#1a1d1b`, teks `#f4f3ee` (`16.79:1`), redup `#a6aba4` (`7.97:1`), aksen `#ff6a2b` / `#ff7c45` (`6.52:1+`).

## Tata Letak & Ritme
- Rel vertikal kiri `3rem` di desktop (disembunyikan di `<= 48rem`).
- Header sticky dengan indikator titik oranye aktif (*scroll-spy*), toggle tema, dan garis progres gulir.
- Semua bagian utama membentang penuh selebar layar mengikuti `padding-inline: clamp(1.25rem, 4.5vw, 4.5rem)`.
- Grid **Semua proyek (8):** 4 kolom (`> 82rem`), 2 kolom (`<= 82rem`), 1 kolom (`<= 48rem`).

## Motion
- Kurva utama: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Animasi masuk bertahap di hero, *scroll reveal* (`IntersectionObserver`), garis oranye vertikal di **Jejak kerja** mengikuti scroll, paralaks ringan pada foto hero, dan `View Transitions API` melingkar untuk ganti tema.
- Wajib menghormati `@media (prefers-reduced-motion: reduce)`.

## Aset & Catatan Terbuka
- `assets/photo-1medix.jpg` masih menggunakan visual penjadwalan minimalis dan bisa diganti dengan foto klinik/vaksinasi pilihan kapan saja.
- Lapisan teratas Stack (`Tampilan`): `HTML, CSS, JavaScript, Next.js` (*Sedang belajar*).
