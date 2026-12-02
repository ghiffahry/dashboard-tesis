# Diagnostik galat spasial dan temporal

- ID: 2026-12-residual-diagnostics-review
- Status: Completed
- Prioritas: Tinggi
- Tujuan: menampilkan scatterplot dan tabel Moran galat, ringkasan PACF antarwilayah, serta PACF individual yang dapat difilter.

## Kriteria selesai
- Pilihan model, bobot, tahun, lag, dan batas PACF sesuai data Materi Bimbingan 3.
- Scatter Moran memakai skala baku yang sama pada kedua sumbu.
- Tabel Moran galat menampilkan statistik, p mentah, status p < 0,05, dan jumlah wilayah per tahun; pemilihan tahun memperbarui scatterplot.
- Ringkasan PACF menampilkan median, rentang kuartil, batas acuan, serta jumlah wilayah di luar batas.
- PACF individual dapat difilter menurut wilayah, model, dan bobot. Bobot nonaktif untuk M1 dan M2 yang memakai area IID.
- Kontrol sejajar pada desktop dan mudah digunakan di ponsel.

## Pemeriksaan sumber
- pacf_per_daerah.csv memuat 1.232 baris: 8 fit, 154 wilayah per fit, lag 1–4.
- galat_sebar.csv memuat 40.656 baris: 8 fit, 3 bobot, 11 tahun, dan 154 wilayah per kombinasi.
- Batas PACF ±1,96/√11 adalah acuan deskriptif, bukan uji inferensial per wilayah.
- Label fit M5 pada sumber dipetakan ke M4 sesuai penamaan tesis.
- Scatter Moran galat tetap agregat dalam sel 0,5 SD; PACF menerbitkan nilai per wilayah sesuai kebutuhan filter.

## Hasil dan verifikasi
- GitHub Actions #32 dan #33 untuk commit e654ec6 dan 5712498 sukses.
- node --check aset/analisis-galat.js lulus dan 13 pemeriksaan Node lulus.
- Tabel Moran menampilkan 11 tahun; memilih tahun 2015 memperbarui tahun aktif dan scatterplot.
- Filter Kota Medan, M3, Queen menampilkan PACF empat lag. Pada M1, bobot nonaktif dan area IID dijelaskan.
- Pada desktop 1440 px, kontrol model dan bobot sejajar. Pada ponsel 390 px, lebar dokumen 375 px tanpa overflow horizontal.
