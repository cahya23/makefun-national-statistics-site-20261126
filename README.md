# Statistik Nusantara — Situs Statistik Nasional Indonesia

[![Make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/cahya23/makefun-national-statistics-site-20261126/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/cahya23/makefun-national-statistics-site-20261126/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

Situs statistik nasional Indonesia untuk [make.fun best national statistics site bounty](https://make.fun/c/best-national-statistics-site-20261126-0539). Semua angka berasal dari data BPS dan Bank Dunia, dibulatkan, dan selalu diberi tahun serta sumbernya. Situs berjalan sepenuhnya offline dari berkas statis — tanpa jaringan, tanpa pustaka luar.

## Yang ada di situs

- **Beranda** — angka kunci Indonesia (penduduk, PDB, inflasi, pengangguran, kemiskinan) dengan pemilih tahun, grafik penduduk dan pertumbuhan ekonomi, struktur umur, dan 5 provinsi terpadat.
- **Penduduk** — jumlah penduduk 2019–2025, tabel tahunan, dan struktur umur.
- **Ekonomi** — PDB nominal, pertumbuhan, dan PDB per kapita 2019–2024; pengalih grafik garis/batang; struktur PDB menurut lapangan usaha.
- **Ketenagakerjaan** — pengangguran dan kemiskinan 2019–2025.
- **Harga & inflasi** — inflasi tahunan 2019–2024, termasuk komponen pangan dan inti.
- **Pendidikan** — melek huruf dan rata-rata lama sekolah 2020–2024.
- **Kesehatan** — angka harapan hidup dan stunting balita 2020–2024.
- **Daerah** — 38 provinsi: grafik 10 provinsi terpadat, tabel yang bisa dicari dan diurutkan (penduduk, luas, kepadatan).
- **Penjelajah data** — pilih indikator dan rentang tahun, lihat grafik dan tabelnya, lalu unduh sebagai CSV.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

Tidak ada build step: `app/index.html` dibuka di desktop Chrome maupun di telepon.

## Layout

- `app/index.html` — halaman tunggal, rute hash.
- `app/main.js` — router hash dan semua kontrol (pemilih tahun, pencarian, pengurutan, unduh CSV).
- `app/views.js` — tiap halaman situs.
- `app/data.js` — semua angka, dengan tahun dan sumber.
- `app/charts.js` — grafik SVG buatan tangan (garis, batang, bilah pangsa).
- `app/style.css` — gaya situs, termasuk tata letak telepon.
- `main.ts` — program penyerahan: menyalin `app/` dan `screenshots/` lalu menulis `dossier.json`.
