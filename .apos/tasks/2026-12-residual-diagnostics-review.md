# Penyempurnaan diagnostik galat spasial-temporal

- ID: 2026-12-residual-diagnostics-review
- Status: In Progress
- Owner: Codex
- Prioritas: Tinggi
- Tujuan: menyajikan scatterplot galat spasial dan PACF galat waktu dari Materi Bimbingan 3 dengan skala, filter, serta ringkasan yang dapat ditafsirkan.

## Kriteria selesai
- Pilihan model, bobot, tahun, dan lag sesuai struktur berkas referensi.
- Sumbu scatter Moran memakai skala baku yang sama.
- Model dan bobot yang memengaruhi PACF terlihat pada panel yang sama.
- Median, rentang kuartil, batas acuan, serta jumlah wilayah di luar batas terbaca tanpa hover.
- Warna mengikuti sistem biru dashboard untuk tema terang dan gelap.
- Grafik dan kontrol dapat dipakai pada layar ponsel.

## Pemeriksaan sumber
- pacf_per_daerah.csv: 1.232 baris, 8 fit, 154 wilayah per fit, lag 1–4.
- galat_sebar.csv: 40.656 baris, 8 fit, 3 bobot, 11 tahun, 154 wilayah per kombinasi.
- Batas PACF adalah 1,96/akar(11), sebagai acuan deskriptif.
- Label fit M5 pada sumber dipetakan menjadi M4 sesuai tesis.
- Artefak publik memakai jumlah per sel 0,5 SD, bukan rekaman individual.

## Hasil
- Implementasi dan build produksi lokal berhasil.
- Pemeriksaan visual browser desktop/ponsel belum dapat dilakukan karena browser otomatis tidak dapat tersambung ke server lokal.

## Tindak lanjut ponsel
- Plot PACF sebelumnya terpotong pada lebar 390 px karena lebar minimum SVG 600 px.
- SVG kini mengukur lebar card saat tampil dan menggambar ulang saat orientasi/viewport berubah.
- Menunggu verifikasi browser setelah deploy.
