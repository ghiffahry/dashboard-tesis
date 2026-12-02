# Laporan audit diagnostik galat

- Task: 2026-12-residual-diagnostics-review
- Status: Complete
- Rilis: 1.4.14

## Perubahan
- Menambahkan tabel Moran galat per tahun yang mengikuti pilihan model dan bobot. Klik tahun untuk memperbarui scatterplot.
- Menyediakan PACF per kabupaten/kota dengan filter wilayah, model, dan bobot.
- Mempertahankan ringkasan antarwilayah dan hitungan PACF di luar batas.
- Merapikan posisi kontrol model/bobot pada desktop dan ponsel.

## Validasi
- 1.232 nilai PACF per wilayah untuk 8 fit dimuat dari Materi Bimbingan 3.
- JavaScript lolos pemeriksaan sintaks; 13 pemeriksaan Node lulus.
- GitHub Actions #32 dan #33 build/deploy sukses.
- Uji live mengonfirmasi tabel 11 tahun, klik tahun, filter PACF, serta bobot nonaktif untuk M1.
- Pada desktop 1440 px, model/bobot sejajar. Pada ponsel 390 px, halaman tidak meluap horizontal.

## Batas interpretasi
- p Moran galat pada tabel adalah nilai mentah dan belum dikoreksi untuk banyak pengujian.
- Batas PACF ±1,96/√11 adalah acuan deskriptif, bukan uji signifikansi per wilayah.
- Titik scatter tetap diagregasi per sel 0,5 simpangan baku.
