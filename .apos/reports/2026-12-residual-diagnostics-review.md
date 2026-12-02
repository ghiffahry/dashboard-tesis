# APOS Report: diagnostik galat residual

- Task: 2026-12-residual-diagnostics-review
- Classification: Routine
- Status: Complete

## Perubahan
- Plot Moran galat memakai rentang sumbu simetris yang sama.
- Tambah detail fokus/sentuh untuk melihat kelompok agregat tanpa mempublikasikan identitas wilayah.
- Panel PACF memiliki pilihan model dan bobot yang jelas; bobot nonaktif untuk M1/M2.
- Tambah ringkasan jumlah wilayah di luar batas untuk tiap lag.
- Warna plot membaca token dashboard sehingga mengikuti tema terang/gelap.
- Sinkronkan TODO, dokumentasi, versi 1.4.13, dan changelog.

## Validasi
- Agregasi sumber Materi Bimbingan 3 berhasil: 1.232 baris PACF menjadi 32 ringkasan model-lag; scatter tetap agregat.
- node --check aset/analisis-galat.js: lulus.
- build_site.py: lulus, menghasilkan 48 berkas.
- git diff --check: lulus.
- Pemeriksaan live desktop 1440 px dan ponsel 390 px: lulus. SVG mengikuti lebar card; tidak ada overflow horizontal. PACF menampilkan hitungan per lag tanpa perlu hover.

## Risiko dan tindak lanjut
- Perlu buka halaman Analisis pada browser setelah server lokal berjalan untuk memastikan tampilan aktual di desktop dan lebar ponsel. TODO dan task tetap menandai pemeriksaan ini belum selesai.
- Tidak ada perubahan arsitektur atau dependensi.
